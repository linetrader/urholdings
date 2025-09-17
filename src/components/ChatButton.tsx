"use client";

import { useState } from "react";
import Image from "next/image";
import chatIcon from "@/images/chat-navy.png";
import ChatModal from "@/components/ChatModalTW";

export default function ChatButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="
          sticky bottom-8 right-8
          float-right      /* 오른쪽 끝 정렬 */
          z-[1000]
        "
        style={{ display: "inline-block" }}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="실시간 채팅"
          className="
    relative
    flex h-14 w-14 items-center justify-center
    rounded-full bg-white shadow-lg ring-1 ring-gray-200
    hover:scale-105 transition-transform
  "
        >
          <Image
            src={chatIcon}
            alt="Chat Icon"
            fill
            sizes="56px"
            className="object-contain p-3"
          />
        </button>
      </div>

      <ChatModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
