"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

/** 메시지 타입 */
type MessageType = "text" | "image" | "video" | "file" | "system";
interface ChatMessage {
  id: string;
  room: string;
  nickname?: string;
  type: MessageType;
  text?: string;
  url?: string;
  name?: string;
  mime?: string;
  size?: number;
  ts: number;
  system?: boolean;
}

/**
 * Tailwind 모달형 채팅 컴포넌트 (UI 전용)
 * - 부모에서 open/onClose 제어
 * - 지금은 로컬 에코(데모). 실시간 연동은 TODO 지점 교체
 */
export default function ChatModalTW({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
    let el = document.getElementById("modal-root") as HTMLDivElement | null;
    if (!el) {
      el = document.createElement("div");
      el.id = "modal-root";
      document.body.appendChild(el);
    }
    rootRef.current = el;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!open || !mounted || !rootRef.current) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 p-3"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="h-[min(92vh,720px)] w-[min(96vw,1000px)] overflow-hidden rounded-2xl bg-white shadow-2xl">
        <ChatPanel onClose={onClose} />
      </div>
    </div>,
    rootRef.current
  );
}

function ChatPanel({ onClose }: { onClose: () => void }) {
  const [room, setRoom] = useState("lobby");
  const [nickname, setNickname] = useState("");
  const [joined, setJoined] = useState(false);
  const [people, setPeople] = useState<string[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const join = () => {
    const nick =
      nickname.trim() || `user_${Math.random().toString(36).slice(2, 6)}`;
    setNickname(nick);
    setJoined(true);
    setPeople((prev) => Array.from(new Set([...prev, nick])));
    pushSystem(`[${room}]에 입장했습니다.`);
    // TODO: socket.emit('join', { room, nickname: nick })
  };

  const sendText = () => {
    if (!text.trim()) return;
    const payload: ChatMessage = {
      id: Date.now() + "_" + Math.random().toString(36).slice(2),
      room,
      nickname,
      type: "text",
      text,
      ts: Date.now(),
    };
    setMessages((p) => [...p, payload]);
    setText("");
    // TODO: socket.emit('chat', { room, text })
  };

  const onPickFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files ? Array.from(e.target.files) : [];
    setFiles(list);
  };

  const sendFiles = async () => {
    if (files.length === 0) return;
    const metas: ChatMessage[] = await Promise.all(
      files.map(async (f) => {
        const url = URL.createObjectURL(f); // 데모용 미리보기 URL
        const kind: MessageType = f.type.startsWith("image/")
          ? "image"
          : f.type.startsWith("video/")
          ? "video"
          : "file";
        return {
          id: "f_" + Date.now() + "_" + Math.random().toString(36).slice(2),
          room,
          nickname,
          type: kind,
          name: f.name,
          mime: f.type,
          size: f.size,
          url,
          ts: Date.now(),
        };
      })
    );
    setMessages((p) => [...p, ...metas]);
    setFiles([]);
    // TODO: 1) POST /api/upload/sign → 2) direct upload → 3) socket.emit('chat', { type, url, ... })
  };

  const pushSystem = (text: string) =>
    setMessages((p) => [
      ...p,
      {
        id: "sys_" + Date.now(),
        system: true,
        text,
        ts: Date.now(),
        room,
        type: "system",
      },
    ]);

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-14 items-center justify-between border-b border-gray-200 px-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold">실시간 채팅</span>
          <span className="text-xs text-gray-500">
            {joined ? "🟢 연결됨(데모)" : "🔴 미입장"}
          </span>
        </div>
        <button onClick={onClose} className="text-lg" aria-label="닫기">
          ✕
        </button>
      </header>

      <div className="grid flex-1 grid-cols-[260px_1fr] gap-3 p-3">
        <aside className="border-r border-gray-200 pr-3">
          <div className="mt-2 flex items-center gap-2 text-sm">
            방
            <select
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="h-10 rounded border border-gray-300 px-3"
            >
              <option value="lobby">lobby</option>
              <option value="biz">biz</option>
              <option value="dev">dev</option>
            </select>
            <button
              onClick={join}
              className="h-10 rounded-[10px] bg-[#2B5FFF] px-3 text-sm font-semibold text-white hover:bg-[#1F4FFF]"
            >
              입장
            </button>
          </div>

          <hr className="my-3" />
          <div className="mt-2 flex items-center gap-3">
            <div className="font-semibold">파일</div>
            <label
              className="
    flex items-center justify-center   /* ⬅️ 세로·가로 중앙 정렬 */
    h-10 cursor-pointer
    rounded-[10px] bg-[#2B5FFF]
    px-3 text-sm font-semibold text-white
    hover:bg-[#1F4FFF]
  "
            >
              선택
              <input
                type="file"
                multiple
                className="hidden"
                onChange={onPickFiles}
              />
            </label>
            <span className="text-xs text-gray-500">
              {files.length ? `${files.length}개 선택됨` : "선택된 파일 없음"}
            </span>

            <button
              onClick={sendFiles}
              disabled={!files.length}
              className="h-10 rounded-[10px] border border-gray-300 px-3 text-sm disabled:opacity-40"
            >
              전송
            </button>
          </div>

          <hr className="my-3" />
          <div className="font-semibold">현재 인원</div>
          <ul className="ml-4 mt-1 list-disc text-sm">
            {people.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </aside>

        <section className="flex flex-col">
          <div className="flex-1 overflow-auto rounded border border-gray-200 p-3">
            {messages.map((m) => (
              <div key={m.id} className="my-1 text-sm">
                {m.system ? (
                  <em className="text-gray-500">{m.text}</em>
                ) : m.type === "image" ? (
                  <div>
                    <strong className="mr-2">{m.nickname || "익명"}</strong>
                    <span className="mr-2 align-middle">📷</span>
                    <Image
                      src={m.url as string}
                      alt={m.name || "첨부 이미지"}
                      width={400}
                      height={300}
                      className="mt-1 max-h-80 rounded border object-contain"
                    />
                  </div>
                ) : m.type === "video" ? (
                  <div>
                    <strong className="mr-2">{m.nickname || "익명"}</strong>
                    <span className="mr-2 align-middle">🎬</span>
                    <video
                      src={m.url}
                      controls
                      className="mt-1 max-h-80 rounded border"
                    />
                  </div>
                ) : m.type === "file" ? (
                  <div>
                    <strong className="mr-2">{m.nickname || "익명"}</strong>
                    <span className="mr-2 align-middle">📎</span>
                    <a
                      href={m.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#2B5FFF] underline"
                    >
                      {m.name}
                    </a>
                  </div>
                ) : (
                  <>
                    <strong className="mr-2">{m.nickname || "익명"}</strong>
                    <span>{m.text}</span>
                  </>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="mt-2 flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendText()}
              placeholder="메시지 입력"
              className="h-11 flex-1 rounded border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10"
            />
            <button
              onClick={sendText}
              className="h-11 rounded-[10px] bg-[#2B5FFF] px-4 text-sm font-semibold text-white hover:bg-[#1F4FFF]"
            >
              전송
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
