import Link from "next/link";
import {
  Download,
  Eye,
  Filter,
  MoreHorizontal,
  PackagePlus,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Bosch Matkap Ucu Seti",
    sku: "SKU-10024",
    barcode: "86900010024",
    category: "El Aletleri",
    warehouse: "Merkez Depo",
    stock: 128,
    minStock: 30,
    status: "Yeterli",
    updatedAt: "Bugün 10:42",
  },
  {
    id: 2,
    name: "Makita Taşlama Diski",
    sku: "SKU-10031",
    barcode: "86900010031",
    category: "Sarf Malzeme",
    warehouse: "Şube Depo",
    stock: 6,
    minStock: 25,
    status: "Kritik",
    updatedAt: "Bugün 09:18",
  },
  {
    id: 3,
    name: "Kaynak Maskesi",
    sku: "SKU-10052",
    barcode: "86900010052",
    category: "İş Güvenliği",
    warehouse: "Merkez Depo",
    stock: 3,
    minStock: 15,
    status: "Kritik",
    updatedAt: "Dün 17:05",
  },
  {
    id: 4,
    name: "Koruyucu Eldiven",
    sku: "SKU-10076",
    barcode: "86900010076",
    category: "İş Güvenliği",
    warehouse: "Anadolu Depo",
    stock: 240,
    minStock: 40,
    status: "Yeterli",
    updatedAt: "Dün 15:22",
  },
  {
    id: 5,
    name: "Endüstriyel Gözlük",
    sku: "SKU-10088",
    barcode: "86900010088",
    category: "Koruyucu Ekipman",
    warehouse: "Merkez Depo",
    stock: 18,
    minStock: 30,
    status: "Azalıyor",
    updatedAt: "2 gün önce",
  },
];

function getStatusClass(status: string) {
  if (status === "Yeterli") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  if (status === "Azalıyor") {
    return "bg-orange-50 text-orange-700 ring-orange-200";
  }

  return "bg-red-50 text-red-700 ring-red-200";
}

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Ürün Yönetimi</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">Ürünler</h1>
          <p className="mt-1 text-sm text-slate-500">
            Depodaki ürünleri, stok seviyelerini, barkod ve kategori bilgilerini
            yönetin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <Download size={18} />
            Dışa Aktar
          </button>

          <Link
            href="/products/create"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <PackagePlus size={18} />
            Ürün Ekle
          </Link>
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
            <option>Tüm Kategoriler</option>
            <option>El Aletleri</option>
            <option>Sarf Malzeme</option>
            <option>İş Güvenliği</option>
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
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Ürün</th>
                <th className="px-5 py-4">SKU / Barkod</th>
                <th className="px-5 py-4">Kategori</th>
                <th className="px-5 py-4">Depo</th>
                <th className="px-5 py-4">Stok</th>
                <th className="px-5 py-4">Durum</th>
                <th className="px-5 py-4">Güncelleme</th>
                <th className="px-5 py-4 text-right">İşlem</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="cursor-pointer transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <Link
                      href={`/products/${product.id}`}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <PackagePlus size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-950">
                          {product.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          Minimum stok: {product.minStock}
                        </p>
                      </div>
                    </Link>
                  </td>

                  <td className="px-5 py-4">
                    <Link href={`/products/${product.id}`} className="block">
                      <p className="font-semibold text-slate-800">
                        {product.sku}
                      </p>
                      <p className="text-xs text-slate-400">
                        {product.barcode}
                      </p>
                    </Link>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    <Link href={`/products/${product.id}`} className="block">
                      {product.category}
                    </Link>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    <Link href={`/products/${product.id}`} className="block">
                      {product.warehouse}
                    </Link>
                  </td>

                  <td className="px-5 py-4">
                    <Link href={`/products/${product.id}`} className="block">
                      <p className="font-bold text-slate-950">
                        {product.stock} adet
                      </p>
                    </Link>
                  </td>

                  <td className="px-5 py-4">
                    <Link href={`/products/${product.id}`} className="block">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                          product.status
                        )}`}
                      >
                        {product.status}
                      </span>
                    </Link>
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    <Link href={`/products/${product.id}`} className="block">
                      {product.updatedAt}
                    </Link>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/products/${product.id}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                        title="Detay"
                      >
                        <Eye size={17} />
                      </Link>

                      <Link
                        href={`/products/${product.id}/edit`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                        title="Düzenle"
                      >
                        <Pencil size={17} />
                      </Link>

                      <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 text-red-500 hover:bg-red-50"
                        title="Sil"
                      >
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

      <section className="space-y-4 lg:hidden">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <Link href={`/products/${product.id}`} className="flex gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <PackagePlus size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-950">{product.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {product.sku} • {product.barcode}
                  </p>
                </div>
              </Link>

              <Link
                href={`/products/${product.id}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500"
              >
                <MoreHorizontal size={18} />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Kategori</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {product.category}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Depo</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {product.warehouse}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Stok</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {product.stock} adet
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Durum</p>
                <span
                  className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getStatusClass(
                    product.status
                  )}`}
                >
                  {product.status}
                </span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Link
                href={`/products/${product.id}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
              >
                <Eye size={16} />
                Detay
              </Link>

              <Link
                href={`/products/${product.id}/edit`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
              >
                <Pencil size={16} />
                Düzenle
              </Link>
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
        <p className="text-sm text-slate-500">
          Toplam <span className="font-bold text-slate-900">5</span> ürün
          gösteriliyor.
        </p>

        <div className="flex items-center gap-2">
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-500">
            Önceki
          </button>
          <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
            1
          </button>
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-500">
            Sonraki
          </button>
        </div>
      </section>
    </div>
  );
}