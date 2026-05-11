"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Warehouse,
  Boxes,
  ArrowDownToLine,
  ArrowUpFromLine,
  Repeat,
  Activity,
  AlertTriangle,
  ScanBarcode,
  BarChart3,
  Bell,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const menuItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Ürünler", href: "/products", icon: Package },
  { title: "Depolar", href: "/warehouses", icon: Warehouse },
  { title: "Stoklar", href: "/stocks", icon: Boxes },
  { title: "Stok Giriş", href: "/stock-in", icon: ArrowDownToLine },
  { title: "Stok Çıkış", href: "/stock-out", icon: ArrowUpFromLine },
  { title: "Transferler", href: "/transfers", icon: Repeat },
  { title: "Hareketler", href: "/movements", icon: Activity },
  { title: "Kritik Stok", href: "/critical-stocks", icon: AlertTriangle },
  { title: "Barkod", href: "/barcodes", icon: ScanBarcode },
  { title: "Raporlar", href: "/reports", icon: BarChart3 },
  { title: "Bildirimler", href: "/notifications", icon: Bell },
  { title: "Ayarlar", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white shadow-lg lg:hidden"
      >
        <Menu size={22} />
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-[280px] bg-slate-950 text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
            <div>
              <h1 className="text-lg font-bold tracking-tight">Depo Takip</h1>
              <p className="text-xs text-slate-400">Admin Panel</p>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 lg:hidden"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
            {menuItems.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(item.href + "/");

              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                    active
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-4">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-sm font-semibold">Depo Yönetimi</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Stok, depo, transfer ve rapor süreçlerini buradan yönetin.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}