"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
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
  "Biaya balik nama motor bekas berapa?",
  "Syarat surat pindah SKPWNI di Depok",
  "Cara daftar sertifikat halal gratis UMK",
  "Dompet hilang harus urus apa dulu?",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Halo! Saya Udin AI. Tanyakan syarat berkas, tarif resmi PNBP, urutan situasi hidup, atau aturan khusus di daerah Anda — semua langsung merujuk data terverifikasi Urusin.",
};

export function ChatAssistant() {
  const region = useRegion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(1);
  const regionRef = useRef(region);
  const loadingRef = useRef(loading);

  useEffect(() => {
    regionRef.current = region;
  }, [region]);

  useEffect(() => {
    loadingRef.current = loading;
  }, [loading]);

  const nextId = (prefix: string) => {
    const id = `${prefix}-${nextIdRef.current}`;
    nextIdRef.current += 1;
    return id;
  };

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (listRef.current) {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }
    });
  }, []);

  const ask = useCallback(
    async (rawText: string) => {
      const question = rawText.trim();
      if (!question || loadingRef.current) return;

      const userMsg: ChatMessage = {
        id: nextId("u"),
        role: "user",
        text: question,
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setLoading(true);
      loadingRef.current = true;
      scrollToBottom();

      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: question,
            regionCode: regionRef.current,
          }),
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
                  "Maaf, Udin AI gagal memproses pertanyaan. Silakan coba lagi.",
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
        loadingRef.current = false;
      }
    },
    [scrollToBottom]
  );

  useEffect(() => {
    const onOpenUdin = (event: Event) => {
      const custom = event as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      const prompt = custom.detail?.prompt?.trim();
      if (prompt) {
        void ask(prompt);
      } else {
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    };
    window.addEventListener("urusin:open-udin", onOpenUdin);
    return () => window.removeEventListener("urusin:open-udin", onOpenUdin);
  }, [ask]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void ask(input);
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {!open ? (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            requestAnimationFrame(() => inputRef.current?.focus());
          }}
          aria-label="Buka Tanya Udin (Udin AI)"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d6d3c9] bg-white px-4 py-2.5 text-sm font-medium text-stone-900 shadow-sm transition-colors hover:border-[#b42318] hover:text-[#b42318]"
        >
          <ChatIcon className="h-4 w-4 text-[#b42318]" />
          <span>Tanya Udin</span>
          <span className="rounded bg-[#fef3f2] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#b42318]">
            AI
          </span>
        </button>
      ) : (
        <section
          aria-label="Tanya Udin — Udin AI Asisten Birokrasi"
          className="flex h-[min(540px,calc(100vh-5rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#d6d3c9] bg-[#faf9f5] shadow-lg"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#e5e3dc] bg-white px-4 py-3">
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm font-semibold text-stone-900">
                  Tanya Udin
                </h2>
                <span className="rounded bg-[#fef3f2] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#b42318]">
                  Udin AI
                </span>
              </div>
              <p className="text-[11px] text-stone-500">
                Asisten Birokrasi Indonesia · Syarat, PNBP &amp; Wilayah
              </p>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  className="cursor-pointer rounded px-2 py-1 text-[11px] text-stone-500 transition-colors hover:bg-[#f3f1ea] hover:text-stone-900"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup Tanya Udin"
                className="cursor-pointer rounded-md p-1 text-stone-500 transition-colors hover:bg-[#f3f1ea] hover:text-stone-900"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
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
                  Coba tanyakan ke Udin AI:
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
                  Udin sedang mengecek panduan...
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
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={400}
              placeholder="Tanya Udin (mis. balik nama motor, SPT, KIA)..."
              aria-label="Tulis pertanyaan untuk Udin AI"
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
