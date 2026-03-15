"use client";

import { useState, useEffect, useRef } from "react";
import { doctors } from "@/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const assignedDoctor = doctors.find((d) => d.id === "D007")!;

interface ChatMessage {
  sender: "patient" | "doctor";
  text: string;
  time: string;
}

const initialMessages: ChatMessage[] = [
  {
    sender: "doctor",
    text: "Hello! I can see you now. How have you been feeling since our last appointment?",
    time: "14:01",
  },
  {
    sender: "patient",
    text: "Hi Doctor, I've been doing better overall. The new medication seems to help with sleep.",
    time: "14:02",
  },
  {
    sender: "doctor",
    text: "That's great to hear. Any side effects you've noticed?",
    time: "14:02",
  },
];

export default function PatientTelehealthPage() {
  const [inSession, setInSession] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialMessages);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!inSession) {
      setSessionSeconds(0);
      return;
    }
    const interval = setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [inSession]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;
    setChatMessages((prev) => [
      ...prev,
      { sender: "patient", text: chatInput.trim(), time: timeStr },
    ]);
    setChatInput("");

    // Simulate doctor reply after a short delay
    setTimeout(() => {
      const replies = [
        "I understand. Let me make a note of that.",
        "Thank you for sharing that. We'll adjust accordingly.",
        "Good, that's consistent with what I'd expect.",
        "Let's discuss that further. Can you tell me more?",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      const replyTime = new Date();
      const replyTimeStr = `${replyTime
        .getHours()
        .toString()
        .padStart(2, "0")}:${replyTime
        .getMinutes()
        .toString()
        .padStart(2, "0")}`;
      setChatMessages((prev) => [
        ...prev,
        { sender: "doctor", text: reply, time: replyTimeStr },
      ]);
    }, 2000);
  };

  const joinSession = () => {
    setInSession(true);
    setSessionSeconds(0);
  };

  const endSession = () => {
    setInSession(false);
    setChatMessages(initialMessages);
  };

  // ---- Waiting Room View ----
  if (!inSession) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-teal-50 to-blue-50 flex items-center justify-center p-6">
        <Card className="w-full max-w-lg shadow-lg border-0">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-bold text-gray-900">
              Your Virtual Consultation
            </CardTitle>
            <p className="text-muted-foreground mt-1">
              Please wait while we connect you with your doctor
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Doctor Info */}
            <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
              <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-lg">
                {assignedDoctor.avatar}
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {assignedDoctor.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {assignedDoctor.specialty}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <svg
                    className="w-3.5 h-3.5 text-yellow-500 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-xs text-muted-foreground">
                    {assignedDoctor.rating}
                  </span>
                </div>
              </div>
            </div>

            {/* Queue Info */}
            <div className="text-center space-y-3 py-4">
              <div className="flex items-center justify-center gap-3">
                {/* Pulsing dot */}
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
                </span>
                <span className="text-sm font-medium text-teal-700">
                  Connecting...
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-gray-900">
                  You are{" "}
                  <span className="text-teal-600">#2</span> in line
                </p>
                <p className="text-muted-foreground">
                  Estimated wait time:{" "}
                  <span className="font-medium text-gray-700">~5 minutes</span>
                </p>
              </div>
            </div>

            <Separator />

            {/* Tips */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-700">
                While you wait:
              </p>
              <div className="space-y-2">
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <svg
                    className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Make sure your camera and microphone are working
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <svg
                    className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Have your medication list ready
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <svg
                    className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Find a quiet, well-lit space for your consultation
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <svg
                    className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Write down any questions you want to ask
                </div>
              </div>
            </div>

            {/* Join Button */}
            <Button
              size="lg"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white text-lg py-6"
              onClick={joinSession}
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              Join Session
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---- In Session View ----
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Top Bar - Doctor Info */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-sm">
            {assignedDoctor.avatar}
          </div>
          <div>
            <p className="text-white font-medium text-sm">
              {assignedDoctor.name}
            </p>
            <p className="text-gray-400 text-xs">{assignedDoctor.specialty}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-green-600/20 text-green-400 border-green-600/30 font-mono">
            {formatTime(sessionSeconds)}
          </Badge>
          <Badge className="bg-red-600/20 text-red-400 border-red-600/30">
            <span className="relative flex h-2 w-2 mr-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            LIVE
          </Badge>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Video Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Feed */}
          <div className="flex-1 relative bg-gray-800 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <svg
                className="w-24 h-24 mx-auto mb-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              <p className="text-lg">Video Feed</p>
              <p className="text-sm text-gray-600 mt-1">
                {assignedDoctor.name}
              </p>
            </div>

            {/* Self-view picture-in-picture */}
            <div className="absolute bottom-4 right-4 w-40 h-28 bg-gray-700 rounded-lg flex items-center justify-center border border-gray-600 shadow-lg">
              <div className="text-center text-gray-400">
                <svg
                  className="w-8 h-8 mx-auto mb-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span className="text-xs">You</span>
              </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="bg-gray-800 border-t border-gray-700 px-6 py-4 flex items-center justify-center gap-4">
            <Button
              size="lg"
              variant={isMuted ? "destructive" : "secondary"}
              className={`rounded-full w-14 h-14 p-0 ${
                !isMuted
                  ? "bg-gray-600 hover:bg-gray-500 text-white border-0"
                  : ""
              }`}
              onClick={() => setIsMuted(!isMuted)}
              title={isMuted ? "Unmute" : "Mute"}
            >
              <svg
                className="w-6 h-6"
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
            </Button>

            <Button
              size="lg"
              variant={isCameraOff ? "destructive" : "secondary"}
              className={`rounded-full w-14 h-14 p-0 ${
                !isCameraOff
                  ? "bg-gray-600 hover:bg-gray-500 text-white border-0"
                  : ""
              }`}
              onClick={() => setIsCameraOff(!isCameraOff)}
              title={isCameraOff ? "Turn Camera On" : "Turn Camera Off"}
            >
              <svg
                className="w-6 h-6"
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
            </Button>

            <Button
              size="lg"
              variant="secondary"
              className={`rounded-full w-14 h-14 p-0 ${
                showChat
                  ? "bg-teal-600 hover:bg-teal-500 text-white border-0"
                  : "bg-gray-600 hover:bg-gray-500 text-white border-0"
              }`}
              onClick={() => setShowChat(!showChat)}
              title="Toggle Chat"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </Button>

            <Button
              size="lg"
              variant="destructive"
              className="rounded-full w-14 h-14 p-0"
              onClick={endSession}
              title="End Call"
            >
              <svg
                className="w-6 h-6"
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
            </Button>
          </div>
        </div>

        {/* Chat Side Panel */}
        {showChat && (
          <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
            <div className="px-4 py-3 border-b border-gray-700">
              <h3 className="text-white font-medium text-sm">Live Chat</h3>
              <p className="text-gray-400 text-xs">
                Chat with {assignedDoctor.name}
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.sender === "patient" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3 py-2 ${
                      msg.sender === "patient"
                        ? "bg-teal-600 text-white"
                        : "bg-gray-700 text-gray-200"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        msg.sender === "patient"
                          ? "text-teal-200"
                          : "text-gray-400"
                      }`}
                    >
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-3 border-t border-gray-700">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex gap-2"
              >
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type a message..."
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 text-sm"
                />
                <Button
                  type="submit"
                  size="sm"
                  className="bg-teal-600 hover:bg-teal-700 text-white px-3"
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
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </Button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
