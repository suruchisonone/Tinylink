import "./globals.css";

export const metadata = {
  title: "TinyLink",
  description: "URL shortener",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="p-4 bg-white shadow mb-6">
          <div className="max-w-4xl mx-auto flex justify-between">
            <a href="/" className="font-bold text-xl">
              TinyLink
            </a>
            <a href="/api/healthz" className="text-gray-600 hover:text-black">
              Health
            </a>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}
