import { useEffect, useCallback } from "react";
import { WebWorkerMLCEngine, type MLCEngineInterface } from "@mlc-ai/web-llm";
import { useInterviewStore } from "../store/interview-store";
import { interviewQuestions } from "../data/interview-data";

const SELECTED_MODEL = "Llama-3.2-1B-Instruct-q4f16_1-MLC";

let sharedEngine: MLCEngineInterface | null = null;

export function useWebLLM() {
  const {
    setLoadProgress,
    setIsModelLoaded,
    setStatusMessage,
    setIsGenerating,
    addMessage,
    currentSession,
  } = useInterviewStore();

  const initEngine = useCallback(async () => {
    if (sharedEngine) {
      setIsModelLoaded(true);
      return;
    }

    setStatusMessage("AI 모델 로딩을 시작합니다...");

    try {
      // Worker 생성
      const worker = new Worker(
        new URL("../workers/ai-worker.ts", import.meta.url),
        { type: "module" }
      );

      const engine = new WebWorkerMLCEngine(worker, {
        initProgressCallback: (report) => {
          setLoadProgress(Math.round(report.progress * 100));
          setStatusMessage(report.text);
        },
      });

      // 모델 로드
      await engine.reload(SELECTED_MODEL);

      sharedEngine = engine;
      setIsModelLoaded(true);
      setStatusMessage("준비 완료! 면접을 시작할 수 있습니다.");
    } catch (error) {
      console.error("Engine initialization failed:", error);
      setStatusMessage(
        "모델 로딩에 실패했습니다. WebGPU 지원 브라우저인지 확인해주세요."
      );
    }
  }, [setLoadProgress, setIsModelLoaded, setStatusMessage]);

  const generateResponse = useCallback(
    async (userMessage: string) => {
      if (!sharedEngine || !currentSession) return;

      const { messages: currentMessages } = useInterviewStore.getState();

      setIsGenerating(true);
      await addMessage({
        sessionId: currentSession.id!,
        role: "user",
        content: userMessage,
      });

      try {
        const systemPrompt = `당신은 3년 차 주니어 프론트엔드 개발자 면접관입니다. 
      친절하면서도 핵심을 찌르는 질문을 던져주세요.
      사용자의 답변에 대해 0~100점 사이로 점수를 매기고, 그 이유와 개선점을 프론트엔드 기술 관점에서 피드백하세요.
      피드백 후에는 반드시 다음 단계의 질문이나 꼬리 질문을 하나 던지세요.
      한국어로 답변하세요.`;

        // 대화 기록 중 최근 10개를 가져와서 컨텍스트로 사용
        const historyMessages = currentMessages.slice(-10).map((m: any) => ({
          role: m.role,
          content: m.content,
        }));

        const messages = [
          { role: "system", content: systemPrompt },
          ...historyMessages,
          { role: "user", content: userMessage },
        ];

        const reply = await sharedEngine.chat.completions.create({
          messages: messages as any,
        });

        const aiResponse =
          reply.choices[0].message.content ||
          "응답을 생성하는 중 문제가 발생했습니다.";
        await addMessage({
          sessionId: currentSession.id!,
          role: "assistant",
          content: aiResponse,
        });
      } catch (error) {
        console.error("Generation failed:", error);
        await addMessage({
          sessionId: currentSession.id!,
          role: "assistant",
          content:
            "응답 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
        });
      } finally {
        setIsGenerating(false);
      }
    },
    [currentSession, addMessage, setIsGenerating]
  );

  return { initEngine, generateResponse };
}
