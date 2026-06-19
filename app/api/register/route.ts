import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8)
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Check your details and try again." }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  let existingUser;

  try {
    existingUser = await prisma.user.findUnique({ where: { email } });
  } catch {
    return NextResponse.json({ ok: true, previewMode: true });
  }

  if (existingUser) {
    return NextResponse.json(
      { error: "An account with this email already exists." },
      { status: 409 }
    );
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);

  await prisma.user.create({
    data: {
      name: parsed.data.name,
      email,
      passwordHash,
      studentProfile: {
        create: {
          yearGroup: 9,
          targetQualification: "GCSE"
        }
      }
    }
  });

  return NextResponse.json({ ok: true });
}
