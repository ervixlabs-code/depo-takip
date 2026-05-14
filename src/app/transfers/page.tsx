import Link from "next/link";
import {
  ArrowRightLeft,
  CheckCircle2,
  Clock3,
  Eye,
  Filter,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Truck,
  Warehouse,
  XCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type TransferStatus = "PENDING" | "COMPLETED" | "CANCELLED";

type Transfer = {
  id: string;
  code: string;
  quantity: number;
  unit: string;
  status: TransferStatus;
  responsible?: string | null;
  transferDate?: string | null;
  createdAt: string;
  product: {
    id: string;
    name: string;
    sku: string;
  };
  fromWarehouse: {
    id: string;
    name: string;
  };
  toWarehouse: {
    id: string;
    name: string;
  };
};

type PageProps = {
  searchParams?: Promise<{
    q?: string;
    status?: string;
    warehouse?: string;
  }>;
};

async function getTransfers(): Promise<Transfer[]> {
  const res = await fetch(`${API_URL}/transfers`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Transferler alınamadı.");
  }

  return res.json();
}

function getStatusLabel(status: TransferStatus) {
  if (status === "COMPLETED") return "Tamamlandı";
  if (status === "PENDING") return "Beklemede";
  return "İptal";
}

function getStatusClass(status: TransferStatus) {
  if (status === "COMPLETED") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  if (status === "PENDING") {
    return "bg-orange-50 text-orange-700 ring-orange-200";
  }

  return "bg-red-50 text-red-700 ring-red-200";
}

function getStatusIcon(status: TransferStatus) {
  if (status === "COMPLETED") return CheckCircle2;
  if (status === "PENDING") return Clock3;
  return XCircle;
}

function formatDate(date?: string | null) {
  if (!date) return "-";

  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export default async function TransfersPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const q = params?.q?.toLowerCase().trim() ?? "";
  const status = params?.status ?? "all";
  const warehouse = params?.warehouse ?? "all";

  const transfers = await getTransfers();

  const warehouseOptions = Array.from(
    new Set(
      transfers.flatMap((transfer) => [
        transfer.fromWarehouse.name,
        transfer.toWarehouse.name,
      ])
    )
  );

  const filteredTransfers = transfers.filter((transfer) => {
    const matchesSearch =
      !q ||
      transfer.code.toLowerCase().includes(q) ||
      transfer.product.name.toLowerCase().includes(q) ||
      transfer.product.sku.toLowerCase().includes(q) ||
      transfer.fromWarehouse.name.toLowerCase().includes(q) ||
      transfer.toWarehouse.name.toLowerCase().includes(q) ||
      transfer.responsible?.toLowerCase().includes(q);

    const matchesStatus = status === "all" || transfer.status === status;

    const matchesWarehouse =
      warehouse === "all" ||
      transfer.fromWarehouse.name === warehouse ||
      transfer.toWarehouse.name === warehouse;

    return matchesSearch && matchesStatus && matchesWarehouse;
  });

  const pendingCount = transfers.filter(
    (transfer) => transfer.status === "PENDING"
  ).length;

  const completedCount = transfers.filter(
    (transfer) => transfer.status === "COMPLETED"
  ).length;

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">
            Transfer Yönetimi
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Depolar Arası Transferler
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Depolar arasında yapılan ürün transferlerini, durumlarını ve miktar
            bilgilerini takip edin.
          </p>
        </div>

        <Link
          href="/transfers/create"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Transfer Oluştur
        </Link>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <SummaryCard
          icon={ArrowRightLeft}
          title="Toplam Transfer"
          value={String(transfers.length)}
          description="Tüm transfer kayıtları"
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={Clock3}
          title="Bekleyen"
          value={String(pendingCount)}
          description="Onay veya sevkiyat bekliyor"
          color="bg-orange-50 text-orange-600"
        />
        <SummaryCard
          icon={CheckCircle2}
          title="Tamamlanan"
          value={String(completedCount)}
          description="Başarıyla tamamlandı"
          color="bg-emerald-50 text-emerald-600"
        />
      </section>

      <form
        action="/transfers"
        className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-300 bg-white px-4">
            <Search size={18} className="text-slate-400" />
            <input
              name="q"
              defaultValue={params?.q ?? ""}
              placeholder="Transfer kodu, ürün veya depo ara..."
              className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>

          <select
            name="status"
            defaultValue={status}
            className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 outline-none"
          >
            <option value="all">Tüm Durumlar</option>
            <option value="PENDING">Beklemede</option>
            <option value="COMPLETED">Tamamlandı</option>
            <option value="CANCELLED">İptal</option>
          </select>

          <select
            name="warehouse"
            defaultValue={warehouse}
            className="h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 outline-none"
          >
            <option value="all">Tüm Depolar</option>
            {warehouseOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800">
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
                <th className="px-5 py-4">Transfer</th>
                <th className="px-5 py-4">Ürün</th>
                <th className="px-5 py-4">Kaynak Depo</th>
                <th className="px-5 py-4">Hedef Depo</th>
                <th className="px-5 py-4">Miktar</th>
                <th className="px-5 py-4">Durum</th>
                <th className="px-5 py-4">Sorumlu</th>
                <th className="px-5 py-4">Tarih</th>
                <th className="px-5 py-4 text-right">İşlem</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {filteredTransfers.map((transfer) => {
                const StatusIcon = getStatusIcon(transfer.status);

                return (
                  <tr
                    key={transfer.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <Link
                        href={`/transfers/${transfer.id}`}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <Truck size={20} />
                        </div>

                        <div>
                          <p className="font-bold text-slate-950">
                            {transfer.code}
                          </p>
                          <p className="text-xs text-slate-400">
                            Depolar arası transfer
                          </p>
                        </div>
                      </Link>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {transfer.product.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {transfer.product.sku}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {transfer.fromWarehouse.name}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {transfer.toWarehouse.name}
                    </td>

                    <td className="px-5 py-4 font-bold text-slate-950">
                      {transfer.quantity} {transfer.unit}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                          transfer.status
                        )}`}
                      >
                        <StatusIcon size={14} />
                        {getStatusLabel(transfer.status)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {transfer.responsible ?? "-"}
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {formatDate(transfer.transferDate ?? transfer.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/transfers/${transfer.id}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                          title="Detay"
                        >
                          <Eye size={17} />
                        </Link>

                        {transfer.status !== "COMPLETED" && (
                          <Link
                            href={`/transfers/${transfer.id}/edit`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                            title="Düzenle"
                          >
                            <Pencil size={17} />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredTransfers.length === 0 && (
            <div className="p-8 text-center text-sm font-medium text-slate-500">
              Transfer kaydı bulunamadı.
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {filteredTransfers.map((transfer) => {
          const StatusIcon = getStatusIcon(transfer.status);

          return (
            <div
              key={transfer.id}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <Link href={`/transfers/${transfer.id}`} className="flex gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Truck size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-950">
                      {transfer.code}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {transfer.product.name}
                    </p>
                  </div>
                </Link>

                <Link
                  href={`/transfers/${transfer.id}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500"
                >
                  <MoreHorizontal size={18} />
                </Link>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Transfer Rotası</p>
                <div className="mt-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Warehouse size={16} className="text-blue-600" />
                  <span>{transfer.fromWarehouse.name}</span>
                  <ArrowRightLeft size={15} className="text-slate-400" />
                  <span>{transfer.toWarehouse.name}</span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <MiniBox
                  label="Miktar"
                  value={`${transfer.quantity} ${transfer.unit}`}
                />

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Durum</p>
                  <span
                    className={`mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getStatusClass(
                      transfer.status
                    )}`}
                  >
                    <StatusIcon size={13} />
                    {getStatusLabel(transfer.status)}
                  </span>
                </div>

                <MiniBox
                  label="Sorumlu"
                  value={transfer.responsible ?? "-"}
                />
                <MiniBox
                  label="Tarih"
                  value={formatDate(transfer.transferDate ?? transfer.createdAt)}
                />
              </div>

              <div className="mt-4 flex gap-2">
                <Link
                  href={`/transfers/${transfer.id}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Eye size={16} />
                  Detay
                </Link>

                {transfer.status !== "COMPLETED" && (
                  <Link
                    href={`/transfers/${transfer.id}/edit`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                  >
                    <Pencil size={16} />
                    Düzenle
                  </Link>
                )}
              </div>
            </div>
          );
        })}

        {filteredTransfers.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm font-medium text-slate-500">
            Transfer kaydı bulunamadı.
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

function MiniBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 truncate font-semibold text-slate-800">{value}</p>
    </div>
  );
}