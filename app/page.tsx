"use client";

import { useEffect } from "react";
import { InterviewLayout } from "@/components/layout/interview-layout";
import { MessageList } from "@/components/chat/message-list";
import { ChatInput } from "@/components/chat/chat-input";
import { Trash2 } from "lucide-react";
import { ModelLoader } from "@/components/model-loader";
import { useWebLLM } from "@/hooks/use-web-llm";
import { useInterviewStore } from "@/store/interview-store";

export default function InterviewPage() {
  const { generateResponse } = useWebLLM();
  const { currentSession, startNewSession, isModelLoaded } =
    useInterviewStore();

  useEffect(() => {
    const initSession = async () => {
      // 현재 세션이 없으면 새로 생성
      if (!currentSession) {
        await startNewSession(
          `프론트엔드 면접 ${new Date().toLocaleDateString()}`
        );
      }
    };
    initSession();
  }, [currentSession, startNewSession]);

  const handleSendMessage = (message: string) => {
    generateResponse(message);
  };

  return (
    <InterviewLayout>
      <ModelLoader />

      <div className="flex h-full flex-col bg-white dark:bg-black">
        {/* Header (Desktop) */}
        <div className="hidden h-16 items-center border-b border-zinc-50 px-8 dark:border-zinc-900 lg:flex">
          <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {currentSession?.title || "AI 면접관"}
          </h1>
          {isModelLoaded && (
            <div className="ml-4 flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
              <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-tighter">
                AI Online
              </span>
            </div>
          )}

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => {
                if (
                  window.confirm(
                    "현재 면접 기록을 완전히 삭제하시겠습니까?\n삭제된 데이터는 복구할 수 없습니다."
                  )
                ) {
                  if (currentSession?.id) {
                    useInterviewStore
                      .getState()
                      .deleteSession(currentSession.id);
                  }
                }
              }}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-500 hover:bg-zinc-100 hover:text-red-600 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-red-400 transition-colors"
              title="세션 삭제"
            >
              <Trash2 size={14} />
              <span>삭제</span>
            </button>
          </div>
        </div>

        {/* Scrollable Message Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl">
            <MessageList />
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-zinc-50 p-4 dark:border-zinc-900">
          <div className="mx-auto max-w-3xl">
            <ChatInput onSend={handleSendMessage} />
            <p className="mt-2 text-center text-[10px] text-zinc-400">
              AI가 생성한 답변은 100% 정확하지 않을 수 있으며, 면접 준비를 위한
              튜터링 용도로 활용해주세요.
            </p>
          </div>
        </div>
      </div>
    </InterviewLayout>
  );
}
