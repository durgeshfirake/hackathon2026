"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Issue = {
  issue_url: string;
  issue_number: number;
  issue_state: string;
  issue_user: string;
  issue_title: string;
  issue_body: string;
  issue_label?: string;
};

type IssuesContextType = {
  issues: Issue[];
  setIssues: (issues: Issue[]) => void;
};

const IssuesContext = createContext<IssuesContextType | undefined>(undefined);

export const IssuesProvider = ({ children }: { children: ReactNode }) => {
  const [issues, setIssues] = useState<Issue[]>([]);

  return (
    <IssuesContext.Provider value={{ issues, setIssues }}>
      {children}
    </IssuesContext.Provider>
  );
};

export const useIssues = () => {
  const context = useContext(IssuesContext);
  if (!context) {
    throw new Error("useIssues must be used within an IssuesProvider");
  }
  return context;
};