import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

export const metadata: Metadata = {
  title: "Depo Takip Admin",
  description: "Depo takip yönetim paneli",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="bg-slate-100 text-slate-950 antialiased">
        <Sidebar />

        <main className="min-h-screen lg:pl-[280px]">
          <div className="px-4 py-20 lg:px-8 lg:py-6">
            <Topbar />
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}