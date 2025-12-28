import { WebWorkerMLCEngineHandler } from "@mlc-ai/web-llm";

// WebWorker에서 Engine 핸들러를 설정합니다.
// WebWorkerMLCEngineHandler는 내부적으로 MLCEngine을 생성하거나 관리합니다.
const handler = new WebWorkerMLCEngineHandler();

onmessage = (msg: MessageEvent) => {
  handler.onmessage(msg);
};
