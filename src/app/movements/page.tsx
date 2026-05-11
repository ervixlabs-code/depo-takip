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

const movements = [
  {
    id: 1,
    type: "Stok Giriş",
    product: "Bosch Matkap Ucu Seti",
    sku: "SKU-10024",
    warehouse: "Merkez Depo",
    quantity: "+120",
    documentNo: "IRS-2026-0001",
    responsible: "Ahmet Yılmaz",
    date: "Bugün 10:42",
    status: "Tamamlandı",
  },
  {
    id: 2,
    type: "Stok Çıkış",
    product: "Makita Taşlama Diski",
    sku: "SKU-10031",
    warehouse: "Şube Depo",
    quantity: "-34",
    documentNo: "CIK-2026-0001",
    responsible: "Mehmet Kaya",
    date: "Bugün 09:18",
    status: "Tamamlandı",
  },
  {
    id: 3,
    type: "Transfer",
    product: "Koruyucu Eldiven",
    sku: "SKU-10076",
    warehouse: "Merkez Depo → Anadolu Depo",
    quantity: "80",
    documentNo: "TRF-2026-0001",
    responsible: "Ayşe Demir",
    date: "Dün 17:05",
    status: "Beklemede",
  },
];

function getTypeIcon(type: string) {
  if (type === "Stok Giriş") return ArrowDownToLine;
  if (type === "Stok Çıkış") return ArrowUpFromLine;
  return ArrowRightLeft;
}

function getTypeClass(type: string) {
  if (type === "Stok Giriş") return "bg-emerald-50 text-emerald-600";
  if (type === "Stok Çıkış") return "bg-red-50 text-red-600";
  return "bg-blue-50 text-blue-600";
}

function getQuantityClass(quantity: string) {
  if (quantity.startsWith("+")) return "text-emerald-600";
  if (quantity.startsWith("-")) return "text-red-600";
  return "text-blue-600";
}

function getStatusClass(status: string) {
  if (status === "Tamamlandı") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  return "bg-orange-50 text-orange-700 ring-orange-200";
}

export default function MovementsPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Stok Hareketleri</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Hareket Geçmişi
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Tüm stok giriş, çıkış ve transfer işlemlerini tek ekrandan takip
            edin.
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
          value="342"
          description="Toplam giriş hareketi"
          color="bg-emerald-50 text-emerald-600"
        />
        <SummaryCard
          icon={ArrowUpFromLine}
          title="Çıkış"
          value="218"
          description="Toplam çıkış hareketi"
          color="bg-red-50 text-red-600"
        />
        <SummaryCard
          icon={ArrowRightLeft}
          title="Transfer"
          value="128"
          description="Depolar arası transfer"
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={CalendarDays}
          title="Bugün"
          value="24"
          description="Bugünkü işlem sayısı"
          color="bg-violet-50 text-violet-600"
        />
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1fr_200px_200px_200px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4">
            <Search size={18} className="text-slate-400" />
            <input
              placeholder="Ürün, belge no veya sorumlu ara..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm İşlemler</option>
            <option>Stok Giriş</option>
            <option>Stok Çıkış</option>
            <option>Transfer</option>
          </select>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Depolar</option>
            <option>Merkez Depo</option>
            <option>Şube Depo</option>
            <option>Anadolu Depo</option>
          </select>

          <input
            type="date"
            className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none"
          />

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">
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
                <th className="px-5 py-4">İşlem</th>
                <th className="px-5 py-4">Ürün</th>
                <th className="px-5 py-4">Depo</th>
                <th className="px-5 py-4">Miktar</th>
                <th className="px-5 py-4">Belge No</th>
                <th className="px-5 py-4">Sorumlu</th>
                <th className="px-5 py-4">Tarih</th>
                <th className="px-5 py-4">Durum</th>
                <th className="px-5 py-4 text-right">İşlem</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {movements.map((movement) => {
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
                            {movement.type}
                          </p>
                          <p className="text-xs text-slate-400">
                            #{movement.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {movement.product}
                      </p>
                      <p className="text-xs text-slate-400">{movement.sku}</p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {movement.warehouse}
                    </td>

                    <td
                      className={`px-5 py-4 text-base font-black ${getQuantityClass(
                        movement.quantity
                      )}`}
                    >
                      {movement.quantity}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {movement.documentNo}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {movement.responsible}
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {movement.date}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                          movement.status
                        )}`}
                      >
                        {movement.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/movements/${movement.id}`}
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
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {movements.map((movement) => {
          const TypeIcon = getTypeIcon(movement.type);

          return (
            <div
              key={movement.id}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <Link href={`/movements/${movement.id}`} className="flex gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getTypeClass(
                      movement.type
                    )}`}
                  >
                    <TypeIcon size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-950">
                      {movement.type}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {movement.documentNo}
                    </p>
                  </div>
                </Link>

                <Link
                  href={`/movements/${movement.id}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500"
                >
                  <MoreHorizontal size={18} />
                </Link>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Ürün</p>
                <p className="mt-1 font-bold text-slate-900">
                  {movement.product}
                </p>
                <p className="mt-1 text-xs text-slate-400">{movement.sku}</p>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <MiniInfo icon={Warehouse} label="Depo" value={movement.warehouse} />
                <MiniInfo icon={Package} label="Miktar" value={movement.quantity} />
                <MiniInfo icon={UserRound} label="Sorumlu" value={movement.responsible} />
                <MiniInfo icon={CalendarDays} label="Tarih" value={movement.date} />
              </div>

              <div className="mt-4 flex gap-2">
                <Link
                  href={`/movements/${movement.id}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Eye size={16} />
                  Detay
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