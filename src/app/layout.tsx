import "./globals.css";
import { cookies } from "next/headers";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // <- Promise 반환 타입 대응
  const cookieStore = await cookies();
  const langCookie = cookieStore.get("lang");
  const locale = langCookie?.value === "en" ? "en" : "ko";

  const messages =
    locale === "en"
      ? (await import("@/messages/en.json")).default
      : (await import("@/messages/ko.json")).default;

  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col bg-white text-gray-900">
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
