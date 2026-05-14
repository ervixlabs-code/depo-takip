import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  ArrowDownToLine,
  ArrowUpFromLine,
  Boxes,
  Building2,
  CalendarDays,
  Edit,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  UserRound,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type WarehouseDetail = {
  id: string;
  name: string;
  code: string;
  type?: string | null;
  city?: string | null;
  district?: string | null;
  address?: string | null;
  manager?: string | null;
  phone?: string | null;
  email?: string | null;
  capacity: number;
  description?: string | null;
  status: "ACTIVE" | "PASSIVE";
  updatedAt: string;
  stocks: {
    id: string;
    quantity: number;
    product: {
      id: string;
      name: string;
      sku: string;
      unit: string;
    };
  }[];
  movements: {
    id: string;
    type: "IN" | "OUT";
    quantity: number;
    previousQuantity: number;
    nextQuantity: number;
    createdAt: string;
    product: {
      id: string;
      name: string;
      sku: string;
      unit: string;
    };
  }[];
};

async function getWarehouse(id: string): Promise<WarehouseDetail> {
  const res = await fetch(`${API_URL}/warehouses/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) notFound();

  if (!res.ok) {
    throw new Error("Depo detayı alınamadı.");
  }

  return res.json();
}

function getFillColor(rate: number) {
  if (rate >= 70) return "bg-emerald-500";
  if (rate >= 40) return "bg-orange-500";
  return "bg-red-500";
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function getMovementTitle(type: "IN" | "OUT") {
  return type === "IN" ? "Stok girişi yapıldı" : "Stok çıkışı yapıldı";
}

export default async function WarehouseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const warehouse = await getWarehouse(id);

  const totalProducts = warehouse.stocks.length;
  const totalStock = warehouse.stocks.reduce(
    (sum, stock) => sum + stock.quantity,
    0
  );

  const fillRate =
    warehouse.capacity > 0
      ? Math.min(Math.round((totalStock / warehouse.capacity) * 100), 100)
      : 0;

  const statusLabel = warehouse.status === "ACTIVE" ? "Aktif" : "Pasif";

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href="/warehouses"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Depolara Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Depo Detayı</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {warehouse.name}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Depo bilgilerini, kapasite durumunu ve son operasyonları görüntüleyin.
          </p>
        </div>

        <Link
          href={`/warehouses/${warehouse.id}/edit`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Edit size={18} />
          Depoyu Düzenle
        </Link>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <section className="space-y-6">
          <div className="grid gap-4 md:grid-cols-4">
            <SummaryCard
              icon={Package}
              title="Toplam Ürün"
              value={totalProducts.toString()}
              description="Depoya bağlı ürün"
              color="bg-blue-50 text-blue-600"
            />
            <SummaryCard
              icon={Boxes}
              title="Toplam Stok"
              value={totalStock.toLocaleString("tr-TR")}
              description="Toplam stok"
              color="bg-emerald-50 text-emerald-600"
            />
            <SummaryCard
              icon={Warehouse}
              title="Kapasite"
              value={warehouse.capacity.toLocaleString("tr-TR")}
              description="Maksimum kapasite"
              color="bg-violet-50 text-violet-600"
            />
            <SummaryCard
              icon={CalendarDays}
              title="Güncelleme"
              value={formatDate(warehouse.updatedAt)}
              description="Son güncelleme"
              color="bg-orange-50 text-orange-600"
            />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Building2}
              color="bg-blue-50 text-blue-600"
              title="Temel Depo Bilgileri"
              description="Depoya ait kayıtlı temel bilgiler."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard label="Depo Adı" value={warehouse.name} />
              <InfoCard label="Depo Kodu" value={warehouse.code} />
              <InfoCard label="Depo Türü" value={warehouse.type ?? "-"} />
              <InfoCard label="Durum" value={statusLabel} />

              <div className="md:col-span-2 rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Açıklama
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {warehouse.description || "Açıklama girilmemiş."}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={MapPin}
              color="bg-emerald-50 text-emerald-600"
              title="Konum Bilgileri"
              description="Depo lokasyon ve açık adres bilgileri."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard label="Şehir" value={warehouse.city ?? "-"} />
              <InfoCard label="İlçe" value={warehouse.district ?? "-"} />

              <div className="md:col-span-2 rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Açık Adres
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {warehouse.address || "Adres girilmemiş."}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Kapasite Kullanımı
                </h2>
                <p className="text-sm text-slate-500">
                  Depo doluluk oranı ve kapasite takibi.
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-200">
                {fillRate}% dolu
              </span>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="mb-3 flex justify-between text-sm">
                <span className="font-semibold text-slate-700">
                  Kullanılan Kapasite
                </span>
                <span className="font-bold text-slate-950">
                  {totalStock.toLocaleString("tr-TR")} /{" "}
                  {warehouse.capacity.toLocaleString("tr-TR")}
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full ${getFillColor(fillRate)}`}
                  style={{ width: `${fillRate}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Package}
              color="bg-blue-50 text-blue-600"
              title="Depodaki Ürünler"
              description="Bu depoda kayıtlı ürün ve miktarları."
            />

            <div className="space-y-3">
              {warehouse.stocks.length === 0 ? (
                <EmptyText text="Bu depoda henüz ürün stoğu yok." />
              ) : (
                warehouse.stocks.map((stock) => (
                  <Link
                    key={stock.id}
                    href={`/products/${stock.product.id}`}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 hover:bg-slate-50"
                  >
                    <div>
                      <p className="font-bold text-slate-950">
                        {stock.product.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        {stock.product.sku}
                      </p>
                    </div>
                    <p className="font-black text-slate-950">
                      {stock.quantity} {stock.product.unit}
                    </p>
                  </Link>
                ))
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Activity}
              color="bg-orange-50 text-orange-600"
              title="Son Operasyonlar"
              description="Bu depoda gerçekleşen son stok hareketleri."
            />

            <div className="space-y-3">
              {warehouse.movements.length === 0 ? (
                <EmptyText text="Bu depoda henüz stok hareketi yok." />
              ) : (
                warehouse.movements.slice(0, 5).map((movement) => {
                  const Icon =
                    movement.type === "IN" ? ArrowDownToLine : ArrowUpFromLine;

                  return (
                    <div
                      key={movement.id}
                      className="rounded-2xl border border-slate-200 p-4"
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                        <div className="flex gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              movement.type === "IN"
                                ? "bg-emerald-50 text-emerald-600"
                                : "bg-red-50 text-red-600"
                            }`}
                          >
                            <Icon size={18} />
                          </div>

                          <div>
                            <p className="font-bold text-slate-950">
                              {getMovementTitle(movement.type)}
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                              {movement.product.name} için {movement.quantity}{" "}
                              {movement.product.unit}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm font-semibold text-slate-400">
                          {formatDate(movement.createdAt)}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex min-h-[250px] items-center justify-center rounded-3xl bg-slate-100">
              <Warehouse size={76} className="text-slate-300" />
            </div>

            <div className="mt-5">
              <h2 className="text-lg font-bold text-slate-950">
                {warehouse.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {(warehouse.city ?? "-") + " / " + (warehouse.district ?? "-")}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={UserRound}
              color="bg-violet-50 text-violet-600"
              title="Sorumlu Kişi"
              description="Depodan sorumlu personel bilgileri."
            />

            <div className="space-y-3">
              <InfoCard label="Ad Soyad" value={warehouse.manager ?? "-"} />
              <InfoCard label="Telefon" value={warehouse.phone ?? "-"} />
              <InfoCard label="E-posta" value={warehouse.email ?? "-"} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Hızlı Bilgiler</h2>

            <div className="mt-5 space-y-3">
              <QuickInfo icon={Warehouse} label="Depo Kodu" value={warehouse.code} />
              <QuickInfo icon={MapPin} label="Konum" value={warehouse.city ?? "-"} />
              <QuickInfo icon={Phone} label="İletişim" value={warehouse.phone ?? "-"} />
              <QuickInfo icon={ShieldCheck} label="Durum" value={statusLabel} />
            </div>
          </div>

          <div
            className={`rounded-3xl border p-5 ${
              warehouse.status === "ACTIVE"
                ? "border-emerald-200 bg-emerald-50"
                : "border-red-200 bg-red-50"
            }`}
          >
            <div className="flex gap-3">
              <ShieldCheck
                className={`mt-0.5 ${
                  warehouse.status === "ACTIVE"
                    ? "text-emerald-600"
                    : "text-red-600"
                }`}
                size={22}
              />
              <div>
                <h3
                  className={`font-bold ${
                    warehouse.status === "ACTIVE"
                      ? "text-emerald-900"
                      : "text-red-900"
                  }`}
                >
                  {statusLabel} depo
                </h3>
                <p
                  className={`mt-2 text-sm leading-6 ${
                    warehouse.status === "ACTIVE"
                      ? "text-emerald-800"
                      : "text-red-800"
                  }`}
                >
                  {warehouse.status === "ACTIVE"
                    ? "Bu depo stok giriş ve çıkış işlemlerinde aktif olarak kullanılabilir."
                    : "Bu depo pasif durumda. Stok işlemlerinde kullanımını kontrol edin."}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  color,
  title,
  description,
}: {
  icon: React.ElementType;
  color: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}
      >
        <Icon size={21} />
      </div>
      <div>
        <h2 className="text-lg font-bold text-slate-950">{title}</h2>
        <p className="text-sm text-slate-500">{description}</p>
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
      <p className="mt-2 break-words font-bold text-slate-900">{value}</p>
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
      <h3 className="mt-1 text-xl font-bold text-slate-950">{value}</h3>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function QuickInfo({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="truncate text-sm font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function EmptyText({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center text-sm font-medium text-slate-500">
      {text}
    </div>
  );
}