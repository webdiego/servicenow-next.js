import React from "react";
import { Knowledge } from "@/app/types/knowledge";
const auth = Buffer.from(
  `${process.env.SN_USER}:${process.env.SN_PASS}`
).toString("base64");

async function getKnowledgeById(id: string): Promise<Knowledge> {
  const res = await fetch(
    `${process.env.SN_URL}/api/now/table/kb_knowledge/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Errore nel recupero degli incidenti");
  }

  const data = await res.json();
  return data.result;
}

import parse from "html-react-parser";

export default async function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let knowledge: Knowledge;
  try {
    knowledge = await getKnowledgeById(id);
  } catch (error) {
    return (
      <div className="text-red-600 font-bold">
        Errore nel caricamento dei dati: {(error as Error).message}
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div>{parse(knowledge.text)}</div>
    </div>
  );
}
