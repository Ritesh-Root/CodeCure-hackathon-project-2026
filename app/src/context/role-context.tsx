"use client";

import React, { createContext, useContext, useState } from "react";
import { patients, type Patient } from "@/data";

type Role = "staff" | "patient";

interface RoleContextValue {
  role: Role;
  setRole: (role: Role) => void;
  currentPatient: Patient;
}

const RoleContext = createContext<RoleContextValue | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>("staff");
  const currentPatient = patients[0];

  return (
    <RoleContext.Provider value={{ role, setRole, currentPatient }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return context;
}
