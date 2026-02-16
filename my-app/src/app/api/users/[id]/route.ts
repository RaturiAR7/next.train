import { NextResponse } from "next/server";

const data = [];
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }, // notice Promise
) {
  // unwrap the promise
  const { id: userId } = await params;
  console.log(userId);

  return NextResponse.json(`Hello person with User Id: ${userId}`);
}

export async function POST(request: Request) {
  const body = request.body;
  data.push(body);
  return NextResponse.json(body);
}
