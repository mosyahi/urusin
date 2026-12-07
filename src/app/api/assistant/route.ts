import { NextResponse } from "next/server";
import { answerBureaucracyQuestion } from "@/lib/assistant";
import {
  getAllLifeEvents,
  getAllRegionalOverrides,
  getAllRegions,
  getAllServices,
} from "@/lib/repository";

interface AssistantRequest {
  message?: string;
  regionCode?: string;
}

export async function POST(request: Request) {
  let body: AssistantRequest;
  try {
    body = (await request.json()) as AssistantRequest;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const message = body.message?.trim() ?? "";
  const regionCode = body.regionCode?.trim() || "nasional";

  if (!message || message.length > 400) {
    return NextResponse.json(
      { ok: false, error: "Pertanyaan minimal 1 dan maksimal 400 karakter." },
      { status: 400 }
    );
  }

  const [services, regions, overrides, lifeEvents] = await Promise.all([
    getAllServices(),
    getAllRegions(),
    getAllRegionalOverrides(),
    getAllLifeEvents(),
  ]);

  const reply = answerBureaucracyQuestion(message, regionCode, {
    services,
    regions,
    overrides,
    lifeEvents,
  });

  return NextResponse.json({
    ok: true,
    reply,
  });
}
