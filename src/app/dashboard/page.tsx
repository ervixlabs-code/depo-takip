import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  Boxes,
  Package,
  Repeat,
  Warehouse,
} from "lucide-react";

const stats = [
  {
    title: "Toplam Ürün",
    value: "1.284",
    change: "+12%",
    icon: Package,
    color: "bg-blue-600",
  },
  {
    title: "Toplam Depo",
    value: "8",
    change: "+2 yeni",
    icon: Warehouse,
    color: "bg-violet-600",
  },
  {
    title: "Toplam Stok",
    value: "42.730",
    change: "+8.4%",
    icon: Boxes,
    color: "bg-emerald-600",
  },
  {
    title: "Kritik Stok",
    value: "23",
    change: "Acil kontrol",
    icon: AlertTriangle,
    color: "bg-orange-500",
  },
];

const movements = [
  {
    product: "Bosch Matkap Ucu Seti",
    type: "Stok Giriş",
    warehouse: "Merkez Depo",
    quantity: "+120",
    date: "Bugün 10:42",
    status: "success",
  },
  {
    product: "Makita Taşlama Diski",
    type: "Stok Çıkış",
    warehouse: "Şube Depo",
    quantity: "-34",
    date: "Bugün 09:18",
    status: "danger",
  },
  {
    product: "Koruyucu Eldiven",
    type: "Transfer",
    warehouse: "Merkez → Anadolu",
    quantity: "80",
    date: "Dün 17:05",
    status: "info",
  },
  {
    product: "Kaynak Maskesi",
    type: "Stok Giriş",
    warehouse: "Merkez Depo",
    quantity: "+45",
    date: "Dün 15:22",
    status: "success",
  },
];

const criticalStocks = [
  { name: "Makita Taşlama Diski", stock: 6, limit: 25 },
  { name: "Kaynak Maskesi", stock: 3, limit: 15 },
  { name: "Koruyucu Gözlük", stock: 8, limit: 30 },
  { name: "Endüstriyel Eldiven", stock: 12, limit: 40 },
];

const quickActions = [
  { title: "Stok Girişi Yap", icon: ArrowDownToLine, href: "/stock-in" },
  { title: "Stok Çıkışı Yap", icon: ArrowUpFromLine, href: "/stock-out" },
  { title: "Transfer Oluştur", icon: Repeat, href: "/transfers" },
  { title: "Ürün Ekle", icon: Package, href: "/products" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 p-6 text-white shadow-xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-sm font-medium text-blue-200">
              Hoş geldin, Admin
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Depo operasyonlarına genel bakış
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
              Ürün stoklarını, depo hareketlerini, kritik seviyeleri ve günlük
              operasyonları tek panelden takip edin.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
            <p className="text-sm text-slate-300">Bugünkü Hareket</p>
            <p className="mt-1 text-3xl font-bold">186</p>
            <p className="mt-1 text-xs text-emerald-300">
              Dün ile karşılaştırıldığında +18%
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold text-slate-950">
                    {item.value}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-slate-400">
                    {item.change}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.color} text-white`}
                >
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-950">
                Son Stok Hareketleri
              </h3>
              <p className="text-sm text-slate-500">
                En son gerçekleşen giriş, çıkış ve transfer işlemleri
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Ürün</th>
                  <th className="px-4 py-3">İşlem</th>
                  <th className="px-4 py-3">Depo</th>
                  <th className="px-4 py-3">Adet</th>
                  <th className="px-4 py-3">Tarih</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {movements.map((item) => (
                  <tr key={`${item.product}-${item.date}`}>
                    <td className="px-4 py-4 font-semibold text-slate-900">
                      {item.product}
                    </td>
                    <td className="px-4 py-4 text-slate-600">{item.type}</td>
                    <td className="px-4 py-4 text-slate-600">
                      {item.warehouse}
                    </td>
                    <td
                      className={`px-4 py-4 font-bold ${
                        item.status === "success"
                          ? "text-emerald-600"
                          : item.status === "danger"
                            ? "text-red-600"
                            : "text-blue-600"
                      }`}
                    >
                      {item.quantity}
                    </td>
                    <td className="px-4 py-4 text-slate-500">{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h3 className="text-lg font-bold text-slate-950">
              Kritik Stok Uyarıları
            </h3>
            <p className="text-sm text-slate-500">
              Minimum stok seviyesinin altındaki ürünler
            </p>
          </div>

          <div className="space-y-4">
            {criticalStocks.map((item) => {
              const percent = Math.min((item.stock / item.limit) * 100, 100);

              return (
                <div
                  key={item.name}
                  className="rounded-2xl border border-orange-100 bg-orange-50/60 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        Limit: {item.limit} adet
                      </p>
                    </div>

                    <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                      {item.stock} kaldı
                    </span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-orange-100">
                    <div
                      className="h-full rounded-full bg-orange-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-950">Hızlı İşlemler</h3>
          <p className="text-sm text-slate-500">
            Günlük operasyonlar için sık kullanılan aksiyonlar
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={22} />
                </div>

                <p className="mt-4 font-bold text-slate-900">{item.title}</p>
                <p className="mt-1 text-sm text-slate-500">
                  İşlem ekranına git
                </p>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}