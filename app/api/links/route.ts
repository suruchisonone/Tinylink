// import { prisma } from "@/lib/prisma";

// export async function GET() {
//   const links = await prisma.link.findMany({
//     orderBy: { createdAt: "desc" },
//   });

//   return new Response(JSON.stringify(links), {
//     status: 200,
//     headers: { "Content-Type": "application/json" },
//   });
// }

// export async function POST(req: Request) {
//   const { url, code } = await req.json();

//   // Validate URL
//   try {
//     new URL(url);
//   } catch {
//     return new Response("Invalid URL", { status: 400 });
//   }

//   // Validate code format
//   if (!/^[A-Za-z0-9]{6,8}$/.test(code)) {
//     return new Response("Invalid code format", { status: 400 });
//   }

//   // Check if code already exists
//   const exists = await prisma.link.findUnique({
//     where: { code },
//   });

//   if (exists) {
//     return new Response("Code exists", { status: 409 });
//   }

//   // Create the new link
//   const link = await prisma.link.create({
//     data: { code, url },
//   });

//   return new Response(JSON.stringify(link), {
//     status: 201,
//     headers: { "Content-Type": "application/json" },
//   });
// }


import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Generate short code (8 chars)
function generateCode() {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// GET — fetch all links
export async function GET() {
  try {
    const links = await prisma.link.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ ok: true, links });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}

// POST — create new short link
export async function POST(req: Request) {
  try {
    const { url } = await req.json();
    if (!url) {
      return NextResponse.json({ ok: false, error: "URL is required" }, { status: 400 });
    }

    const code = generateCode();

    const newLink = await prisma.link.create({
      data: { code, url },
    });

    return NextResponse.json({
      ok: true,
      shortUrl: `${process.env.BASE_URL}/${code}`,
      link: newLink,
    });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}

