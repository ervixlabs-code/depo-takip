import Link from "next/link";
import {
  AlertTriangle,
  ArrowDownToLine,
  Bell,
  Boxes,
  Eye,
  Filter,
  Package,
  Search,
  ShieldAlert,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type CriticalStock = {
  id: string;
  productId: string;
  product: string;
  sku: string;
  barcode?: string | null;
  category?: string | null;
  warehouseId: string;
  warehouse: string;
  stock: number;
  minStock: number;
  unit: string;
  shortage: number;
  priority: "Kritik" | "Yüksek" | "Orta";
  updatedAt: string;
};

type PageProps = {
  searchParams?: Promise<{
    q?: string;
    warehouse?: string;
    priority?: string;
  }>;
};

async function getCriticalStocks(): Promise<CriticalStock[]> {
  const res = await fetch(`${API_URL}/warehouse-stocks/critical`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Kritik stoklar alınamadı.");
  }

  return res.json();
}

function getPriorityClass(priority: string) {
  if (priority === "Kritik") return "bg-red-50 text-red-700 ring-red-200";
  if (priority === "Yüksek")
    return "bg-orange-50 text-orange-700 ring-orange-200";
  return "bg-yellow-50 text-yellow-700 ring-yellow-200";
}

function getProgressColor(stock: number, minStock: number) {
  const percent = minStock > 0 ? (stock / minStock) * 100 : 100;
  if (percent <= 30) return "bg-red-500";
  if (percent <= 60) return "bg-orange-500";
  return "bg-yellow-500";
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export default async function CriticalStocksPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const q = params?.q?.toLowerCase().trim() ?? "";
  const warehouse = params?.warehouse ?? "all";
  const priority = params?.priority ?? "all";

  const criticalStocks = await getCriticalStocks();

  const warehouses = Array.from(
    new Set(criticalStocks.map((item) => item.warehouse))
  );

  const filteredStocks = criticalStocks.filter((item) => {
    const matchesSearch =
      !q ||
      item.product.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.barcode?.toLowerCase().includes(q);

    const matchesWarehouse =
      warehouse === "all" || item.warehouse === warehouse;

    const matchesPriority =
      priority === "all" || item.priority === priority;

    return matchesSearch && matchesWarehouse && matchesPriority;
  });

  const criticalCount = criticalStocks.filter(
    (item) => item.priority === "Kritik"
  ).length;

  const highCount = criticalStocks.filter(
    (item) => item.priority === "Yüksek"
  ).length;

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-red-100 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-red-600">Stok Uyarıları</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Kritik Stoklar
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Minimum stok seviyesinin altına düşen ürünleri takip edin.
          </p>
        </div>

        <Link
          href="/stock-in"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
        >
          <ArrowDownToLine size={18} />
          Stok Girişi Yap
        </Link>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <SummaryCard
          icon={ShieldAlert}
          title="Kritik Ürün"
          value={String(criticalStocks.length)}
          description="Minimum limit altında"
          color="bg-red-50 text-red-600"
        />
        <SummaryCard
          icon={AlertTriangle}
          title="Yüksek Öncelik"
          value={String(highCount)}
          description="Acil aksiyon gerekli"
          color="bg-orange-50 text-orange-600"
        />
        <SummaryCard
          icon={Bell}
          title="Kritik Seviye"
          value={String(criticalCount)}
          description="En riskli stoklar"
          color="bg-blue-50 text-blue-600"
        />
      </section>

      <form
        action="/critical-stocks"
        className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-300 bg-white px-4">
            <Search size={18} className="text-slate-400" />
            <input
              name="q"
              defaultValue={params?.q ?? ""}
              placeholder="Ürün, SKU veya barkod ara..."
              className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>

          <select
            name="warehouse"
            defaultValue={warehouse}
            className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 outline-none"
          >
            <option value="all">Tüm Depolar</option>
            {warehouses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            name="priority"
            defaultValue={priority}
            className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 outline-none"
          >
            <option value="all">Tüm Öncelikler</option>
            <option value="Kritik">Kritik</option>
            <option value="Yüksek">Yüksek</option>
            <option value="Orta">Orta</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">
            <Filter size={18} />
            Filtrele
          </button>
        </div>
      </form>

      <section className="hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Ürün</th>
                <th className="px-5 py-4">Depo</th>
                <th className="px-5 py-4">Kategori</th>
                <th className="px-5 py-4">Mevcut Stok</th>
                <th className="px-5 py-4">Minimum Limit</th>
                <th className="px-5 py-4">Eksik</th>
                <th className="px-5 py-4">Öncelik</th>
                <th className="px-5 py-4">Güncelleme</th>
                <th className="px-5 py-4 text-right">İşlem</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {filteredStocks.map((item) => {
                const percent = Math.min((item.stock / item.minStock) * 100, 100);

                return (
                  <tr key={item.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <Link
                        href={`/products/${item.productId}`}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                          <Package size={20} />
                        </div>

                        <div>
                          <p className="font-bold text-slate-950">
                            {item.product}
                          </p>
                          <p className="text-xs text-slate-400">
                            {item.sku} • {item.barcode ?? "-"}
                          </p>
                        </div>
                      </Link>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.warehouse}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.category ?? "-"}
                    </td>

                    <td className="px-5 py-4">
                      <div className="w-[120px]">
                        <p className="mb-2 font-bold text-red-600">
                          {item.stock} {item.unit}
                        </p>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full ${getProgressColor(
                              item.stock,
                              item.minStock
                            )}`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-700">
                      {item.minStock} {item.unit}
                    </td>

                    <td className="px-5 py-4 font-black text-red-600">
                      {item.shortage} {item.unit}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getPriorityClass(
                          item.priority
                        )}`}
                      >
                        {item.priority}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {formatDate(item.updatedAt)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/products/${item.productId}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                        >
                          <Eye size={17} />
                        </Link>

                        <Link
                          href={`/stock-in?productId=${item.productId}&warehouseId=${item.warehouseId}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-100 text-emerald-600 hover:bg-emerald-50"
                        >
                          <ArrowDownToLine size={17} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredStocks.length === 0 && (
            <div className="p-8 text-center text-sm font-medium text-slate-500">
              Kritik stok kaydı bulunamadı.
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {filteredStocks.map((item) => {
          const percent = Math.min((item.stock / item.minStock) * 100, 100);

          return (
            <div
              key={item.id}
              className="rounded-3xl border border-red-100 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Package size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-950">{item.product}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.sku} • {item.barcode ?? "-"}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getPriorityClass(
                    item.priority
                  )}`}
                >
                  {item.priority}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <MiniInfo icon={Warehouse} label="Depo" value={item.warehouse} />
                <MiniInfo
                  icon={Boxes}
                  label="Eksik"
                  value={`${item.shortage} ${item.unit}`}
                />
              </div>

              <div className="mt-4 rounded-2xl bg-red-50 p-4">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-slate-700">
                    Stok / Limit
                  </span>
                  <span className="font-black text-red-600">
                    {item.stock} / {item.minStock}
                  </span>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-red-100">
                  <div
                    className={`h-full rounded-full ${getProgressColor(
                      item.stock,
                      item.minStock
                    )}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Link
                  href={`/products/${item.productId}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Eye size={16} />
                  Detay
                </Link>

                <Link
                  href={`/stock-in?productId=${item.productId}&warehouseId=${item.warehouseId}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-3 py-2 text-sm font-semibold text-white"
                >
                  <ArrowDownToLine size={16} />
                  Stok Girişi
                </Link>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  title,
  value,
  description,
  color,
}: {
  icon: React.ElementType;
  title: string;
  value: string;
  description: string;
  color: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}>
        <Icon size={21} />
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-1 text-2xl font-bold text-slate-950">{value}</h3>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function MiniInfo({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Icon size={14} />
        {label}
      </div>
      <p className="mt-1 truncate text-sm font-bold text-slate-900">{value}</p>
    </div>
  );
}