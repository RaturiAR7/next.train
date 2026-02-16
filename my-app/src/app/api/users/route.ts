import { NextResponse } from "next/server";

const data: string[] = [];

export async function GET(request: Request) {
  return NextResponse.json(data);
}
export async function POST(request: Request) {
  const body = await request.json();
  console.log(body);
  data.push(body);
  return NextResponse.json(body);
}
