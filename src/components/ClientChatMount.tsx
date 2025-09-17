"use client";

import ChatButton from "@/components/ChatButton";

export default function ClientChatMount() {
  return (
    <div
      className="
        fixed left-auto
        !right-[max(env(safe-area-inset-right,0px),24px)]
        !bottom-[max(env(safe-area-inset-bottom,0px),24px)]
        z-[10000] pointer-events-none
      "
      style={{ left: "auto" }} // 혹시 전역 left:0이 있으면 무효화
    >
      <div className="pointer-events-auto">
        <ChatButton />
      </div>
    </div>
  );
}
