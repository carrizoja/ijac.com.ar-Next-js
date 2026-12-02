"use client";

import { type ComponentType, useState } from "react";
import { usePathname } from "next/navigation";
import { getLocaleFromPath } from "../../i18n/routing";
import { chatWidgetContent } from "../../i18n/chat";
import { chatIconPath, chatLauncherClassName } from "./chat/launcher";

type ChatWidget = ComponentType<{ initialOpen?: boolean }>;

let chatModule: Promise<typeof import("./AIChat")> | null = null;

/** One shared request; a failed load (offline) is forgotten so the next click retries. */
function loadChat() {
  chatModule ??= import("./AIChat").catch((error: unknown) => {
    chatModule = null;
    throw error;
  });
  return chatModule;
}

/**
 * Stands in for AIChat on every page: the widget, its chat engine and its schema
 * validation load only when a visitor reaches for the button, then open at once.
 */
export function ChatLauncher() {
  const content = chatWidgetContent[getLocaleFromPath(usePathname())];
  const [Chat, setChat] = useState<ChatWidget | null>(null);

  if (Chat) return <Chat initialOpen />;

  const preload = () => {
    loadChat().catch(() => {});
  };
  const open = () => {
    loadChat()
      .then((module) => setChat(() => module.AIChat))
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={open}
      onPointerEnter={preload}
      onFocus={preload}
      onTouchStart={preload}
      className={`${chatLauncherClassName} hover:scale-110 active:scale-95 motion-reduce:hover:scale-100`}
      aria-label={content.openLabel}
      aria-expanded={false}
    >
      <svg aria-hidden="true" className="h-10 w-10 text-white sm:h-11 sm:w-11" viewBox="-1.6 -1.6 19.2 19.2" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d={chatIconPath} />
      </svg>
      <span aria-hidden="true" className="absolute right-0 top-0 h-3 w-3 rounded-full bg-red-500">
        <span className="block h-full w-full motion-safe:animate-ping rounded-full bg-red-400" />
      </span>
    </button>
  );
}
