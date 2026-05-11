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

const stocks = [
  {
    id: 1,
    productId: 1,
    productName: "Bosch Matkap Ucu Seti",
    sku: "SKU-10024",
    barcode: "86900010024",
    category: "El Aletleri",
    warehouse: "Merkez Depo",
    stock: 128,
    minStock: 30,
    lastMovement: "Stok Giriş",
    updatedAt: "Bugün 10:42",
  },
  {
    id: 2,
    productId: 2,
    productName: "Makita Taşlama Diski",
    sku: "SKU-10031",
    barcode: "86900010031",
    category: "Sarf Malzeme",
    warehouse: "Şube Depo",
    stock: 6,
    minStock: 25,
    lastMovement: "Stok Çıkış",
    updatedAt: "Bugün 09:18",
  },
  {
    id: 3,
    productId: 3,
    productName: "Kaynak Maskesi",
    sku: "SKU-10052",
    barcode: "86900010052",
    category: "İş Güvenliği",
    warehouse: "Merkez Depo",
    stock: 3,
    minStock: 15,
    lastMovement: "Transfer",
    updatedAt: "Dün 17:05",
  },
  {
    id: 4,
    productId: 4,
    productName: "Koruyucu Eldiven",
    sku: "SKU-10076",
    barcode: "86900010076",
    category: "İş Güvenliği",
    warehouse: "Anadolu Depo",
    stock: 240,
    minStock: 40,
    lastMovement: "Stok Giriş",
    updatedAt: "Dün 15:22",
  },
  {
    id: 5,
    productId: 5,
    productName: "Endüstriyel Gözlük",
    sku: "SKU-10088",
    barcode: "86900010088",
    category: "Koruyucu Ekipman",
    warehouse: "Merkez Depo",
    stock: 18,
    minStock: 30,
    lastMovement: "Stok Çıkış",
    updatedAt: "2 gün önce",
  },
];

function getStockStatus(stock: number, minStock: number) {
  if (stock <= minStock) return "Kritik";
  if (stock <= minStock * 2) return "Azalıyor";
  return "Yeterli";
}

function getStatusClass(status: string) {
  if (status === "Yeterli") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  if (status === "Azalıyor") {
    return "bg-orange-50 text-orange-700 ring-orange-200";
  }

  return "bg-red-50 text-red-700 ring-red-200";
}

function getMovementIcon(type: string) {
  if (type === "Stok Giriş") return ArrowDownToLine;
  if (type === "Stok Çıkış") return ArrowUpFromLine;
  return Warehouse;
}

function getMovementClass(type: string) {
  if (type === "Stok Giriş") return "bg-emerald-50 text-emerald-600";
  if (type === "Stok Çıkış") return "bg-red-50 text-red-600";
  return "bg-blue-50 text-blue-600";
}

export default function StocksPage() {
  const totalStock = stocks.reduce((sum, item) => sum + item.stock, 0);
  const criticalCount = stocks.filter(
    (item) => getStockStatus(item.stock, item.minStock) === "Kritik"
  ).length;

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
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Boxes size={21} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">
            Toplam Stok
          </p>
          <h3 className="mt-1 text-2xl font-bold text-slate-950">
            {totalStock.toLocaleString()} adet
          </h3>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
            <AlertTriangle size={21} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">
            Kritik Ürün
          </p>
          <h3 className="mt-1 text-2xl font-bold text-slate-950">
            {criticalCount}
          </h3>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <Warehouse size={21} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">
            Aktif Depo
          </p>
          <h3 className="mt-1 text-2xl font-bold text-slate-950">3</h3>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4">
            <Search size={18} className="text-slate-400" />
            <input
              placeholder="Ürün adı, SKU veya barkod ara..."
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
            <option>Tüm Durumlar</option>
            <option>Yeterli</option>
            <option>Azalıyor</option>
            <option>Kritik</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800">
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
                <th className="px-5 py-4">Durum</th>
                <th className="px-5 py-4">Son Hareket</th>
                <th className="px-5 py-4">Güncelleme</th>
                <th className="px-5 py-4 text-right">İşlem</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {stocks.map((item) => {
                const status = getStockStatus(item.stock, item.minStock);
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
                      <p className="font-bold text-slate-950">
                        {item.stock} adet
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.minStock} adet
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                          status
                        )}`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${getMovementClass(
                          item.lastMovement
                        )}`}
                      >
                        <MovementIcon size={14} />
                        {item.lastMovement}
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
                          title="Ürün Detayı"
                        >
                          <Eye size={17} />
                        </Link>

                        <Link
                          href="/stock-in"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-100 text-emerald-600 hover:bg-emerald-50"
                          title="Stok Giriş"
                        >
                          <ArrowDownToLine size={17} />
                        </Link>

                        <Link
                          href="/stock-out"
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
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {stocks.map((item) => {
          const status = getStockStatus(item.stock, item.minStock);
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
                      {item.sku} • {item.barcode}
                    </p>
                  </div>
                </Link>

                <button className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500">
                  <MoreHorizontal size={18} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Depo</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {item.warehouse}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Kategori</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {item.category}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Mevcut Stok</p>
                  <p className="mt-1 font-bold text-slate-900">
                    {item.stock} adet
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Durum</p>
                  <span
                    className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getStatusClass(
                      status
                    )}`}
                  >
                    {status}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                <div>
                  <p className="text-xs text-slate-400">Son Hareket</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {item.lastMovement}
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
                  href="/stock-in"
                  className="flex items-center justify-center gap-1 rounded-xl border border-emerald-100 px-2 py-2 text-xs font-semibold text-emerald-700"
                >
                  <ArrowDownToLine size={15} />
                  Giriş
                </Link>

                <Link
                  href="/stock-out"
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