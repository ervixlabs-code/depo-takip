import Link from "next/link";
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

const transfer = {
  id: 1,
  code: "TRF-2026-0001",
  product: "Bosch Matkap Ucu Seti",
  sku: "SKU-10024",
  barcode: "86900010024",
  category: "El Aletleri",
  fromWarehouse: "Merkez Depo",
  toWarehouse: "Anadolu Depo",
  fromLocation: "A-12 / Raf 3",
  toLocation: "B-04 / Raf 1",
  quantity: 80,
  unit: "Adet",
  status: "Tamamlandı",
  date: "2026-05-11",
  responsible: "Ahmet Yılmaz",
  documentNo: "TRF-2026-0001",
  note: "Anadolu Depo stok ihtiyacı için merkez depodan transfer yapıldı.",
};

const timeline = [
  {
    id: 1,
    title: "Transfer oluşturuldu",
    description: "Transfer kaydı sistemde oluşturuldu.",
    date: "Bugün 09:30",
  },
  {
    id: 2,
    title: "Kaynak depodan çıkış yapıldı",
    description: "Merkez Depo stoğundan 80 adet düşüldü.",
    date: "Bugün 10:10",
  },
  {
    id: 3,
    title: "Hedef depoya giriş yapıldı",
    description: "Anadolu Depo stoğuna 80 adet eklendi.",
    date: "Bugün 11:20",
  },
];

function getStatusClass(status: string) {
  if (status === "Tamamlandı") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  if (status === "Beklemede") {
    return "bg-orange-50 text-orange-700 ring-orange-200";
  }

  return "bg-red-50 text-red-700 ring-red-200";
}

function getStatusIcon(status: string) {
  if (status === "Tamamlandı") return CheckCircle2;
  if (status === "Beklemede") return Clock3;
  return XCircle;
}

export default function TransferDetailPage() {
  const StatusIcon = getStatusIcon(transfer.status);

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

        <Link
          href={`/transfers/${transfer.id}/edit`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Edit size={18} />
          Transferi Düzenle
        </Link>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <SummaryCard
          icon={Package}
          title="Ürün"
          value={transfer.product}
          description={transfer.sku}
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
          value={transfer.date}
          description="Transfer tarihi"
          color="bg-orange-50 text-orange-600"
        />
        <SummaryCard
          icon={Truck}
          title="Durum"
          value={transfer.status}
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
                warehouse={transfer.fromWarehouse}
                location={transfer.fromLocation}
              />

              <div className="flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <ArrowRightLeft size={22} />
                </div>
              </div>

              <RouteCard
                title="Hedef Depo"
                warehouse={transfer.toWarehouse}
                location={transfer.toLocation}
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
              <InfoCard label="Ürün Adı" value={transfer.product} />
              <InfoCard label="SKU" value={transfer.sku} />
              <InfoCard label="Barkod" value={transfer.barcode} />
              <InfoCard label="Kategori" value={transfer.category} />
              <InfoCard label="Miktar" value={`${transfer.quantity} ${transfer.unit}`} />
              <InfoCard label="Belge No" value={transfer.documentNo} />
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
                      {item.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Transfer Durumu</h2>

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
                  {transfer.status}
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

            <InfoCard label="Ad Soyad" value={transfer.responsible} />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={FileText}
              color="bg-emerald-50 text-emerald-600"
              title="Not"
              description="Transfer açıklaması."
            />

            <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              {transfer.note}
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
      <h3 className="mt-1 truncate text-xl font-bold text-slate-950">{value}</h3>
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
      <p className="mt-2 font-bold text-slate-900">{value}</p>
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