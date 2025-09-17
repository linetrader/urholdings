// src/app/(legal)/layout.tsx
export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <style>{`
        header, footer { display: none !important; }
        main { padding-top: 0 !important; }
      `}</style>
      {children}
    </>
  );
}
