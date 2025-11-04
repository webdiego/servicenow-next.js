import { NextRequest, NextResponse } from "next/server";
const auth = Buffer.from(
  `${process.env.SN_USER}:${process.env.SN_PASS}`
).toString("base64");

export async function POST(req: NextRequest) {
  const incident = await req.json();

  const res = await fetch(`${process.env.SN_URL}/api/now/table/incident`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(incident),
  });
  console.log(res);

  if (!res.ok) {
    const errText = await res.text();
    return NextResponse.json({ error: errText }, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data.result);
}
