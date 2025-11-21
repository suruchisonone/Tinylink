import { prisma } from "@/lib/prisma";

export default async function StatsPage({
  params,
}: {
  params: { code: string };
}) {
  const link = await prisma.link.findUnique({
    where: { code: params.code },
  });

  if (!link) {
    return <div className="p-8 text-center text-lg">Not found.</div>;
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        Stats for <span className="text-blue-600">{params.code}</span>
      </h1>

      <div className="bg-white p-4 rounded-xl shadow space-y-2">
        <p>
          <b>URL:</b> {link.url}
        </p>

        <p>
          <b>Total Clicks:</b> {link.totalClicks}
        </p>

        <p>
          <b>Last Clicked:</b>{" "}
          {link.lastClicked
            ? new Date(link.lastClicked).toLocaleString()
            : "-"}
        </p>
      </div>

      <a href="/" className="text-blue-600 underline mt-4 block">
        ⟵ Back
      </a>
    </div>
  );
}
