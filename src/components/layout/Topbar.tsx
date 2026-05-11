"use client";

import { Bell, Search, UserRound } from "lucide-react";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 mb-6 rounded-2xl border border-slate-200 bg-white/90 px-5 py-4 shadow-sm backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
            Yönetim Paneli
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-950">
            Depo Takip Sistemi
          </h2>
        </div>

        <div className="hidden h-11 w-full max-w-md items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 md:flex">
          <Search size={18} className="text-slate-400" />
          <input
            placeholder="Ürün, depo, stok hareketi ara..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-3">
          <button className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
            <Bell size={19} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </button>

          <div className="hidden items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 md:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <UserRound size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Admin</p>
              <p className="text-xs text-slate-400">Depo Yöneticisi</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
