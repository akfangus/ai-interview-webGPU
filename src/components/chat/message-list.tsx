"use client";

import { useEffect, useRef } from "react";
import { useInterviewStore } from "../../store/interview-store";
import { MessageItem } from "./message-item";
import { Loader2 } from "lucide-react";

export function MessageList() {
  const { messages, isGenerating } = useInterviewStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isGenerating]);

  return (
    <div className="flex flex-col px-4">
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-zinc-900 dark:text-blue-400">
            👋
          </div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            면접을 시작해볼까요?
          </h3>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            아래 입력창에 첫 인사를 건네주세요. AI 면접관이 첫 질문을 드릴
            것입니다.
          </p>
        </div>
      )}

      {messages.map((msg) => (
        <MessageItem
          key={msg.id}
          role={msg.role}
          content={msg.content}
          timestamp={msg.timestamp}
        />
      ))}

      {isGenerating && (
        <div className="flex items-center gap-2 py-4 text-xs text-zinc-400">
          <Loader2 size={14} className="animate-spin" />
          AI 면접관이 답변을 분석 중입니다...
        </div>
      )}

      <div ref={bottomRef} className="h-4" />
    </div>
  );
}
