"use client";

import { ReactNode, useEffect, useState } from "react";
import { useInterviewStore } from "../../store/interview-store";
import { db, type InterviewSession } from "../../lib/db";
import { useLiveQuery } from "dexie-react-hooks";
import {
  MessageSquarePlus,
  History,
  Settings,
  LogOut,
  Menu,
  X,
  Trash2,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface InterviewLayoutProps {
  children: ReactNode;
}

export function InterviewLayout({ children }: InterviewLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { currentSession, startNewSession, loadSession } = useInterviewStore();

  const sessions = useLiveQuery(() =>
    db.sessions.orderBy("updatedAt").reverse().toArray()
  );

  useEffect(() => {
    // 앱 시작 시 세션이 없으면 새로 생성하거나 마지막 세션 로드 지연 처리 등 가능
  }, []);

  const handleNewInterview = async () => {
    const title = `프론트엔드 면접 ${new Date().toLocaleDateString()}`;
    await startNewSession(title);
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen w-full bg-zinc-50 dark:bg-black overflow-hidden">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white border-r border-zinc-100 transition-transform duration-300 ease-in-out dark:bg-zinc-950 dark:border-zinc-900 lg:static lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between px-6 border-b border-zinc-50 dark:border-zinc-900">
          <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Interview AI
          </h2>
          <button className="lg:hidden" onClick={() => setIsSidebarOpen(false)}>
            <X size={20} className="text-zinc-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <button
            onClick={handleNewInterview}
            className="flex w-full items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-md transition-all hover:bg-blue-700 active:scale-[0.98]"
          >
            <MessageSquarePlus size={18} />
            새로운 면접 시작
          </button>

          <div className="space-y-2">
            <h3 className="px-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              최근 면접 기록
            </h3>
            <div className="space-y-1">
              {sessions?.map((session) => (
                <button
                  key={session.id}
                  onClick={() => {
                    loadSession(session.id!);
                    setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
                    currentSession?.id === session.id
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                  )}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <History size={16} className="shrink-0" />
                    <span className="truncate">{session.title}</span>
                  </div>

                  <div
                    role="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        window.confirm(
                          "이 면접 기록을 완전히 삭제하시겠습니까?"
                        )
                      ) {
                        useInterviewStore.getState().deleteSession(session.id!);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-200 hover:text-red-500 dark:hover:bg-zinc-800 dark:hover:text-red-400 transition-all"
                    title="기록 삭제"
                  >
                    <Trash2 size={14} />
                  </div>
                </button>
              ))}
              {(!sessions || sessions.length === 0) && (
                <p className="px-4 py-8 text-center text-xs text-zinc-400 italic">
                  기록이 없습니다.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-50 p-4 dark:border-zinc-900">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900">
            <Settings size={18} />
            설정
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col relative">
        <header className="flex h-16 items-center justify-between border-b border-zinc-100 bg-white/50 px-6 backdrop-blur-md dark:border-zinc-900 dark:bg-black/50 lg:hidden">
          <button onClick={() => setIsSidebarOpen(true)}>
            <Menu size={20} className="text-zinc-600 dark:text-zinc-400" />
          </button>
          <span className="font-semibold text-zinc-900 dark:text-zinc-100 truncate max-w-[200px]">
            {currentSession?.title || "AI 면접관"}
          </span>
          <div className="w-8" />
        </header>

        <div className="flex-1 overflow-hidden relative">{children}</div>
      </main>
    </div>
  );
}
