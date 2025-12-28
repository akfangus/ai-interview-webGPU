"use client";

import { useInterviewStore } from "../store/interview-store";
import { useWebLLM } from "../hooks/use-web-llm";
import { useEffect } from "react";
import { Cpu, Loader2 } from "lucide-react";

export function ModelLoader() {
  const { loadProgress, statusMessage, isModelLoaded } = useInterviewStore();
  const { initEngine } = useWebLLM();

  useEffect(() => {
    if (!isModelLoaded) {
      initEngine();
    }
  }, [isModelLoaded, initEngine]);

  if (isModelLoaded) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md dark:bg-black/80">
      <div className="w-full max-w-md p-8 text-center">
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <Cpu className="h-16 w-16 text-blue-600 animate-pulse" />
            <Loader2 className="absolute -right-2 -top-2 h-6 w-6 text-blue-400 animate-spin" />
          </div>
        </div>

        <h2 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          AI 면접관 준비 중
        </h2>
        <p className="mb-8 text-sm text-zinc-500 dark:text-zinc-400">
          {statusMessage || "브라우저 내에서 AI 모델을 초기화하고 있습니다..."}
        </p>

        <div className="relative h-4 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300 ease-out"
            style={{ width: `${loadProgress}%` }}
          />
        </div>
        <div className="mt-2 flex justify-end">
          <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {loadProgress}%
          </span>
        </div>

        <p className="mt-8 text-xs text-zinc-400">
          * 최초 실행 시 모델 데이터를 다운로드하느라 다소 시간이 걸릴 수
          있습니다.
        </p>
      </div>
    </div>
  );
}
