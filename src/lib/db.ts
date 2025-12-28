import Dexie, { type Table } from "dexie";

export interface InterviewSession {
  id?: number;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InterviewMessage {
  id?: number;
  sessionId: number;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  score?: number;
  feedback?: string;
}

export class InterviewDB extends Dexie {
  sessions!: Table<InterviewSession>;
  messages!: Table<InterviewMessage>;

  constructor() {
    super("InterviewDB");
    this.version(1).stores({
      sessions: "++id, title, createdAt, updatedAt",
      messages: "++id, sessionId, role, timestamp",
    });
  }
}

export const db = new InterviewDB();
