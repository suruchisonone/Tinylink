import { prisma } from "@/lib/prisma";

export async function GET(req: Request, { params }: { params: { code: string } }) {
  const link = await prisma.link.findUnique({
    where: { code: params.code },
  });

  if (!link) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(JSON.stringify(link), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function DELETE(req: Request, { params }: { params: { code: string } }) {
  try {
    await prisma.link.delete({
      where: { code: params.code },
    });

    return new Response(null, { status: 204 }); // No content
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
