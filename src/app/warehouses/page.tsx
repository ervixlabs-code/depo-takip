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

const warehouses = [
  {
    id: 1,
    name: "Merkez Depo",
    code: "WH-001",
    city: "İstanbul",
    address: "Başakşehir / İstanbul",
    manager: "Ahmet Yılmaz",
    totalProducts: 842,
    totalStock: 18342,
    fillRate: 72,
    status: "Aktif",
    updatedAt: "Bugün 10:24",
  },
  {
    id: 2,
    name: "Anadolu Depo",
    code: "WH-002",
    city: "Ankara",
    address: "Yenimahalle / Ankara",
    manager: "Mehmet Kaya",
    totalProducts: 421,
    totalStock: 8921,
    fillRate: 45,
    status: "Aktif",
    updatedAt: "Dün 16:42",
  },
  {
    id: 3,
    name: "Şube Depo",
    code: "WH-003",
    city: "İzmir",
    address: "Bornova / İzmir",
    manager: "Ayşe Demir",
    totalProducts: 238,
    totalStock: 3910,
    fillRate: 21,
    status: "Pasif",
    updatedAt: "3 gün önce",
  },
];

function getFillColor(rate: number) {
  if (rate >= 70) return "bg-emerald-500";
  if (rate >= 40) return "bg-orange-500";
  return "bg-red-500";
}

export default function WarehousesPage() {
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
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4">
            <Search size={18} className="text-slate-400" />

            <input
              placeholder="Depo adı veya kodu ara..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Durumlar</option>
            <option>Aktif</option>
            <option>Pasif</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">
            <Filter size={18} />
            Filtrele
          </button>
        </div>
      </section>

      {/* Desktop Table */}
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
              {warehouses.map((warehouse) => (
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
                          {warehouse.updatedAt}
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
                      {warehouse.city}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {warehouse.manager}
                  </td>

                  <td className="px-5 py-4 font-bold text-slate-900">
                    {warehouse.totalProducts}
                  </td>

                  <td className="px-5 py-4 font-bold text-slate-900">
                    {warehouse.totalStock.toLocaleString()}
                  </td>

                  <td className="px-5 py-4">
                    <div className="w-[130px]">
                      <div className="mb-2 flex justify-between text-xs font-semibold text-slate-500">
                        <span>Doluluk</span>
                        <span>{warehouse.fillRate}%</span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full rounded-full ${getFillColor(
                            warehouse.fillRate
                          )}`}
                          style={{
                            width: `${warehouse.fillRate}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                        warehouse.status === "Aktif"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {warehouse.status}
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
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Mobile */}
      <section className="space-y-4 lg:hidden">
        {warehouses.map((warehouse) => (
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
                  {warehouse.city}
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
                  {warehouse.totalProducts}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">
                  Toplam Stok
                </p>
                <p className="mt-1 font-bold text-slate-900">
                  {warehouse.totalStock}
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
        ))}
      </section>
    </div>
  );
}