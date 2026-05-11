import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRightLeft,
  ArrowUpFromLine,
  CalendarDays,
  CheckCircle2,
  FileText,
  Package,
  UserRound,
  Warehouse,
} from "lucide-react";

const movement = {
  id: 1,
  type: "Stok Giriş",
  product: "Bosch Matkap Ucu Seti",
  sku: "SKU-10024",
  barcode: "86900010024",
  category: "El Aletleri",
  warehouse: "Merkez Depo",
  location: "A-12 / Raf 3",
  quantity: "+120",
  unit: "Adet",
  documentNo: "IRS-2026-0001",
  responsible: "Ahmet Yılmaz",
  supplier: "ABC Tedarik Ltd.",
  date: "2026-05-11",
  time: "10:42",
  status: "Tamamlandı",
  note: "Satın alma sonrası merkeze stok girişi yapıldı.",
};

function getTypeIcon(type: string) {
  if (type === "Stok Giriş") return ArrowDownToLine;
  if (type === "Stok Çıkış") return ArrowUpFromLine;
  return ArrowRightLeft;
}

function getTypeClass(type: string) {
  if (type === "Stok Giriş") return "bg-emerald-50 text-emerald-600";
  if (type === "Stok Çıkış") return "bg-red-50 text-red-600";
  return "bg-blue-50 text-blue-600";
}

function getQuantityClass(quantity: string) {
  if (quantity.startsWith("+")) return "text-emerald-600";
  if (quantity.startsWith("-")) return "text-red-600";
  return "text-blue-600";
}

export default function MovementDetailPage() {
  const TypeIcon = getTypeIcon(movement.type);

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href="/movements"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Hareketlere Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">
            Stok Hareket Detayı
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {movement.documentNo}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            İşlem tipi, ürün, depo, belge ve sorumlu bilgilerini görüntüleyin.
          </p>
        </div>

        <span
          className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold ${getTypeClass(
            movement.type
          )}`}
        >
          <TypeIcon size={18} />
          {movement.type}
        </span>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <SummaryCard
          icon={Package}
          title="Ürün"
          value={movement.product}
          description={movement.sku}
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={Warehouse}
          title="Depo"
          value={movement.warehouse}
          description={movement.location}
          color="bg-violet-50 text-violet-600"
        />
        <SummaryCard
          icon={CalendarDays}
          title="Tarih"
          value={movement.date}
          description={movement.time}
          color="bg-orange-50 text-orange-600"
        />
        <SummaryCard
          icon={CheckCircle2}
          title="Durum"
          value={movement.status}
          description="İşlem durumu"
          color="bg-emerald-50 text-emerald-600"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={TypeIcon}
              color={getTypeClass(movement.type)}
              title="İşlem Özeti"
              description="Stok hareketinin ana operasyon bilgileri."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard label="İşlem Tipi" value={movement.type} />
              <InfoCard
                label="Miktar"
                value={`${movement.quantity} ${movement.unit}`}
                valueClassName={getQuantityClass(movement.quantity)}
              />
              <InfoCard label="Belge No" value={movement.documentNo} />
              <InfoCard label="Durum" value={movement.status} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Package}
              color="bg-blue-50 text-blue-600"
              title="Ürün Bilgileri"
              description="Harekete konu olan ürünün kayıt bilgileri."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard label="Ürün Adı" value={movement.product} />
              <InfoCard label="SKU" value={movement.sku} />
              <InfoCard label="Barkod" value={movement.barcode} />
              <InfoCard label="Kategori" value={movement.category} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Warehouse}
              color="bg-violet-50 text-violet-600"
              title="Depo Bilgileri"
              description="İşlemin gerçekleştiği depo ve lokasyon bilgileri."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard label="Depo" value={movement.warehouse} />
              <InfoCard label="Raf / Lokasyon" value={movement.location} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={FileText}
              color="bg-orange-50 text-orange-600"
              title="Açıklama"
              description="Hareket için girilen operasyon notu."
            />

            <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              {movement.note}
            </p>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Hareket Kartı
            </h2>

            <div className="mt-5 flex min-h-[230px] flex-col items-center justify-center rounded-3xl bg-slate-50 p-6 text-center">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ${getTypeClass(
                  movement.type
                )}`}
              >
                <TypeIcon size={30} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                {movement.type}
              </p>
              <p
                className={`mt-1 text-3xl font-black ${getQuantityClass(
                  movement.quantity
                )}`}
              >
                {movement.quantity}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={UserRound}
              color="bg-blue-50 text-blue-600"
              title="Sorumlu"
              description="İşlemi yapan veya onaylayan kişi."
            />

            <div className="space-y-3">
              <InfoCard label="Ad Soyad" value={movement.responsible} />
              <InfoCard label="Tedarikçi" value={movement.supplier} />
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
            <h3 className="font-bold text-emerald-900">Kayıt tamamlandı</h3>
            <p className="mt-2 text-sm leading-6 text-emerald-800">
              Bu stok hareketi tamamlanmış olarak kaydedildi ve ilgili ürün
              stoğuna yansıtıldı.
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

function InfoCard({
  label,
  value,
  valueClassName = "text-slate-900",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className={`mt-2 font-bold ${valueClassName}`}>{value}</p>
    </div>
  );
}