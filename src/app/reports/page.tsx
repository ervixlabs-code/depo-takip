import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowRightLeft,
  ArrowUpFromLine,
  BarChart3,
  Boxes,
  Download,
  Filter,
  Package,
  Warehouse,
} from "lucide-react";

const topOutboundProducts = [
  { name: "Makita Taşlama Diski", count: 342, warehouse: "Şube Depo" },
  { name: "Koruyucu Eldiven", count: 280, warehouse: "Anadolu Depo" },
  { name: "Bosch Matkap Ucu Seti", count: 186, warehouse: "Merkez Depo" },
];

const criticalProducts = [
  { name: "Kaynak Maskesi", stock: 3, limit: 15 },
  { name: "Makita Taşlama Diski", stock: 6, limit: 25 },
  { name: "Endüstriyel Gözlük", stock: 18, limit: 30 },
];

const warehouseRates = [
  { name: "Merkez Depo", rate: 72 },
  { name: "Anadolu Depo", rate: 45 },
  { name: "Şube Depo", rate: 21 },
];

function getRateColor(rate: number) {
  if (rate >= 70) return "bg-emerald-500";
  if (rate >= 40) return "bg-orange-500";
  return "bg-red-500";
}

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Analitik & Raporlar</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">Raporlar</h1>
          <p className="mt-1 text-sm text-slate-500">
            Depo operasyonlarını, stok giriş-çıkışlarını, kritik ürünleri ve
            depo doluluk oranlarını analiz edin.
          </p>
        </div>

        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
          <Download size={18} />
          Rapor İndir
        </button>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-3 lg:grid-cols-[220px_220px_220px_auto]">
          <input
            type="date"
            className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none"
          />

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Depolar</option>
            <option>Merkez Depo</option>
            <option>Anadolu Depo</option>
            <option>Şube Depo</option>
          </select>

          <select className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none">
            <option>Tüm Kategoriler</option>
            <option>El Aletleri</option>
            <option>Sarf Malzeme</option>
            <option>İş Güvenliği</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">
            <Filter size={18} />
            Filtrele
          </button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        <SummaryCard
          icon={Package}
          title="Toplam Ürün"
          value="1.284"
          description="+12%"
          color="bg-blue-50 text-blue-600"
        />
        <SummaryCard
          icon={Warehouse}
          title="Depo"
          value="8"
          description="Aktif depo"
          color="bg-violet-50 text-violet-600"
        />
        <SummaryCard
          icon={Boxes}
          title="Toplam Stok"
          value="42.730"
          description="Adet"
          color="bg-emerald-50 text-emerald-600"
        />
        <SummaryCard
          icon={AlertTriangle}
          title="Kritik"
          value="23"
          description="Ürün"
          color="bg-red-50 text-red-600"
        />
        <SummaryCard
          icon={ArrowDownToLine}
          title="Giriş"
          value="342"
          description="Bu ay"
          color="bg-emerald-50 text-emerald-600"
        />
        <SummaryCard
          icon={ArrowUpFromLine}
          title="Çıkış"
          value="218"
          description="Bu ay"
          color="bg-orange-50 text-orange-600"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-950">
                Son 30 Gün Stok Hareketleri
              </h2>
              <p className="text-sm text-slate-500">
                Giriş, çıkış ve transfer operasyonlarının genel akışı.
              </p>
            </div>

            <BarChart3 size={24} className="text-blue-600" />
          </div>

          <div className="flex h-[300px] items-end gap-3 rounded-3xl bg-slate-50 p-5">
            {[40, 64, 52, 78, 45, 88, 66, 72, 58, 92, 70, 84].map(
              (height, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-xl bg-blue-600"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[10px] font-semibold text-slate-400">
                    {index + 1}
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              İşlem Dağılımı
            </h2>

            <div className="mt-5 space-y-4">
              <ReportRate label="Stok Giriş" value="342" percent={48} color="bg-emerald-500" />
              <ReportRate label="Stok Çıkış" value="218" percent={32} color="bg-orange-500" />
              <ReportRate label="Transfer" value="128" percent={20} color="bg-blue-500" />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Depo Dolulukları
            </h2>

            <div className="mt-5 space-y-4">
              {warehouseRates.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">{item.name}</span>
                    <span className="font-bold text-slate-900">{item.rate}%</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${getRateColor(item.rate)}`}
                      style={{ width: `${item.rate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-950">
            En Çok Çıkış Yapılan Ürünler
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Bu ay en fazla stok çıkışı yapılan ürünler.
          </p>

          <div className="mt-5 space-y-3">
            {topOutboundProducts.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.warehouse}</p>
                  </div>
                </div>

                <p className="font-black text-orange-600">{item.count}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-red-100 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-950">
            Kritik Stok Raporu
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Minimum limitin altına düşen ürünler.
          </p>

          <div className="mt-5 space-y-3">
            {criticalProducts.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-red-100 bg-red-50 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      Limit: {item.limit} adet
                    </p>
                  </div>

                  <p className="font-black text-red-600">{item.stock} kaldı</p>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-red-100">
                  <div
                    className="h-full rounded-full bg-red-500"
                    style={{
                      width: `${Math.min((item.stock / item.limit) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-bold text-blue-950">Raporlama notu</h3>
            <p className="mt-1 text-sm text-blue-800">
              Backend bağlandığında bu sayfa tarih, depo ve kategori filtrelerine
              göre dinamik veriyle beslenecek.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            <ArrowRightLeft size={17} />
            Operasyon özeti hazır
          </div>
        </div>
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
      <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}>
        <Icon size={21} />
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-1 text-2xl font-bold text-slate-950">{value}</h3>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function ReportRate({
  label,
  value,
  percent,
  color,
}: {
  label: string;
  value: string;
  percent: number;
  color: string;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-semibold text-slate-700">{label}</span>
        <span className="font-bold text-slate-900">{value}</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}