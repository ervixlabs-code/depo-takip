import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRightLeft,
  Boxes,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Edit,
  FileText,
  Package,
  Truck,
  UserRound,
  Warehouse,
  XCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type TransferStatus = "PENDING" | "COMPLETED" | "CANCELLED";

type Transfer = {
  id: string;
  code: string;
  quantity: number;
  unit: string;
  status: TransferStatus;
  fromLocation?: string | null;
  toLocation?: string | null;
  responsible?: string | null;
  documentNo?: string | null;
  transferDate?: string | null;
  note?: string | null;
  createdAt: string;
  updatedAt: string;
  completedAt?: string | null;
  cancelledAt?: string | null;
  product: {
    id: string;
    name: string;
    sku: string;
    barcode?: string | null;
    category?: string | null;
  };
  fromWarehouse: {
    id: string;
    name: string;
    code: string;
  };
  toWarehouse: {
    id: string;
    name: string;
    code: string;
  };
};

async function getTransfer(id: string): Promise<Transfer> {
  const res = await fetch(`${API_URL}/transfers/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) notFound();

  if (!res.ok) {
    throw new Error("Transfer detayı alınamadı.");
  }

  return res.json();
}

function getStatusLabel(status: TransferStatus) {
  if (status === "COMPLETED") return "Tamamlandı";
  if (status === "PENDING") return "Beklemede";
  return "İptal";
}

function getStatusClass(status: TransferStatus) {
  if (status === "COMPLETED") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  if (status === "PENDING") {
    return "bg-orange-50 text-orange-700 ring-orange-200";
  }

  return "bg-red-50 text-red-700 ring-red-200";
}

function getStatusIcon(status: TransferStatus) {
  if (status === "COMPLETED") return CheckCircle2;
  if (status === "PENDING") return Clock3;
  return XCircle;
}

function formatDate(date?: string | null) {
  if (!date) return "-";

  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function buildTimeline(transfer: Transfer) {
  const timeline = [
    {
      id: "created",
      title: "Transfer oluşturuldu",
      description: "Transfer kaydı sistemde oluşturuldu.",
      date: transfer.createdAt,
    },
  ];

  if (transfer.status === "COMPLETED") {
    timeline.push(
      {
        id: "out",
        title: "Kaynak depodan çıkış yapıldı",
        description: `${transfer.fromWarehouse.name} stoğundan ${transfer.quantity} ${transfer.unit} düşüldü.`,
        date: transfer.completedAt ?? transfer.updatedAt,
      },
      {
        id: "in",
        title: "Hedef depoya giriş yapıldı",
        description: `${transfer.toWarehouse.name} stoğuna ${transfer.quantity} ${transfer.unit} eklendi.`,
        date: transfer.completedAt ?? transfer.updatedAt,
      }
    );
  }

  if (transfer.status === "CANCELLED") {
    timeline.push({
      id: "cancelled",
      title: "Transfer iptal edildi",
      description: "Transfer işlemi iptal edildi.",
      date: transfer.cancelledAt ?? transfer.updatedAt,
    });
  }

  return timeline;
}

export default async function TransferDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const transfer = await getTransfer(id);

  const StatusIcon = getStatusIcon(transfer.status);
  const statusLabel = getStatusLabel(transfer.status);
  const timeline = buildTimeline(transfer);

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href="/transfers"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Transferlere Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Transfer Detayı</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {transfer.code}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Transfer rotasını, ürün bilgilerini ve işlem geçmişini görüntüleyin.
          </p>
        </div>

        {transfer.status !== "COMPLETED" && (
          <Link
            href={`/transfers/${transfer.id}/edit`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Edit size={18} />
            Transferi Düzenle
          </Link>
        )}
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <SummaryCard
          icon={Package}
          title="Ürün"
          value={transfer.product.name}
          description={transfer.product.sku}
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={Boxes}
          title="Miktar"
          value={`${transfer.quantity} ${transfer.unit}`}
          description="Transfer miktarı"
          color="bg-violet-50 text-violet-600"
        />
        <SummaryCard
          icon={CalendarDays}
          title="Tarih"
          value={formatDate(transfer.transferDate ?? transfer.createdAt)}
          description="Transfer tarihi"
          color="bg-orange-50 text-orange-600"
        />
        <SummaryCard
          icon={Truck}
          title="Durum"
          value={statusLabel}
          description="Transfer durumu"
          color="bg-emerald-50 text-emerald-600"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={ArrowRightLeft}
              color="bg-blue-50 text-blue-600"
              title="Transfer Rotası"
              description="Kaynak ve hedef depo bilgileri."
            />

            <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <RouteCard
                title="Kaynak Depo"
                warehouse={transfer.fromWarehouse.name}
                location={transfer.fromLocation || "-"}
              />

              <div className="flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <ArrowRightLeft size={22} />
                </div>
              </div>

              <RouteCard
                title="Hedef Depo"
                warehouse={transfer.toWarehouse.name}
                location={transfer.toLocation || "-"}
              />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Package}
              color="bg-violet-50 text-violet-600"
              title="Ürün Bilgileri"
              description="Transfer edilen ürüne ait bilgiler."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard label="Ürün Adı" value={transfer.product.name} />
              <InfoCard label="SKU" value={transfer.product.sku} />
              <InfoCard label="Barkod" value={transfer.product.barcode || "-"} />
              <InfoCard label="Kategori" value={transfer.product.category || "-"} />
              <InfoCard
                label="Miktar"
                value={`${transfer.quantity} ${transfer.unit}`}
              />
              <InfoCard label="Belge No" value={transfer.documentNo || "-"} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Clock3}
              color="bg-orange-50 text-orange-600"
              title="Transfer Geçmişi"
              description="Transferin işlem adımları."
            />

            <div className="space-y-3">
              {timeline.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <p className="font-bold text-slate-950">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {item.description}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-slate-400">
                      {formatDate(item.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Transfer Durumu
            </h2>

            <div className="mt-5 flex items-center gap-3 rounded-3xl bg-slate-50 p-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <StatusIcon size={28} />
              </div>

              <div>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                    transfer.status
                  )}`}
                >
                  <StatusIcon size={14} />
                  {statusLabel}
                </span>
                <p className="mt-2 text-sm text-slate-500">
                  Transfer işlem durumu
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={UserRound}
              color="bg-blue-50 text-blue-600"
              title="Sorumlu"
              description="Transferden sorumlu kişi."
            />

            <InfoCard label="Ad Soyad" value={transfer.responsible || "-"} />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={FileText}
              color="bg-emerald-50 text-emerald-600"
              title="Not"
              description="Transfer açıklaması."
            />

            <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              {transfer.note || "Not girilmemiş."}
            </p>
          </div>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
            <h3 className="font-bold text-blue-900">Operasyon bilgisi</h3>
            <p className="mt-2 text-sm leading-6 text-blue-800">
              Tamamlanan transferlerde kaynak depo stoğu azalır, hedef depo stoğu
              artar. Bekleyen transferlerde stok kesinleşmiş kabul edilmez.
            </p>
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
      <h3 className="mt-1 truncate text-xl font-bold text-slate-950">
        {value}
      </h3>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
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

function RouteCard({
  title,
  warehouse,
  location,
}: {
  title: string;
  warehouse: string;
  location: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
        <Warehouse size={22} />
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-1 text-lg font-bold text-slate-950">{warehouse}</h3>
      <p className="mt-1 text-sm text-slate-500">{location}</p>
    </div>
  );
}