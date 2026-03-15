"use client";

import { useState, useEffect, useCallback } from "react";
import { patients, doctors, appointments } from "@/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const telehealthAppointments = appointments.filter(
  (a) => a.type === "telehealth" && a.status === "scheduled"
);

const waitingRoomData = telehealthAppointments.map((appt, idx) => {
  const patient = patients.find((p) => p.id === appt.patientId);
  const doctor = doctors.find((d) => d.id === appt.doctorId);
  return {
    ...appt,
    patient,
    doctor,
    waitTime: [3, 5, 12, 8][idx % 4],
    reason: appt.notes.split(".")[0],
  };
});

const previousNotes = [
  {
    date: "2026-03-10",
    doctor: "Dr. Praveen Saxena",
    note: "Patient reported stable condition. No medication changes needed. Follow-up in 2 weeks.",
  },
  {
    date: "2026-03-01",
    doctor: "Dr. Raghav Menon",
    note: "Initial telehealth consultation. Reviewed medical history. Ordered baseline labs.",
  },
];

export default function StaffTelehealthPage() {
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [sessionNotes, setSessionNotes] = useState("");
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [dialogType, setDialogType] = useState<string | null>(null);

  const activeAppointment = waitingRoomData.find(
    (w) => w.id === activeSession
  );

  useEffect(() => {
    if (!activeSession) {
      setSessionSeconds(0);
      return;
    }
    const interval = setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [activeSession]);

  const formatTime = useCallback((totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }, []);

  const startSession = (appointmentId: string) => {
    setActiveSession(appointmentId);
    setSessionNotes("");
    setSessionSeconds(0);
    setIsMuted(false);
    setIsCameraOff(false);
  };

  const endSession = () => {
    setActiveSession(null);
    setSessionNotes("");
  };

  const activeSessions = activeSession ? 1 : 0;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Telehealth Console
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage virtual consultations and patient sessions
          </p>
        </div>
        <Badge
          variant="secondary"
          className="bg-teal-100 text-teal-800 px-4 py-2 text-sm"
        >
          {activeSessions} Active Session{activeSessions !== 1 ? "s" : ""}
        </Badge>
      </div>

      {/* Three-column layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column - Waiting Room */}
        <div className="col-span-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-lg">
                <span>Waiting Room</span>
                <Badge variant="outline">{waitingRoomData.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {waitingRoomData.map((item) => (
                <Card
                  key={item.id}
                  className={`border transition-colors ${
                    activeSession === item.id
                      ? "border-teal-500 bg-teal-50"
                      : "hover:border-teal-200"
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-sm">
                          {item.patient?.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          with {item.doctor?.name}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs text-orange-600 border-orange-300"
                      >
                        {item.waitTime} min
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                      {item.reason}
                    </p>
                    <Button
                      size="sm"
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                      onClick={() => startSession(item.id)}
                      disabled={activeSession === item.id}
                    >
                      {activeSession === item.id
                        ? "In Session"
                        : "Start Session"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
              {waitingRoomData.length === 0 && (
                <p className="text-center text-muted-foreground text-sm py-8">
                  No patients waiting
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Center Column - Active Session */}
        <div className="col-span-5">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-lg">
                <span>Active Session</span>
                {activeSession && (
                  <Badge className="bg-green-100 text-green-800 font-mono">
                    {formatTime(sessionSeconds)}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!activeSession ? (
                <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                  <svg
                    className="w-16 h-16 mb-4 text-gray-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-sm">No active session</p>
                  <p className="text-xs mt-1">
                    Select a patient from the waiting room to begin
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Video Feed */}
                  <div className="relative bg-gray-800 rounded-lg aspect-video flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <svg
                        className="w-16 h-16 mx-auto mb-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="text-sm">Video Feed</p>
                    </div>
                    {/* Self-view pip */}
                    <div className="absolute bottom-3 right-3 w-32 h-24 bg-gray-700 rounded-md flex items-center justify-center border border-gray-600">
                      <span className="text-xs text-gray-400">You</span>
                    </div>
                  </div>

                  {/* Session Controls */}
                  <div className="flex items-center justify-center gap-3">
                    <Button
                      size="sm"
                      variant={isMuted ? "destructive" : "outline"}
                      onClick={() => setIsMuted(!isMuted)}
                      className="gap-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        {isMuted ? (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                          />
                        ) : (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                          />
                        )}
                      </svg>
                      {isMuted ? "Unmute" : "Mute"}
                    </Button>
                    <Button
                      size="sm"
                      variant={isCameraOff ? "destructive" : "outline"}
                      onClick={() => setIsCameraOff(!isCameraOff)}
                      className="gap-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        {isCameraOff ? (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728A9 9 0 015.636 5.636"
                          />
                        ) : (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                          />
                        )}
                      </svg>
                      {isCameraOff ? "Camera On" : "Camera Off"}
                    </Button>
                    <Button size="sm" variant="outline" className="gap-2">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                      Share Screen
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      className="gap-2"
                      onClick={endSession}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1c0 8.284 6.716 15 15 15h1a2 2 0 002-2v-3.28a1 1 0 00-.684-.948l-4.493-1.498a1 1 0 00-1.21.502l-1.13 2.257a11.042 11.042 0 01-5.516-5.517l2.257-1.128a1 1 0 00.502-1.21L9.228 3.683A1 1 0 008.279 3H5z"
                        />
                      </svg>
                      End Call
                    </Button>
                  </div>

                  <Separator />

                  {/* Patient Info */}
                  {activeAppointment?.patient && (
                    <Card className="bg-gray-50">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-sm mb-2">
                          Patient Information
                        </h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Name:</span>{" "}
                            {activeAppointment.patient.name}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Age:</span>{" "}
                            {activeAppointment.patient.age}
                          </div>
                          <div className="col-span-2">
                            <span className="text-muted-foreground">
                              Conditions:
                            </span>{" "}
                            {activeAppointment.patient.conditions.join(", ")}
                          </div>
                          <div className="col-span-2">
                            <span className="text-muted-foreground">
                              Allergies:
                            </span>{" "}
                            {activeAppointment.patient.allergies.length > 0
                              ? activeAppointment.patient.allergies.join(", ")
                              : "None"}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Session Notes */}
        <div className="col-span-4">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Session Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Notes textarea */}
              <Textarea
                placeholder={
                  activeSession
                    ? "Type session notes here..."
                    : "Start a session to begin taking notes..."
                }
                value={sessionNotes}
                onChange={(e) => setSessionNotes(e.target.value)}
                disabled={!activeSession}
                className="min-h-[160px] resize-none"
              />

              {/* Quick-add buttons */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Quick Actions
                </p>
                <div className="flex flex-wrap gap-2">
                  <Dialog
                    open={dialogType === "prescribe"}
                    onOpenChange={(open) =>
                      setDialogType(open ? "prescribe" : null)
                    }
                  >
                    <DialogTrigger
                      render={
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={!activeSession}
                          className="text-xs gap-1"
                        />
                      }
                    >
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                        />
                      </svg>
                      Prescribe Medication
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Prescribe Medication</DialogTitle>
                      </DialogHeader>
                      <div className="py-4 text-sm text-muted-foreground">
                        <p>
                          Prescription form would appear here with medication
                          search, dosage, frequency, and duration fields.
                        </p>
                        <div className="mt-4 flex justify-end">
                          <Button
                            size="sm"
                            className="bg-teal-600 hover:bg-teal-700 text-white"
                            onClick={() => {
                              setSessionNotes(
                                (prev) =>
                                  prev + "\n[Prescription added]\n"
                              );
                              setDialogType(null);
                            }}
                          >
                            Add Prescription
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Dialog
                    open={dialogType === "lab"}
                    onOpenChange={(open) =>
                      setDialogType(open ? "lab" : null)
                    }
                  >
                    <DialogTrigger
                      render={
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={!activeSession}
                          className="text-xs gap-1"
                        />
                      }
                    >
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        />
                      </svg>
                      Order Lab Test
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Order Lab Test</DialogTitle>
                      </DialogHeader>
                      <div className="py-4 text-sm text-muted-foreground">
                        <p>
                          Lab order form would appear here with test selection,
                          urgency, and special instructions.
                        </p>
                        <div className="mt-4 flex justify-end">
                          <Button
                            size="sm"
                            className="bg-teal-600 hover:bg-teal-700 text-white"
                            onClick={() => {
                              setSessionNotes(
                                (prev) =>
                                  prev + "\n[Lab test ordered]\n"
                              );
                              setDialogType(null);
                            }}
                          >
                            Order Test
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Dialog
                    open={dialogType === "followup"}
                    onOpenChange={(open) =>
                      setDialogType(open ? "followup" : null)
                    }
                  >
                    <DialogTrigger
                      render={
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={!activeSession}
                          className="text-xs gap-1"
                        />
                      }
                    >
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      Schedule Follow-up
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Schedule Follow-up</DialogTitle>
                      </DialogHeader>
                      <div className="py-4 text-sm text-muted-foreground">
                        <p>
                          Follow-up scheduling form would appear here with date
                          picker, time slots, and appointment type selection.
                        </p>
                        <div className="mt-4 flex justify-end">
                          <Button
                            size="sm"
                            className="bg-teal-600 hover:bg-teal-700 text-white"
                            onClick={() => {
                              setSessionNotes(
                                (prev) =>
                                  prev + "\n[Follow-up scheduled]\n"
                              );
                              setDialogType(null);
                            }}
                          >
                            Schedule
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <Separator />

              {/* Previous Visit Notes */}
              <div className="space-y-3">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Previous Visit Notes
                </p>
                {previousNotes.map((note, idx) => (
                  <Card key={idx} className="bg-gray-50">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium">
                          {note.doctor}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {note.date}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {note.note}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
