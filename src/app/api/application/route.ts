import { NextResponse } from "next/server";
import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, Gender } = body;

    const app = await prisma.application.create({
      data: {
        fullName,
        Gender,
      },
    });

    return NextResponse.json(app);
  } catch (error: any) {
    console.error("POST /application error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
