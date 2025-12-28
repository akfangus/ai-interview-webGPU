"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { User, Bot } from "lucide-react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MessageItemProps {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

export function MessageItem({ role, content, timestamp }: MessageItemProps) {
  const isAssistant = role === "assistant";
  const isSystem = role === "system";

  if (isSystem) {
    return (
      <div className="my-4 text-center">
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-500 dark:bg-zinc-900">
          {content}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex w-full gap-4 py-4",
        isAssistant ? "justify-start" : "justify-end"
      )}
    >
      {isAssistant && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
          <Bot size={18} />
        </div>
      )}

      <div
        className={cn(
          "flex max-w-[80%] flex-col gap-1",
          isAssistant ? "items-start" : "items-end"
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-2 text-sm leading-relaxed",
            isAssistant
              ? "bg-white text-zinc-900 shadow-sm border border-zinc-100 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-800"
              : "bg-blue-600 text-white shadow-md"
          )}
        >
          {content.split("\n").map((line, i) => (
            <p key={i} className={i > 0 ? "mt-2" : ""}>
              {line}
            </p>
          ))}
        </div>
        <span className="text-[10px] text-zinc-400">
          {timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      {!isAssistant && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          <User size={18} />
        </div>
      )}
    </div>
  );
}
