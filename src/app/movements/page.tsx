import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRightLeft,
  ArrowUpFromLine,
  CalendarDays,
  CheckCircle2,
  Eye,
  FileText,
  Filter,
  MoreHorizontal,
  Package,
  Search,
  UserRound,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type Movement = {
  id: string;
  type: "IN" | "OUT";
  productId: string;
  warehouseId: string;
  quantity: number;
  previousQuantity: number;
  nextQuantity: number;
  documentNo?: string | null;
  responsible?: string | null;
  location?: string | null;
  note?: string | null;
  createdAt: string;
  product: {
    id: string;
    name: string;
    sku: string;
    unit: string;
  };
  warehouse: {
    id: string;
    name: string;
    code: string;
  };
};

type WarehouseType = {
  id: string;
  name: string;
};

type PageProps = {
  searchParams?: Promise<{
    q?: string;
    type?: string;
    warehouseId?: string;
    date?: string;
  }>;
};

async function getMovements(): Promise<Movement[]> {
  const res = await fetch(`${API_URL}/stock-movements`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Stok hareketleri alınamadı.");
  }

  return res.json();
}

async function getWarehouses(): Promise<WarehouseType[]> {
  const res = await fetch(`${API_URL}/warehouses`, {
    cache: "no-store",
  });

  if (!res.ok) return [];

  return res.json();
}

function getTypeLabel(type: Movement["type"]) {
  return type === "IN" ? "Stok Giriş" : "Stok Çıkış";
}

function getTypeIcon(type: Movement["type"]) {
  return type === "IN" ? ArrowDownToLine : ArrowUpFromLine;
}

function getTypeClass(type: Movement["type"]) {
  return type === "IN"
    ? "bg-emerald-50 text-emerald-600"
    : "bg-red-50 text-red-600";
}

function getQuantityClass(type: Movement["type"]) {
  return type === "IN" ? "text-emerald-600" : "text-red-600";
}

function getQuantityText(movement: Movement) {
  const prefix = movement.type === "IN" ? "+" : "-";
  return `${prefix}${movement.quantity} ${movement.product.unit}`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function isSameDay(date: string, selectedDate: string) {
  return new Date(date).toISOString().slice(0, 10) === selectedDate;
}

export default async function MovementsPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const q = params?.q?.toLowerCase().trim() ?? "";
  const type = params?.type ?? "all";
  const warehouseId = params?.warehouseId ?? "all";
  const date = params?.date ?? "";

  const [movements, warehouses] = await Promise.all([
    getMovements(),
    getWarehouses(),
  ]);

  const today = new Date().toISOString().slice(0, 10);

  const filteredMovements = movements.filter((movement) => {
    const matchesSearch =
      !q ||
      movement.product.name.toLowerCase().includes(q) ||
      movement.product.sku.toLowerCase().includes(q) ||
      movement.documentNo?.toLowerCase().includes(q) ||
      movement.responsible?.toLowerCase().includes(q);

    const matchesType = type === "all" || movement.type === type;

    const matchesWarehouse =
      warehouseId === "all" || movement.warehouseId === warehouseId;

    const matchesDate = !date || isSameDay(movement.createdAt, date);

    return matchesSearch && matchesType && matchesWarehouse && matchesDate;
  });

  const totalIn = movements.filter((item) => item.type === "IN").length;
  const totalOut = movements.filter((item) => item.type === "OUT").length;
  const todayCount = movements.filter((item) =>
    isSameDay(item.createdAt, today)
  ).length;

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Stok Hareketleri</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Hareket Geçmişi
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Tüm stok giriş ve çıkış işlemlerini tek ekrandan takip edin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/stock-in"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-emerald-100 bg-white px-4 text-sm font-semibold text-emerald-600 hover:bg-emerald-50"
          >
            <ArrowDownToLine size={18} />
            Giriş Yap
          </Link>

          <Link
            href="/stock-out"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-4 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <ArrowUpFromLine size={18} />
            Çıkış Yap
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <SummaryCard
          icon={ArrowDownToLine}
          title="Giriş"
          value={String(totalIn)}
          description="Toplam giriş hareketi"
          color="bg-emerald-50 text-emerald-600"
        />
        <SummaryCard
          icon={ArrowUpFromLine}
          title="Çıkış"
          value={String(totalOut)}
          description="Toplam çıkış hareketi"
          color="bg-red-50 text-red-600"
        />
        <SummaryCard
          icon={ArrowRightLeft}
          title="Transfer"
          value="0"
          description="Henüz transfer yok"
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={CalendarDays}
          title="Bugün"
          value={String(todayCount)}
          description="Bugünkü işlem sayısı"
          color="bg-violet-50 text-violet-600"
        />
      </section>

      <form
        action="/movements"
        className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="grid gap-3 lg:grid-cols-[1fr_200px_200px_200px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-300 bg-white px-4">
            <Search size={18} className="text-slate-400" />
            <input
              name="q"
              defaultValue={params?.q ?? ""}
              placeholder="Ürün, belge no veya sorumlu ara..."
              className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>

          <select
            name="type"
            defaultValue={type}
            className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 outline-none"
          >
            <option value="all">Tüm İşlemler</option>
            <option value="IN">Stok Giriş</option>
            <option value="OUT">Stok Çıkış</option>
          </select>

          <select
            name="warehouseId"
            defaultValue={warehouseId}
            className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 outline-none"
          >
            <option value="all">Tüm Depolar</option>
            {warehouses.map((warehouse) => (
              <option key={warehouse.id} value={warehouse.id}>
                {warehouse.name}
              </option>
            ))}
          </select>

          <input
            name="date"
            type="date"
            defaultValue={date}
            className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 outline-none"
          />

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">
            <Filter size={18} />
            Filtrele
          </button>
        </div>
      </form>

      <section className="hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">İşlem</th>
                <th className="px-5 py-4">Ürün</th>
                <th className="px-5 py-4">Depo</th>
                <th className="px-5 py-4">Miktar</th>
                <th className="px-5 py-4">Önceki / Sonraki</th>
                <th className="px-5 py-4">Belge No</th>
                <th className="px-5 py-4">Sorumlu</th>
                <th className="px-5 py-4">Tarih</th>
                <th className="px-5 py-4">Durum</th>
                <th className="px-5 py-4 text-right">İşlem</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {filteredMovements.map((movement) => {
                const TypeIcon = getTypeIcon(movement.type);

                return (
                  <tr key={movement.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${getTypeClass(
                            movement.type
                          )}`}
                        >
                          <TypeIcon size={20} />
                        </div>

                        <div>
                          <p className="font-bold text-slate-950">
                            {getTypeLabel(movement.type)}
                          </p>
                          <p className="text-xs text-slate-400">
                            #{movement.id.slice(0, 8)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {movement.product.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {movement.product.sku}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {movement.warehouse.name}
                    </td>

                    <td
                      className={`px-5 py-4 text-base font-black ${getQuantityClass(
                        movement.type
                      )}`}
                    >
                      {getQuantityText(movement)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {movement.previousQuantity} → {movement.nextQuantity}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {movement.documentNo ?? "-"}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {movement.responsible ?? "-"}
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {formatDate(movement.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                        Tamamlandı
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/products/${movement.productId}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                        >
                          <Eye size={17} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredMovements.length === 0 && (
            <div className="p-8 text-center text-sm font-medium text-slate-500">
              Hareket kaydı bulunamadı.
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {filteredMovements.map((movement) => {
          const TypeIcon = getTypeIcon(movement.type);

          return (
            <div
              key={movement.id}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <Link href={`/products/${movement.productId}`} className="flex gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getTypeClass(
                      movement.type
                    )}`}
                  >
                    <TypeIcon size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-950">
                      {getTypeLabel(movement.type)}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {movement.documentNo ?? "-"}
                    </p>
                  </div>
                </Link>

                <Link
                  href={`/products/${movement.productId}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500"
                >
                  <MoreHorizontal size={18} />
                </Link>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Ürün</p>
                <p className="mt-1 font-bold text-slate-900">
                  {movement.product.name}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {movement.product.sku}
                </p>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <MiniInfo
                  icon={Warehouse}
                  label="Depo"
                  value={movement.warehouse.name}
                />
                <MiniInfo
                  icon={Package}
                  label="Miktar"
                  value={getQuantityText(movement)}
                />
                <MiniInfo
                  icon={UserRound}
                  label="Sorumlu"
                  value={movement.responsible ?? "-"}
                />
                <MiniInfo
                  icon={CalendarDays}
                  label="Tarih"
                  value={formatDate(movement.createdAt)}
                />
              </div>

              <div className="mt-4 flex gap-2">
                <Link
                  href={`/products/${movement.productId}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Eye size={16} />
                  Ürüne Git
                </Link>
              </div>
            </div>
          );
        })}

        {filteredMovements.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm font-medium text-slate-500">
            Hareket kaydı bulunamadı.
          </div>
        )}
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
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}
      >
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