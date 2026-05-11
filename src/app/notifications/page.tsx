import Link from "next/link";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Clock3,
  Filter,
  Package,
  Search,
  Settings,
  ShieldAlert,
  Trash2,
  Warehouse,
} from "lucide-react";

const notifications = [
  {
    id: 1,
    title: "Kritik stok uyarısı",
    message: "Makita Taşlama Diski minimum stok seviyesinin altına düştü.",
    type: "Kritik",
    module: "Stok",
    date: "Bugün 09:18",
    status: "Okunmadı",
  },
  {
    id: 2,
    title: "Transfer tamamlandı",
    message: "TRF-2026-0001 numaralı transfer başarıyla tamamlandı.",
    type: "Başarılı",
    module: "Transfer",
    date: "Bugün 11:20",
    status: "Okundu",
  },
  {
    id: 3,
    title: "Depo kapasitesi yükseldi",
    message: "Merkez Depo doluluk oranı %72 seviyesine ulaştı.",
    type: "Uyarı",
    module: "Depo",
    date: "Dün 16:42",
    status: "Okunmadı",
  },
];

function getTypeClass(type: string) {
  if (type === "Kritik") return "bg-red-50 text-red-700 ring-red-200";
  if (type === "Uyarı") return "bg-orange-50 text-orange-700 ring-orange-200";
  return "bg-emerald-50 text-emerald-700 ring-emerald-200";
}

function getTypeIcon(type: string) {
  if (type === "Kritik") return ShieldAlert;
  if (type === "Uyarı") return AlertTriangle;
  return CheckCircle2;
}

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Bildirim Merkezi</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Bildirimler
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Kritik stok, transfer, depo kapasitesi ve sistem uyarılarını takip
            edin.
          </p>
        </div>

        <Link
          href="/settings"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          <Settings size={18} />
          Bildirim Ayarları
        </Link>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <SummaryCard
          icon={Bell}
          title="Toplam"
          value="48"
          description="Tüm bildirimler"
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={ShieldAlert}
          title="Kritik"
          value="12"
          description="Acil aksiyon"
          color="bg-red-50 text-red-600"
        />
        <SummaryCard
          icon={Clock3}
          title="Okunmadı"
          value="18"
          description="Bekleyen bildirim"
          color="bg-orange-50 text-orange-600"
        />
        <SummaryCard
          icon={CheckCircle2}
          title="Okundu"
          value="30"
          description="Tamamlanan"
          color="bg-emerald-50 text-emerald-600"
        />
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4">
            <Search size={18} className="text-slate-400" />
            <input
              placeholder="Bildirim başlığı veya açıklama ara..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Türler</option>
            <option>Kritik</option>
            <option>Uyarı</option>
            <option>Başarılı</option>
          </select>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Durumlar</option>
            <option>Okundu</option>
            <option>Okunmadı</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">
            <Filter size={18} />
            Filtrele
          </button>
        </div>
      </section>

      <section className="space-y-4">
        {notifications.map((notification) => {
          const Icon = getTypeIcon(notification.type);

          return (
            <div
              key={notification.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${getTypeClass(
                      notification.type
                    )}`}
                  >
                    <Icon size={22} />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-slate-950">
                        {notification.title}
                      </h3>

                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getTypeClass(
                          notification.type
                        )}`}
                      >
                        {notification.type}
                      </span>

                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
                          notification.status === "Okunmadı"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {notification.status}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {notification.message}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-400">
                      <span>{notification.module}</span>
                      <span>•</span>
                      <span>{notification.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 lg:justify-end">
                  <button className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                    Okundu Yap
                  </button>

                  <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 text-red-500 hover:bg-red-50">
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <InfoBox
          icon={Package}
          title="Ürün bildirimleri"
          description="Kritik stok ve minimum limit uyarıları burada listelenir."
        />
        <InfoBox
          icon={Warehouse}
          title="Depo bildirimleri"
          description="Doluluk oranı, transfer ve kapasite uyarıları takip edilir."
        />
        <InfoBox
          icon={Bell}
          title="Sistem bildirimleri"
          description="Genel operasyon ve panel bildirimleri bu alana düşer."
        />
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

function InfoBox({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <Icon size={21} />
      </div>
      <h3 className="mt-4 font-bold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}