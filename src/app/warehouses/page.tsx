import Link from "next/link";
import {
  Building2,
  Download,
  Eye,
  Filter,
  MapPin,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type WarehouseStock = {
  id: string;
  quantity: number;
  productId: string;
};

type WarehouseType = {
  id: string;
  name: string;
  code: string;
  city?: string | null;
  district?: string | null;
  address?: string | null;
  manager?: string | null;
  capacity?: number | null;
  status: "ACTIVE" | "PASSIVE";
  updatedAt: string;
  stocks?: WarehouseStock[];
};

type PageProps = {
  searchParams?: Promise<{
    q?: string;
    status?: string;
  }>;
};

async function getWarehouses(): Promise<WarehouseType[]> {
  const res = await fetch(`${API_URL}/warehouses`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Depolar alınamadı.");
  }

  return res.json();
}

function getFillColor(rate: number) {
  if (rate >= 70) return "bg-emerald-500";
  if (rate >= 40) return "bg-orange-500";
  return "bg-red-500";
}

function calculateTotalProducts(stocks?: WarehouseStock[]) {
  return stocks?.length ?? 0;
}

function calculateTotalStock(stocks?: WarehouseStock[]) {
  return (
    stocks?.reduce((sum, stock) => sum + stock.quantity, 0) ?? 0
  );
}

function calculateFillRate(
  totalStock: number,
  capacity?: number | null
) {
  if (!capacity || capacity <= 0) return 0;

  return Math.min(
    Math.round((totalStock / capacity) * 100),
    100
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export default async function WarehousesPage({
  searchParams,
}: PageProps) {
  const params = await searchParams;

  const q = params?.q?.toLowerCase().trim() ?? "";
  const status = params?.status ?? "all";

  const warehouses = await getWarehouses();

  const filteredWarehouses = warehouses.filter((warehouse) => {
    const matchesSearch =
      !q ||
      warehouse.name.toLowerCase().includes(q) ||
      warehouse.code.toLowerCase().includes(q);

    const warehouseStatus =
      warehouse.status === "ACTIVE" ? "Aktif" : "Pasif";

    const matchesStatus =
      status === "all" || warehouseStatus === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">
            Depo Yönetimi
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Depolar
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Depoları, doluluk oranlarını ve stok kapasitelerini yönetin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <Download size={18} />
            Dışa Aktar
          </button>

          <Link
            href="/warehouses/create"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <Plus size={18} />
            Depo Ekle
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <form
          action="/warehouses"
          className="grid gap-3 lg:grid-cols-[1fr_220px_auto]"
        >
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-300 bg-white px-4">
            <Search size={18} className="text-slate-400" />

            <input
              name="q"
              defaultValue={params?.q ?? ""}
              placeholder="Depo adı veya kodu ara..."
              className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>

          <select
            name="status"
            defaultValue={status}
            className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 outline-none"
          >
            <option value="all">Tüm Durumlar</option>
            <option value="Aktif">Aktif</option>
            <option value="Pasif">Pasif</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">
            <Filter size={18} />
            Filtrele
          </button>
        </form>
      </section>

      <section className="hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Depo</th>
                <th className="px-5 py-4">Kod</th>
                <th className="px-5 py-4">Konum</th>
                <th className="px-5 py-4">Sorumlu</th>
                <th className="px-5 py-4">Ürün</th>
                <th className="px-5 py-4">Stok</th>
                <th className="px-5 py-4">Doluluk</th>
                <th className="px-5 py-4">Durum</th>
                <th className="px-5 py-4 text-right">
                  İşlem
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {filteredWarehouses.map((warehouse) => {
                const totalProducts = calculateTotalProducts(
                  warehouse.stocks
                );

                const totalStock = calculateTotalStock(
                  warehouse.stocks
                );

                const fillRate = calculateFillRate(
                  totalStock,
                  warehouse.capacity
                );

                return (
                  <tr
                    key={warehouse.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <Link
                        href={`/warehouses/${warehouse.id}`}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Warehouse size={20} />
                        </div>

                        <div>
                          <p className="font-bold text-slate-950">
                            {warehouse.name}
                          </p>

                          <p className="text-xs text-slate-400">
                            {formatDate(warehouse.updatedAt)}
                          </p>
                        </div>
                      </Link>
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {warehouse.code}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin size={16} />
                        {warehouse.city ?? "-"}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {warehouse.manager ?? "-"}
                    </td>

                    <td className="px-5 py-4 font-bold text-slate-900">
                      {totalProducts}
                    </td>

                    <td className="px-5 py-4 font-bold text-slate-900">
                      {totalStock.toLocaleString()}
                    </td>

                    <td className="px-5 py-4">
                      <div className="w-[130px]">
                        <div className="mb-2 flex justify-between text-xs font-semibold text-slate-500">
                          <span>Doluluk</span>
                          <span>{fillRate}%</span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full ${getFillColor(
                              fillRate
                            )}`}
                            style={{
                              width: `${fillRate}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                          warehouse.status === "ACTIVE"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {warehouse.status === "ACTIVE"
                          ? "Aktif"
                          : "Pasif"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/warehouses/${warehouse.id}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                        >
                          <Eye size={17} />
                        </Link>

                        <Link
                          href={`/warehouses/${warehouse.id}/edit`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                        >
                          <Pencil size={17} />
                        </Link>

                        <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 text-red-500 hover:bg-red-50">
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredWarehouses.length === 0 && (
            <div className="p-8 text-center text-sm font-medium text-slate-500">
              Depo bulunamadı.
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {filteredWarehouses.map((warehouse) => {
          const totalProducts = calculateTotalProducts(
            warehouse.stocks
          );

          const totalStock = calculateTotalStock(
            warehouse.stocks
          );

          return (
            <div
              key={warehouse.id}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <Link
                href={`/warehouses/${warehouse.id}`}
                className="flex items-start gap-3"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Building2 size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-950">
                    {warehouse.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    {warehouse.code}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={15} />
                    {warehouse.city ?? "-"}
                  </div>
                </div>

                <MoreHorizontal
                  size={18}
                  className="text-slate-400"
                />
              </Link>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">
                    Toplam Ürün
                  </p>
                  <p className="mt-1 font-bold text-slate-900">
                    {totalProducts}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">
                    Toplam Stok
                  </p>
                  <p className="mt-1 font-bold text-slate-900">
                    {totalStock}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Link
                  href={`/warehouses/${warehouse.id}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Eye size={16} />
                  Detay
                </Link>

                <Link
                  href={`/warehouses/${warehouse.id}/edit`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Pencil size={16} />
                  Düzenle
                </Link>
              </div>
            </div>
          );
        })}

        {filteredWarehouses.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm font-medium text-slate-500">
            Depo bulunamadı.
          </div>
        )}
      </section>
    </div>
  );
}