import { create } from "zustand";
import { db, type InterviewMessage, type InterviewSession } from "../lib/db";

interface InterviewState {
  currentSession: InterviewSession | null;
  messages: InterviewMessage[];
  loadProgress: number;
  isModelLoaded: boolean;
  statusMessage: string;
  isGenerating: boolean;

  // Actions
  setLoadProgress: (progress: number) => void;
  setIsModelLoaded: (loaded: boolean) => void;
  setStatusMessage: (message: string) => void;
  setIsGenerating: (generating: boolean) => void;

  startNewSession: (title: string) => Promise<number>;
  loadSession: (sessionId: number) => Promise<void>;
  addMessage: (
    message: Omit<InterviewMessage, "id" | "timestamp">
  ) => Promise<void>;
  clearCurrentSession: () => Promise<void>;
  deleteSession: (sessionId: number) => Promise<void>;
}

export const useInterviewStore = create<InterviewState>((set, get) => ({
  currentSession: null,
  messages: [],
  loadProgress: 0,
  isModelLoaded: false,
  statusMessage: "모델 준비 중...",
  isGenerating: false,

  setLoadProgress: (progress) => set({ loadProgress: progress }),
  setIsModelLoaded: (loaded) => set({ isModelLoaded: loaded }),
  setStatusMessage: (message) => set({ statusMessage: message }),
  setIsGenerating: (generating) => set({ isGenerating: generating }),

  startNewSession: async (title) => {
    const sessionId = await db.sessions.add({
      title,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const session = await db.sessions.get(sessionId);
    set({ currentSession: session || null, messages: [] });
    return sessionId as number;
  },

  loadSession: async (sessionId) => {
    const session = await db.sessions.get(sessionId);
    const messages = await db.messages
      .where("sessionId")
      .equals(sessionId)
      .toArray();
    set({ currentSession: session || null, messages });
  },

  addMessage: async (msg) => {
    const message: InterviewMessage = {
      ...msg,
      timestamp: new Date(),
    };
    const id = await db.messages.add(message);
    const newMessage = { ...message, id: id as number };

    set((state) => ({
      messages: [...state.messages, newMessage],
    }));

    if (get().currentSession) {
      await db.sessions.update(get().currentSession!.id!, {
        updatedAt: new Date(),
      });
    }
  },

  clearCurrentSession: async () => {
    const { currentSession } = get();
    if (!currentSession || !currentSession.id) return;

    // DB에서 현재 세션의 메시지 삭제
    await db.messages.where("sessionId").equals(currentSession.id).delete();

    // 상태 초기화
    set({ messages: [] });
  },

  deleteSession: async (sessionId) => {
    const { currentSession } = get();

    // DB에서 세션과 관련 메시지 모두 삭제
    await db.transaction("rw", db.sessions, db.messages, async () => {
      await db.messages.where("sessionId").equals(sessionId).delete();
      await db.sessions.delete(sessionId);
    });

    // 만약 삭제하려는 세션이 현재 보고 있는 세션이라면 초기화
    if (currentSession?.id === sessionId) {
      set({ currentSession: null, messages: [] });
    }
  },
}));
