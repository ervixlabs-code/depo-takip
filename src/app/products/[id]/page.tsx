import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowUpFromLine,
  Barcode,
  Boxes,
  CalendarDays,
  Edit,
  Package,
  ShieldAlert,
  Warehouse,
} from "lucide-react";
import Link from "next/link";

const product = {
  id: 1,
  name: "Bosch Matkap Ucu Seti",
  sku: "SKU-10024",
  barcode: "86900010024",
  category: "El Aletleri",
  warehouse: "Merkez Depo",
  stock: 128,
  minStock: 30,
  unit: "Adet",
  purchasePrice: "₺240,00",
  salePrice: "₺399,00",
  status: "Aktif",
  updatedAt: "Bugün 10:42",
  description:
    "Profesyonel kullanım için uygun, farklı uç ölçülerinden oluşan dayanıklı matkap ucu seti.",
};

const movements = [
  {
    id: 1,
    type: "Stok Giriş",
    quantity: "+120",
    warehouse: "Merkez Depo",
    date: "Bugün 10:42",
    icon: ArrowDownToLine,
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    id: 2,
    type: "Transfer",
    quantity: "40",
    warehouse: "Şube Depo → Merkez Depo",
    date: "Dün 16:20",
    icon: Warehouse,
    color: "text-blue-600 bg-blue-50",
  },
  {
    id: 3,
    type: "Stok Çıkış",
    quantity: "-12",
    warehouse: "Merkez Depo",
    date: "2 gün önce",
    icon: ArrowUpFromLine,
    color: "text-red-600 bg-red-50",
  },
];

export default function ProductDetailPage() {
  const stockPercent = Math.min((product.stock / product.minStock) * 100, 100);
  const isCritical = product.stock <= product.minStock;

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href="/products"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Ürünlere Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Ürün Detayı</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {product.name}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ürün bilgilerini, stok durumunu ve son hareketleri görüntüleyin.
          </p>
        </div>

        <Link
          href={`/products/${product.id}/edit`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Edit size={18} />
          Ürünü Düzenle
        </Link>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Package size={21} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Temel Bilgiler
                </h2>
                <p className="text-sm text-slate-500">
                  Ürüne ait kayıtlı temel bilgiler.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard label="Ürün Adı" value={product.name} />
              <InfoCard label="Kategori" value={product.category} />
              <InfoCard label="SKU Kodu" value={product.sku} />
              <InfoCard label="Birim" value={product.unit} />

              <div className="md:col-span-2 rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Açıklama
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {product.description}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <SummaryCard
              icon={Boxes}
              title="Mevcut Stok"
              value={`${product.stock} ${product.unit}`}
              description={`Minimum limit: ${product.minStock}`}
              color="bg-emerald-50 text-emerald-600"
            />
            <SummaryCard
              icon={Warehouse}
              title="Depo"
              value={product.warehouse}
              description="Ürünün bulunduğu ana depo"
              color="bg-blue-50 text-blue-600"
            />
            <SummaryCard
              icon={CalendarDays}
              title="Son Güncelleme"
              value={product.updatedAt}
              description="Son stok hareketi"
              color="bg-violet-50 text-violet-600"
            />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Stok Durumu
                </h2>
                <p className="text-sm text-slate-500">
                  Minimum stok limitine göre ürün seviyesi.
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  isCritical
                    ? "bg-red-50 text-red-700 ring-1 ring-red-200"
                    : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                }`}
              >
                {isCritical ? "Kritik" : "Yeterli"}
              </span>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-700">
                  Stok / Minimum Limit
                </span>
                <span className="font-bold text-slate-950">
                  {product.stock} / {product.minStock}
                </span>
              </div>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full ${
                    isCritical ? "bg-red-500" : "bg-emerald-500"
                  }`}
                  style={{ width: `${stockPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-950">
                Son Stok Hareketleri
              </h2>
              <p className="text-sm text-slate-500">
                Bu ürüne ait son giriş, çıkış ve transfer işlemleri.
              </p>
            </div>

            <div className="space-y-3">
              {movements.map((movement) => {
                const Icon = movement.icon;

                return (
                  <div
                    key={movement.id}
                    className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${movement.color}`}
                      >
                        <Icon size={20} />
                      </div>

                      <div>
                        <p className="font-bold text-slate-950">
                          {movement.type}
                        </p>
                        <p className="text-sm text-slate-500">
                          {movement.warehouse}
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-bold text-slate-950">
                        {movement.quantity}
                      </p>
                      <p className="text-sm text-slate-500">{movement.date}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex min-h-[260px] items-center justify-center rounded-3xl bg-slate-100">
              <Package size={72} className="text-slate-300" />
            </div>

            <div className="mt-5">
              <h2 className="text-lg font-bold text-slate-950">
                {product.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Ürün görseli ve kısa özet bilgileri.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Barkod Bilgisi
            </h2>

            <div className="mt-5 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
              <Barcode size={48} className="mx-auto text-slate-400" />
              <p className="mt-3 text-xl font-black tracking-[0.2em] text-slate-900">
                {product.barcode}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Sisteme kayıtlı ürün barkodu
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Fiyat Bilgisi</h2>

            <div className="mt-5 grid gap-3">
              <InfoCard label="Alış Fiyatı" value={product.purchasePrice} />
              <InfoCard label="Satış Fiyatı" value={product.salePrice} />
              <InfoCard label="Durum" value={product.status} />
            </div>
          </div>

          {isCritical && (
            <div className="rounded-3xl border border-red-200 bg-red-50 p-5">
              <div className="flex gap-3">
                <ShieldAlert className="mt-0.5 text-red-600" size={22} />
                <div>
                  <h3 className="font-bold text-red-900">
                    Kritik stok uyarısı
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-red-800">
                    Bu ürün minimum stok limitinin altında. Satın alma veya stok
                    girişi işlemi yapılması önerilir.
                  </p>
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-2 font-bold text-slate-900">{value}</p>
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
      <h3 className="mt-1 text-xl font-bold text-slate-950">{value}</h3>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}