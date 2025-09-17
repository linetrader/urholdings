// src/app/(site)/layout.tsx
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientChatMount from "@/components/ClientChatMount";
import CalcButton from "@/components/CalcButton";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <CalcButton />
      <ClientChatMount />
      <Footer />
    </>
  );
}
