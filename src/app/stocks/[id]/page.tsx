import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowDownToLine,
  ArrowLeft,
  ArrowUpFromLine,
  Boxes,
  CalendarDays,
  Eye,
  Package,
  ShieldAlert,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type StockDetail = {
  id: string;
  quantity: number;
  minStock: number;
  unit: string;
  updatedAt: string;

  product: {
    id: string;
    name: string;
    sku: string;
    barcode?: string | null;
    category?: string | null;
    purchasePrice?: string | null;
    salePrice?: string | null;
  };

  warehouse: {
    id: string;
    name: string;
    code: string;
    city?: string | null;
  };

  movements: {
    id: string;
    type: "IN" | "OUT";
    quantity: number;
    previousQuantity: number;
    nextQuantity: number;
    createdAt: string;
  }[];
};

async function getStock(id: string): Promise<StockDetail> {
  const res = await fetch(`${API_URL}/warehouse-stocks/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Stok detayı alınamadı.");
  }

  return res.json();
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function getStatus(quantity: number, minStock: number) {
  if (quantity <= minStock) return "Kritik";
  if (quantity <= minStock * 2) return "Azalıyor";
  return "Yeterli";
}

function getStatusClass(status: string) {
  if (status === "Yeterli")
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";

  if (status === "Azalıyor")
    return "bg-orange-50 text-orange-700 ring-orange-200";

  return "bg-red-50 text-red-700 ring-red-200";
}

export default async function StockDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const stock = await getStock(id);

  const status = getStatus(stock.quantity, stock.minStock);

  const percent = Math.min(
    (stock.quantity / stock.minStock) * 100,
    100
  );

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href="/stocks"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Stoklara Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">
            Stok Detayı
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {stock.product.name}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Ürün stok seviyeleri ve son operasyon hareketleri.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/stock-out?productId=${stock.product.id}&warehouseId=${stock.warehouse.id}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-4 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <ArrowUpFromLine size={18} />
            Stok Çıkış
          </Link>

          <Link
            href={`/stock-in?productId=${stock.product.id}&warehouseId=${stock.warehouse.id}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <ArrowDownToLine size={18} />
            Stok Giriş
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <SummaryCard
          icon={Boxes}
          title="Mevcut Stok"
          value={`${stock.quantity} ${stock.unit}`}
          description="Aktif stok"
          color="bg-blue-50 text-blue-600"
        />

        <SummaryCard
          icon={ShieldAlert}
          title="Minimum Limit"
          value={`${stock.minStock} ${stock.unit}`}
          description="Alt limit"
          color="bg-orange-50 text-orange-600"
        />

        <SummaryCard
          icon={AlertTriangle}
          title="Durum"
          value={status}
          description="Stok durumu"
          color="bg-red-50 text-red-600"
        />

        <SummaryCard
          icon={CalendarDays}
          title="Güncelleme"
          value={formatDate(stock.updatedAt)}
          description="Son işlem"
          color="bg-violet-50 text-violet-600"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Package size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Ürün Bilgileri
                </h2>

                <p className="text-sm text-slate-500">
                  Stoğa bağlı ürün detayları
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard label="Ürün Adı" value={stock.product.name} />
              <InfoCard label="SKU" value={stock.product.sku} />
              <InfoCard
                label="Barkod"
                value={stock.product.barcode || "-"}
              />
              <InfoCard
                label="Kategori"
                value={stock.product.category || "-"}
              />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Warehouse size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Depo Bilgileri
                </h2>

                <p className="text-sm text-slate-500">
                  Bu stoğun bağlı olduğu depo
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard label="Depo" value={stock.warehouse.name} />
              <InfoCard label="Depo Kodu" value={stock.warehouse.code} />
              <InfoCard
                label="Şehir"
                value={stock.warehouse.city || "-"}
              />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                <Activity size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Son Hareketler
                </h2>

                <p className="text-sm text-slate-500">
                  Son stok operasyon kayıtları
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {stock.movements.map((movement) => {
                const isIn = movement.type === "IN";

                return (
                  <div
                    key={movement.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          isIn
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {isIn ? (
                          <ArrowDownToLine size={18} />
                        ) : (
                          <ArrowUpFromLine size={18} />
                        )}
                      </div>

                      <div>
                        <p className="font-bold text-slate-950">
                          {isIn ? "Stok Giriş" : "Stok Çıkış"}
                        </p>

                        <p className="text-sm text-slate-500">
                          {movement.quantity} {stock.unit}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm font-medium text-slate-400">
                      {formatDate(movement.createdAt)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex min-h-[240px] items-center justify-center rounded-3xl bg-slate-100">
              <Package size={72} className="text-slate-300" />
            </div>

            <div className="mt-5">
              <h2 className="text-lg font-bold text-slate-950">
                {stock.product.name}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {stock.product.sku}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Stok Seviyesi
            </h2>

            <div className="mt-5">
              <div className="mb-3 flex justify-between text-sm">
                <span className="font-semibold text-slate-700">
                  Doluluk
                </span>

                <span className="font-black text-slate-950">
                  %{Math.round(percent)}
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full ${
                    status === "Yeterli"
                      ? "bg-emerald-500"
                      : status === "Azalıyor"
                      ? "bg-orange-500"
                      : "bg-red-500"
                  }`}
                  style={{
                    width: `${percent}%`,
                  }}
                />
              </div>
            </div>

            <div className="mt-5">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                  status
                )}`}
              >
                {status}
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Hızlı İşlemler
            </h2>

            <div className="mt-5 grid gap-3">
              <Link
                href={`/products/${stock.product.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Eye size={17} />
                Ürün Detayı
              </Link>

              <Link
                href={`/stock-in?productId=${stock.product.id}&warehouseId=${stock.warehouse.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
              >
                <ArrowDownToLine size={17} />
                Stok Giriş
              </Link>

              <Link
                href={`/stock-out?productId=${stock.product.id}&warehouseId=${stock.warehouse.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-red-100 px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-50"
              >
                <ArrowUpFromLine size={17} />
                Stok Çıkış
              </Link>
            </div>
          </div>
        </aside>
      </div>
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

      <p className="mt-4 text-sm font-medium text-slate-500">
        {title}
      </p>

      <h3 className="mt-1 text-xl font-bold text-slate-950">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
}

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-2 break-words font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}