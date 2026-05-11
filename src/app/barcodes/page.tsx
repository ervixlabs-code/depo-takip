import Link from "next/link";
import {
  Barcode,
  Camera,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  Filter,
  Package,
  Plus,
  Printer,
  Search,
  ScanLine,
  Warehouse,
} from "lucide-react";

const barcodes = [
  {
    id: 1,
    productId: 1,
    product: "Bosch Matkap Ucu Seti",
    sku: "SKU-10024",
    barcode: "86900010024",
    warehouse: "Merkez Depo",
    category: "El Aletleri",
    status: "Aktif",
    updatedAt: "Bugün 10:42",
  },
  {
    id: 2,
    productId: 2,
    product: "Makita Taşlama Diski",
    sku: "SKU-10031",
    barcode: "86900010031",
    warehouse: "Şube Depo",
    category: "Sarf Malzeme",
    status: "Aktif",
    updatedAt: "Bugün 09:18",
  },
  {
    id: 3,
    productId: 3,
    product: "Kaynak Maskesi",
    sku: "SKU-10052",
    barcode: "86900010052",
    warehouse: "Merkez Depo",
    category: "İş Güvenliği",
    status: "Pasif",
    updatedAt: "Dün 17:05",
  },
];

function getStatusClass(status: string) {
  if (status === "Aktif") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  return "bg-red-50 text-red-700 ring-red-200";
}

export default function BarcodesPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Barkod Yönetimi</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Barkodlar
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ürün barkodlarını görüntüleyin, okutma işlemlerini yönetin ve etiket
            çıktısı alın.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <Download size={18} />
            Dışa Aktar
          </button>

          <Link
            href="/products/create"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <Plus size={18} />
            Ürün / Barkod Ekle
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <SummaryCard
          icon={Barcode}
          title="Toplam Barkod"
          value="1.284"
          description="Sistemde kayıtlı"
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={CheckCircle2}
          title="Aktif Barkod"
          value="1.208"
          description="Kullanıma açık"
          color="bg-emerald-50 text-emerald-600"
        />
        <SummaryCard
          icon={ScanLine}
          title="Bugün Okutulan"
          value="342"
          description="Mobil okutma"
          color="bg-violet-50 text-violet-600"
        />
        <SummaryCard
          icon={Printer}
          title="Etiket Çıktısı"
          value="76"
          description="Bugünkü çıktı"
          color="bg-orange-50 text-orange-600"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.75fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-950">
              Barkod Okutma Alanı
            </h2>
            <p className="text-sm text-slate-500">
              Barkod numarası girerek veya okutma modunu kullanarak ürün bulun.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_auto]">
            <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4">
              <Barcode size={19} className="text-slate-400" />
              <input
                placeholder="Barkod numarası girin..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-slate-800">
              <Search size={18} />
              Sorgula
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
              <Camera size={22} />
            </div>

            <div>
              <h2 className="font-bold text-blue-950">Mobil okutma desteği</h2>
              <p className="mt-1 text-sm leading-6 text-blue-800">
                Mobil uygulamada kamera ile okutulan barkodlar bu panelde ürün
                ve stok hareketleriyle eşleşebilir.
              </p>
            </div>
          </div>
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
            <option>Aktif</option>
            <option>Pasif</option>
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
                <th className="px-5 py-4">Barkod</th>
                <th className="px-5 py-4">Kategori</th>
                <th className="px-5 py-4">Depo</th>
                <th className="px-5 py-4">Durum</th>
                <th className="px-5 py-4">Güncelleme</th>
                <th className="px-5 py-4 text-right">İşlem</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {barcodes.map((item) => (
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
                          {item.product}
                        </p>
                        <p className="text-xs text-slate-400">{item.sku}</p>
                      </div>
                    </Link>
                  </td>

                  <td className="px-5 py-4">
                    <div className="inline-flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2">
                      <Barcode size={17} className="text-slate-400" />
                      <span className="font-mono text-sm font-bold tracking-wide text-slate-900">
                        {item.barcode}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.category}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.warehouse}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                        item.status
                      )}`}
                    >
                      {item.status}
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
                        title="Detay"
                      >
                        <Eye size={17} />
                      </Link>

                      <button
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                        title="Kopyala"
                      >
                        <Copy size={17} />
                      </button>

                      <button
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                        title="Yazdır"
                      >
                        <Printer size={17} />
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
        {barcodes.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Barcode size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-slate-950">{item.product}</h3>
                <p className="mt-1 text-xs text-slate-400">{item.sku}</p>
              </div>

              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getStatusClass(
                  item.status
                )}`}
              >
                {item.status}
              </span>
            </div>

            <div className="mt-4 rounded-2xl bg-slate-50 p-4">
              <p className="text-xs text-slate-400">Barkod</p>
              <p className="mt-1 font-mono text-lg font-black tracking-wide text-slate-950">
                {item.barcode}
              </p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <MiniInfo icon={Package} label="Kategori" value={item.category} />
              <MiniInfo icon={Warehouse} label="Depo" value={item.warehouse} />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <Link
                href={`/products/${item.productId}`}
                className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-2 py-2 text-xs font-semibold text-slate-700"
              >
                <Eye size={15} />
                Detay
              </Link>

              <button className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-2 py-2 text-xs font-semibold text-slate-700">
                <Copy size={15} />
                Kopyala
              </button>

              <button className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-2 py-2 text-xs font-semibold text-slate-700">
                <Printer size={15} />
                Yazdır
              </button>
            </div>
          </div>
        ))}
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