import Link from "next/link";
import {
  ArrowRightLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Eye,
  Filter,
  MoreHorizontal,
  Package,
  Pencil,
  Plus,
  Search,
  Truck,
  Warehouse,
  XCircle,
} from "lucide-react";

const transfers = [
  {
    id: 1,
    code: "TRF-2026-0001",
    product: "Bosch Matkap Ucu Seti",
    sku: "SKU-10024",
    fromWarehouse: "Merkez Depo",
    toWarehouse: "Anadolu Depo",
    quantity: 80,
    status: "Tamamlandı",
    date: "Bugün 11:20",
    responsible: "Ahmet Yılmaz",
  },
  {
    id: 2,
    code: "TRF-2026-0002",
    product: "Koruyucu Eldiven",
    sku: "SKU-10076",
    fromWarehouse: "Anadolu Depo",
    toWarehouse: "Şube Depo",
    quantity: 120,
    status: "Beklemede",
    date: "Bugün 09:45",
    responsible: "Mehmet Kaya",
  },
  {
    id: 3,
    code: "TRF-2026-0003",
    product: "Kaynak Maskesi",
    sku: "SKU-10052",
    fromWarehouse: "Merkez Depo",
    toWarehouse: "Şube Depo",
    quantity: 25,
    status: "İptal",
    date: "Dün 16:10",
    responsible: "Ayşe Demir",
  },
];

function getStatusClass(status: string) {
  if (status === "Tamamlandı") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  if (status === "Beklemede") {
    return "bg-orange-50 text-orange-700 ring-orange-200";
  }

  return "bg-red-50 text-red-700 ring-red-200";
}

function getStatusIcon(status: string) {
  if (status === "Tamamlandı") return CheckCircle2;
  if (status === "Beklemede") return Clock3;
  return XCircle;
}

export default function TransfersPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Transfer Yönetimi</p>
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
          value="128"
          description="Tüm transfer kayıtları"
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={Clock3}
          title="Bekleyen"
          value="14"
          description="Onay veya sevkiyat bekliyor"
          color="bg-orange-50 text-orange-600"
        />
        <SummaryCard
          icon={CheckCircle2}
          title="Tamamlanan"
          value="96"
          description="Başarıyla tamamlandı"
          color="bg-emerald-50 text-emerald-600"
        />
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4">
            <Search size={18} className="text-slate-400" />
            <input
              placeholder="Transfer kodu, ürün veya depo ara..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Durumlar</option>
            <option>Beklemede</option>
            <option>Tamamlandı</option>
            <option>İptal</option>
          </select>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Depolar</option>
            <option>Merkez Depo</option>
            <option>Anadolu Depo</option>
            <option>Şube Depo</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800">
            <Filter size={18} />
            Filtrele
          </button>
        </div>
      </section>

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
              {transfers.map((transfer) => {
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
                        {transfer.product}
                      </p>
                      <p className="text-xs text-slate-400">{transfer.sku}</p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {transfer.fromWarehouse}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {transfer.toWarehouse}
                    </td>

                    <td className="px-5 py-4 font-bold text-slate-950">
                      {transfer.quantity} adet
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                          transfer.status
                        )}`}
                      >
                        <StatusIcon size={14} />
                        {transfer.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {transfer.responsible}
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {transfer.date}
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

                        <Link
                          href={`/transfers/${transfer.id}/edit`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                          title="Düzenle"
                        >
                          <Pencil size={17} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {transfers.map((transfer) => {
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
                      {transfer.product}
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
                  <span>{transfer.fromWarehouse}</span>
                  <ArrowRightLeft size={15} className="text-slate-400" />
                  <span>{transfer.toWarehouse}</span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Miktar</p>
                  <p className="mt-1 font-bold text-slate-900">
                    {transfer.quantity} adet
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Durum</p>
                  <span
                    className={`mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getStatusClass(
                      transfer.status
                    )}`}
                  >
                    <StatusIcon size={13} />
                    {transfer.status}
                  </span>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Sorumlu</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {transfer.responsible}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Tarih</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {transfer.date}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Link
                  href={`/transfers/${transfer.id}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Eye size={16} />
                  Detay
                </Link>

                <Link
                  href={`/transfers/${transfer.id}/edit`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Pencil size={16} />
                  Düzenle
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