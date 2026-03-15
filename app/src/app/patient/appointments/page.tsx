"use client";

import { useState } from "react";
import { appointments, doctors } from "@/data";
import { useRole } from "@/context/role-context";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CalendarDays,
  Clock,
  Video,
  MapPin,
  Star,
  Phone,
  Plus,
  Filter,
  ChevronRight,
  Stethoscope,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

function getDoctorName(doctorId: string) {
  return doctors.find((d) => d.id === doctorId)?.name ?? "Unknown";
}

function getDoctor(doctorId: string) {
  return doctors.find((d) => d.id === doctorId);
}

function formatTime(time: string) {
  const [h, m] = time.split(":");
  const hour = parseInt(h);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${m} ${ampm}`;
}

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatShortDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function statusIcon(status: string) {
  if (status === "completed") return <CheckCircle className="h-4 w-4 text-emerald-500" />;
  if (status === "cancelled") return <XCircle className="h-4 w-4 text-red-500" />;
  if (status === "no-show") return <AlertCircle className="h-4 w-4 text-amber-500" />;
  return <Clock className="h-4 w-4 text-blue-500" />;
}

function statusBadgeClass(status: string) {
  if (status === "completed") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (status === "cancelled") return "border-red-200 bg-red-50 text-red-700";
  if (status === "no-show") return "border-amber-200 bg-amber-50 text-amber-700";
  return "border-blue-200 bg-blue-50 text-blue-700";
}

export default function PatientAppointments() {
  const { currentPatient } = useRole();
  const [filter, setFilter] = useState<"upcoming" | "past" | "all">("upcoming");
  const [selectedAppt, setSelectedAppt] = useState<typeof appointments[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const today = "2026-03-16";

  const myAppointments = appointments
    .filter((a) => a.patientId === currentPatient.id)
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

  const filtered = myAppointments.filter((a) => {
    if (filter === "upcoming") return a.date >= today && a.status === "scheduled";
    if (filter === "past") return a.date < today || a.status !== "scheduled";
    return true;
  });

  const upcomingCount = myAppointments.filter(
    (a) => a.date >= today && a.status === "scheduled"
  ).length;

  const nextAppointment = myAppointments.find(
    (a) => a.date >= today && a.status === "scheduled"
  );

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Appointments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {upcomingCount} upcoming appointment{upcomingCount !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          className="gap-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-lg shadow-teal-500/25"
          onClick={() => setBookingOpen(true)}
        >
          <Plus className="h-4 w-4" />
          Book Appointment
        </Button>
      </div>

      {/* Next Appointment Highlight */}
      {nextAppointment && (
        <Card className="mb-6 border-teal-200 bg-gradient-to-r from-teal-50 to-emerald-50 overflow-hidden">
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <CalendarDays className="h-4 w-4 text-teal-600" />
              <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                Next Appointment
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Avatar className="h-14 w-14">
                <AvatarFallback className="bg-teal-100 text-sm font-semibold text-teal-700">
                  {getDoctor(nextAppointment.doctorId)?.avatar ?? "?"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-lg font-semibold text-slate-900">
                  {getDoctorName(nextAppointment.doctorId)}
                </p>
                <p className="text-sm text-slate-600">
                  {getDoctor(nextAppointment.doctorId)?.specialty} &middot;{" "}
                  {getDoctor(nextAppointment.doctorId)?.department}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatShortDate(nextAppointment.date)}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {formatTime(nextAppointment.time)} &middot; {nextAppointment.duration}min
                  </span>
                  <Badge
                    variant="outline"
                    className={`text-[10px] ${
                      nextAppointment.type === "telehealth"
                        ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                        : "border-teal-200 bg-teal-50 text-teal-700"
                    }`}
                  >
                    {nextAppointment.type === "telehealth" ? (
                      <Video className="h-2.5 w-2.5 mr-0.5" />
                    ) : (
                      <MapPin className="h-2.5 w-2.5 mr-0.5" />
                    )}
                    {nextAppointment.type === "telehealth" ? "Virtual" : "In-Person"}
                  </Badge>
                </div>
              </div>
              <div className="hidden sm:flex gap-2">
                {nextAppointment.type === "telehealth" && (
                  <Button size="sm" className="gap-1.5 bg-indigo-600 hover:bg-indigo-700">
                    <Video className="h-3.5 w-3.5" />
                    Join Call
                  </Button>
                )}
                <Button variant="outline" size="sm">
                  Reschedule
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-4">
        {(["upcoming", "past", "all"] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            size="sm"
            className={`text-xs capitalize ${
              filter === f ? "bg-slate-900 shadow-lg" : ""
            }`}
            onClick={() => setFilter(f)}
          >
            {f === "upcoming" ? "Upcoming" : f === "past" ? "Past" : "All"}
          </Button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <Card className="p-8 text-center bg-white">
            <CalendarDays className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <p className="text-sm text-slate-500">No {filter} appointments found</p>
          </Card>
        )}

        {filtered.map((appt) => {
          const doc = getDoctor(appt.doctorId);
          return (
            <Card
              key={appt.id}
              className="bg-white hover:shadow-md transition-all cursor-pointer"
              onClick={() => {
                setSelectedAppt(appt);
                setDialogOpen(true);
              }}
            >
              <div className="p-4 flex items-center gap-4">
                <Avatar className="h-12 w-12 shrink-0">
                  <AvatarFallback className="bg-teal-100 text-xs font-medium text-teal-700">
                    {doc?.avatar ?? "?"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {getDoctorName(appt.doctorId)}
                    </p>
                    <Badge variant="outline" className={`text-[10px] ${statusBadgeClass(appt.status)}`}>
                      {statusIcon(appt.status)}
                      <span className="ml-1 capitalize">{appt.status === "no-show" ? "No Show" : appt.status}</span>
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {doc?.specialty} &middot; {appt.notes?.split(".")[0]}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <CalendarDays className="h-3 w-3" />
                      {formatShortDate(appt.date)}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="h-3 w-3" />
                      {formatTime(appt.time)}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      {appt.type === "telehealth" ? (
                        <Video className="h-3 w-3 text-indigo-400" />
                      ) : (
                        <MapPin className="h-3 w-3 text-teal-400" />
                      )}
                      {appt.type === "telehealth" ? "Virtual" : "In-Person"}
                    </span>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-300 shrink-0" />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Appointment Detail Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          {selectedAppt && (
            <>
              <DialogHeader>
                <DialogTitle>Appointment Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-teal-100 text-sm font-medium text-teal-700">
                      {getDoctor(selectedAppt.doctorId)?.avatar ?? "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-slate-900">
                      {getDoctorName(selectedAppt.doctorId)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {getDoctor(selectedAppt.doctorId)?.specialty} &middot;{" "}
                      {getDoctor(selectedAppt.doctorId)?.department}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span className="text-xs text-slate-600">
                        {getDoctor(selectedAppt.doctorId)?.rating} rating
                      </span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Date</p>
                    <p className="text-sm font-medium text-slate-800">
                      {formatDate(selectedAppt.date)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Time</p>
                    <p className="text-sm font-medium text-slate-800">
                      {formatTime(selectedAppt.time)} &middot; {selectedAppt.duration}min
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Type</p>
                    <Badge
                      variant="outline"
                      className={
                        selectedAppt.type === "telehealth"
                          ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                          : "border-teal-200 bg-teal-50 text-teal-700"
                      }
                    >
                      {selectedAppt.type === "telehealth" ? (
                        <Video className="h-3 w-3 mr-1" />
                      ) : (
                        <MapPin className="h-3 w-3 mr-1" />
                      )}
                      {selectedAppt.type === "telehealth" ? "Telehealth" : "In-Person"}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Status</p>
                    <Badge variant="outline" className={statusBadgeClass(selectedAppt.status)}>
                      {selectedAppt.status.charAt(0).toUpperCase() + selectedAppt.status.slice(1)}
                    </Badge>
                  </div>
                </div>

                {selectedAppt.notes && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Notes</p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {selectedAppt.notes}
                      </p>
                    </div>
                  </>
                )}

                {selectedAppt.status === "scheduled" && (
                  <div className="flex gap-2 pt-2">
                    {selectedAppt.type === "telehealth" && (
                      <Button size="sm" className="flex-1 bg-indigo-600 hover:bg-indigo-700 gap-1.5">
                        <Video className="h-3.5 w-3.5" />
                        Join Call
                      </Button>
                    )}
                    <Button variant="outline" size="sm" className="flex-1">
                      Reschedule
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Book Appointment Dialog */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Book New Appointment</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <p className="text-sm text-slate-500">
              Select a doctor to schedule your appointment.
            </p>
            <div className="space-y-2">
              {doctors.slice(0, 6).map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 hover:bg-teal-50/50 hover:border-teal-200 transition-colors cursor-pointer"
                >
                  <Avatar>
                    <AvatarFallback className="bg-teal-100 text-xs font-medium text-teal-700">
                      {doc.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">{doc.name}</p>
                    <p className="text-xs text-slate-500">{doc.specialty} &middot; {doc.department}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs text-slate-600">{doc.rating}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300" />
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 text-center">
              Select a doctor to view available time slots
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
