"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import {
  ArrowRightIcon,
  ChatIcon,
  CloseIcon,
  ExternalLinkIcon,
} from "@/components/Icons";
import type { AssistantReply } from "@/lib/assistant";
import { saveStoredRegion } from "@/lib/storage";
import { useRegion } from "@/lib/use-urusin-store";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  reply?: AssistantReply;
}

const STARTER_PROMPTS = [
  "KTP hilang di Bandung syaratnya apa?",
  "Biaya perpanjang SIM C berapa?",
  "Dompet hilang harus urus apa dulu?",
  "Cara menjadi WNI lewat jalur resmi",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Halo! Tanyakan syarat dokumen, estimasi biaya resmi (PNBP), urutan urus berkas, atau aturan daerah Anda. Semua jawaban langsung merujuk data panduan Urusin.",
};

export function ChatAssistant() {
  const region = useRegion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const listRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  const nextId = (prefix: string) => {
    const id = `${prefix}-${nextIdRef.current}`;
    nextIdRef.current += 1;
    return id;
  };

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      if (listRef.current) {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }
    });
  };

  const ask = async (rawText: string) => {
    const question = rawText.trim();
    if (!question || loading) return;

    const userMsg: ChatMessage = {
      id: nextId("u"),
      role: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    scrollToBottom();

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, regionCode: region }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reply?: AssistantReply;
        error?: string;
      };

      const botMsg: ChatMessage =
        res.ok && data.ok && data.reply
          ? {
              id: nextId("a"),
              role: "assistant",
              text: data.reply.text,
              reply: data.reply,
            }
          : {
              id: nextId("a"),
              role: "assistant",
              text:
                data.error ??
                "Maaf, gagal memproses pertanyaan. Silakan coba lagi.",
            };

      setMessages((prev) => [...prev, botMsg]);
      scrollToBottom();
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("a"),
          role: "assistant",
          text: "Koneksi sedang bermasalah. Anda tetap bisa membuka panduan langsung dari daftar layanan di halaman utama.",
        },
      ]);
      scrollToBottom();
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void ask(input);
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka asisten tanya Urusin"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d6d3c9] bg-white px-4 py-2.5 text-sm font-medium text-stone-900 shadow-sm transition-colors hover:border-[#b42318] hover:text-[#b42318]"
        >
          <ChatIcon className="h-4 w-4 text-[#b42318]" />
          <span>Tanya Urusin</span>
        </button>
      ) : (
        <section
          aria-label="Asisten Tanya Urusin"
          className="flex h-[min(520px,calc(100vh-5rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#d6d3c9] bg-[#faf9f5] shadow-lg"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#e5e3dc] bg-white px-4 py-3">
            <div>
              <h2 className="text-sm font-semibold text-stone-900">
                Tanya Urusin
              </h2>
              <p className="text-[11px] text-stone-500">
                Bantuan cepat syarat, tarif PNBP &amp; urutan berkas
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup asisten"
              className="cursor-pointer rounded-md p-1 text-stone-500 transition-colors hover:bg-[#f3f1ea] hover:text-stone-900"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Daftar Pesan */}
          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3.5 text-xs"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-3 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#b42318] text-white"
                      : "border border-[#e5e3dc] bg-white text-stone-800"
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.reply?.bullets && msg.reply.bullets.length > 0 && (
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-stone-700">
                      {msg.reply.bullets.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  )}

                  {msg.reply?.actions && msg.reply.actions.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.reply.actions.map((act) =>
                        act.external ? (
                          <a
                            key={act.href + act.label}
                            href={act.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-[#d6d3c9] bg-[#faf9f5] px-2 py-1 text-[11px] font-medium text-stone-800 hover:border-stone-400"
                          >
                            <span>{act.label}</span>
                            <ExternalLinkIcon className="h-3 w-3" />
                          </a>
                        ) : (
                          <Link
                            key={act.href + act.label}
                            href={act.href}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center gap-1 rounded bg-[#fef3f2] px-2 py-1 text-[11px] font-medium text-[#b42318] hover:underline"
                          >
                            <span>{act.label}</span>
                            <ArrowRightIcon className="h-3 w-3" />
                          </Link>
                        )
                      )}

                      {msg.reply.detectedRegion &&
                        msg.reply.detectedRegion.code !== region && (
                          <button
                            type="button"
                            onClick={() => {
                              if (msg.reply?.detectedRegion) {
                                saveStoredRegion(msg.reply.detectedRegion.code);
                              }
                            }}
                            className="cursor-pointer rounded border border-[#e5e3dc] bg-white px-2 py-1 text-[11px] text-stone-600 hover:border-stone-400 hover:text-stone-900"
                          >
                            Set domisili: {msg.reply.detectedRegion.label}
                          </button>
                        )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="pt-1">
                <p className="mb-1.5 text-[11px] font-medium text-stone-500">
                  Contoh pertanyaan cepat:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void ask(prompt)}
                      className="cursor-pointer rounded-md border border-[#e5e3dc] bg-white px-2.5 py-1.5 text-left text-[11px] text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-lg border border-[#e5e3dc] bg-white px-3 py-2 text-stone-500">
                  Mencari panduan...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#e5e3dc] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={400}
              placeholder="Tulis pertanyaan (mis. SIM C hilang)..."
              aria-label="Tulis pertanyaan untuk asisten Urusin"
              className="min-w-0 flex-1 rounded-md border border-[#d6d3c9] bg-[#faf9f5] px-3 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#b42318] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="shrink-0 cursor-pointer rounded-md bg-[#b42318] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#912018] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Kirim
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
