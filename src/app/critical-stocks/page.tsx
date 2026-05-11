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

const criticalStocks = [
  {
    id: 1,
    productId: 2,
    product: "Makita Taşlama Diski",
    sku: "SKU-10031",
    barcode: "86900010031",
    category: "Sarf Malzeme",
    warehouse: "Şube Depo",
    stock: 6,
    minStock: 25,
    shortage: 19,
    priority: "Yüksek",
    updatedAt: "Bugün 09:18",
  },
  {
    id: 2,
    productId: 3,
    product: "Kaynak Maskesi",
    sku: "SKU-10052",
    barcode: "86900010052",
    category: "İş Güvenliği",
    warehouse: "Merkez Depo",
    stock: 3,
    minStock: 15,
    shortage: 12,
    priority: "Kritik",
    updatedAt: "Dün 17:05",
  },
  {
    id: 3,
    productId: 5,
    product: "Endüstriyel Gözlük",
    sku: "SKU-10088",
    barcode: "86900010088",
    category: "Koruyucu Ekipman",
    warehouse: "Merkez Depo",
    stock: 18,
    minStock: 30,
    shortage: 12,
    priority: "Orta",
    updatedAt: "2 gün önce",
  },
];

function getPriorityClass(priority: string) {
  if (priority === "Kritik") return "bg-red-50 text-red-700 ring-red-200";
  if (priority === "Yüksek") return "bg-orange-50 text-orange-700 ring-orange-200";
  return "bg-yellow-50 text-yellow-700 ring-yellow-200";
}

function getProgressColor(stock: number, minStock: number) {
  const percent = (stock / minStock) * 100;
  if (percent <= 30) return "bg-red-500";
  if (percent <= 60) return "bg-orange-500";
  return "bg-yellow-500";
}

export default function CriticalStocksPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-red-100 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-red-600">Stok Uyarıları</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Kritik Stoklar
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Minimum stok seviyesinin altına düşen ürünleri takip edin ve hızlıca
            stok girişi oluşturun.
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
          value="23"
          description="Minimum limit altında"
          color="bg-red-50 text-red-600"
        />
        <SummaryCard
          icon={AlertTriangle}
          title="Yüksek Öncelik"
          value="8"
          description="Acil aksiyon gerekli"
          color="bg-orange-50 text-orange-600"
        />
        <SummaryCard
          icon={Bell}
          title="Uyarı Bildirimi"
          value="15"
          description="Bugün oluşan uyarı"
          color="bg-blue-50 text-blue-600"
        />
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4">
            <Search size={18} className="text-slate-400" />
            <input
              placeholder="Ürün, SKU veya barkod ara..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Depolar</option>
            <option>Merkez Depo</option>
            <option>Şube Depo</option>
            <option>Anadolu Depo</option>
          </select>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Öncelikler</option>
            <option>Kritik</option>
            <option>Yüksek</option>
            <option>Orta</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">
            <Filter size={18} />
            Filtrele
          </button>
        </div>
      </section>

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
              {criticalStocks.map((item) => {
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
                            {item.sku} • {item.barcode}
                          </p>
                        </div>
                      </Link>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.warehouse}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.category}
                    </td>

                    <td className="px-5 py-4">
                      <div className="w-[120px]">
                        <p className="mb-2 font-bold text-red-600">
                          {item.stock} adet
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
                      {item.minStock} adet
                    </td>

                    <td className="px-5 py-4 font-black text-red-600">
                      {item.shortage} adet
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
                      {item.updatedAt}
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
                          href="/stock-in"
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
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {criticalStocks.map((item) => {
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
                    {item.sku} • {item.barcode}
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
                <MiniInfo icon={Boxes} label="Eksik" value={`${item.shortage} adet`} />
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
                  href="/stock-in"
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