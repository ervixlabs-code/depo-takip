import Link from "next/link";
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  Boxes,
  Eye,
  Filter,
  MoreHorizontal,
  Package,
  Search,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type StockItem = {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  barcode?: string | null;
  category?: string | null;
  warehouseId: string;
  warehouse: string;
  stock: number;
  minStock: number;
  unit: string;
  lastMovement: "IN" | "OUT" | null;
  updatedAt: string;
};

type PageProps = {
  searchParams?: Promise<{
    q?: string;
    warehouse?: string;
    status?: string;
  }>;
};

async function getStocks(): Promise<StockItem[]> {
  const res = await fetch(`${API_URL}/warehouse-stocks`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Stoklar alınamadı.");
  }

  return res.json();
}

function getStockStatus(stock: number, minStock: number) {
  if (stock <= minStock) return "Kritik";
  if (stock <= minStock * 2) return "Azalıyor";
  return "Yeterli";
}

function getStatusClass(status: string) {
  if (status === "Yeterli") return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  if (status === "Azalıyor") return "bg-orange-50 text-orange-700 ring-orange-200";
  return "bg-red-50 text-red-700 ring-red-200";
}

function getMovementLabel(type: StockItem["lastMovement"]) {
  if (type === "IN") return "Stok Giriş";
  if (type === "OUT") return "Stok Çıkış";
  return "Hareket Yok";
}

function getMovementIcon(type: StockItem["lastMovement"]) {
  if (type === "IN") return ArrowDownToLine;
  if (type === "OUT") return ArrowUpFromLine;
  return Warehouse;
}

function getMovementClass(type: StockItem["lastMovement"]) {
  if (type === "IN") return "bg-emerald-50 text-emerald-600";
  if (type === "OUT") return "bg-red-50 text-red-600";
  return "bg-blue-50 text-blue-600";
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export default async function StocksPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const q = params?.q?.toLowerCase().trim() ?? "";
  const warehouse = params?.warehouse ?? "all";
  const status = params?.status ?? "all";

  const stocks = await getStocks();

  const warehouses = Array.from(new Set(stocks.map((item) => item.warehouse)));

  const filteredStocks = stocks.filter((item) => {
    const stockStatus = getStockStatus(item.stock, item.minStock);

    const matchesSearch =
      !q ||
      item.productName.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.barcode?.toLowerCase().includes(q);

    const matchesWarehouse = warehouse === "all" || item.warehouse === warehouse;
    const matchesStatus = status === "all" || stockStatus === status;

    return matchesSearch && matchesWarehouse && matchesStatus;
  });

  const totalStock = stocks.reduce((sum, item) => sum + item.stock, 0);
  const criticalCount = stocks.filter(
    (item) => getStockStatus(item.stock, item.minStock) === "Kritik"
  ).length;
  const activeWarehouseCount = warehouses.length;

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Stok Yönetimi</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">Stoklar</h1>
          <p className="mt-1 text-sm text-slate-500">
            Ürünlerin depo bazlı stok seviyelerini, minimum limitlerini ve son
            hareketlerini takip edin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/stock-out"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-4 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <ArrowUpFromLine size={18} />
            Stok Çıkış
          </Link>

          <Link
            href="/stock-in"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <ArrowDownToLine size={18} />
            Stok Giriş
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <SummaryCard
          icon={Boxes}
          title="Toplam Stok"
          value={`${totalStock.toLocaleString("tr-TR")}`}
          description="Depolardaki toplam stok"
          color="bg-blue-50 text-blue-600"
        />

        <SummaryCard
          icon={AlertTriangle}
          title="Kritik Ürün"
          value={String(criticalCount)}
          description="Minimum limit altında"
          color="bg-orange-50 text-orange-600"
        />

        <SummaryCard
          icon={Warehouse}
          title="Aktif Depo"
          value={String(activeWarehouseCount)}
          description="Stok bulunan depo"
          color="bg-emerald-50 text-emerald-600"
        />
      </section>

      <form
        action="/stocks"
        className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-300 bg-white px-4">
            <Search size={18} className="text-slate-400" />
            <input
              name="q"
              defaultValue={params?.q ?? ""}
              placeholder="Ürün adı, SKU veya barkod ara..."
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
            name="status"
            defaultValue={status}
            className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 outline-none"
          >
            <option value="all">Tüm Durumlar</option>
            <option value="Yeterli">Yeterli</option>
            <option value="Azalıyor">Azalıyor</option>
            <option value="Kritik">Kritik</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800">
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
                <th className="px-5 py-4">Durum</th>
                <th className="px-5 py-4">Son Hareket</th>
                <th className="px-5 py-4">Güncelleme</th>
                <th className="px-5 py-4 text-right">İşlem</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {filteredStocks.map((item) => {
                const stockStatus = getStockStatus(item.stock, item.minStock);
                const MovementIcon = getMovementIcon(item.lastMovement);

                return (
                  <tr key={item.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <Link
                        href={`/products/${item.productId}`}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Package size={20} />
                        </div>

                        <div>
                          <p className="font-bold text-slate-950">
                            {item.productName}
                          </p>
                          <p className="text-xs text-slate-400">
                            {item.sku} • {item.barcode ?? "-"}
                          </p>
                        </div>
                      </Link>
                    </td>

                    <td className="px-5 py-4 text-slate-600">{item.warehouse}</td>
                    <td className="px-5 py-4 text-slate-600">{item.category ?? "-"}</td>

                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-950">
                        {item.stock} {item.unit}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.minStock} {item.unit}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                          stockStatus
                        )}`}
                      >
                        {stockStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${getMovementClass(
                          item.lastMovement
                        )}`}
                      >
                        <MovementIcon size={14} />
                        {getMovementLabel(item.lastMovement)}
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
                          title="Ürün Detayı"
                        >
                          <Eye size={17} />
                        </Link>

                        <Link
                          href={`/stock-in?productId=${item.productId}&warehouseId=${item.warehouseId}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-100 text-emerald-600 hover:bg-emerald-50"
                          title="Stok Giriş"
                        >
                          <ArrowDownToLine size={17} />
                        </Link>

                        <Link
                          href={`/stock-out?productId=${item.productId}&warehouseId=${item.warehouseId}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 text-red-600 hover:bg-red-50"
                          title="Stok Çıkış"
                        >
                          <ArrowUpFromLine size={17} />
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
              Stok kaydı bulunamadı.
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {filteredStocks.map((item) => {
          const stockStatus = getStockStatus(item.stock, item.minStock);
          const MovementIcon = getMovementIcon(item.lastMovement);

          return (
            <div
              key={item.id}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <Link
                  href={`/products/${item.productId}`}
                  className="flex min-w-0 gap-3"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Package size={20} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-slate-950">
                      {item.productName}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.sku} • {item.barcode ?? "-"}
                    </p>
                  </div>
                </Link>

                <button className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500">
                  <MoreHorizontal size={18} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <MiniBox label="Depo" value={item.warehouse} />
                <MiniBox label="Kategori" value={item.category ?? "-"} />
                <MiniBox label="Mevcut Stok" value={`${item.stock} ${item.unit}`} />

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Durum</p>
                  <span
                    className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getStatusClass(
                      stockStatus
                    )}`}
                  >
                    {stockStatus}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                <div>
                  <p className="text-xs text-slate-400">Son Hareket</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {getMovementLabel(item.lastMovement)}
                  </p>
                </div>

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${getMovementClass(
                    item.lastMovement
                  )}`}
                >
                  <MovementIcon size={18} />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <Link
                  href={`/products/${item.productId}`}
                  className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-2 py-2 text-xs font-semibold text-slate-700"
                >
                  <Eye size={15} />
                  Detay
                </Link>

                <Link
                  href={`/stock-in?productId=${item.productId}&warehouseId=${item.warehouseId}`}
                  className="flex items-center justify-center gap-1 rounded-xl border border-emerald-100 px-2 py-2 text-xs font-semibold text-emerald-700"
                >
                  <ArrowDownToLine size={15} />
                  Giriş
                </Link>

                <Link
                  href={`/stock-out?productId=${item.productId}&warehouseId=${item.warehouseId}`}
                  className="flex items-center justify-center gap-1 rounded-xl border border-red-100 px-2 py-2 text-xs font-semibold text-red-700"
                >
                  <ArrowUpFromLine size={15} />
                  Çıkış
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

function MiniBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 truncate font-semibold text-slate-800">{value}</p>
    </div>
  );
}