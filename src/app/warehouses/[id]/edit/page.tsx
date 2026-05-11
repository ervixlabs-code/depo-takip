import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Save,
  ShieldCheck,
  Trash2,
  UserRound,
  Warehouse,
} from "lucide-react";

const warehouse = {
  id: 1,
  name: "Merkez Depo",
  code: "WH-001",
  type: "Merkez Depo",
  city: "İstanbul",
  district: "Başakşehir",
  address: "Başakşehir Mah. Depo Cad. No: 24 İstanbul",
  manager: "Ahmet Yılmaz",
  phone: "+90 532 000 00 00",
  email: "ahmet.yilmaz@mail.com",
  capacity: 25000,
  status: "Aktif",
  description:
    "Ana operasyon merkezi olarak kullanılan depo. Stok giriş, çıkış ve transfer süreçleri buradan yönetilir.",
};

export default function EditWarehousePage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href={`/warehouses/${warehouse.id}`}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Detaya Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Depo Düzenle</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {warehouse.name}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Depo bilgilerini, konumunu, sorumlu kişiyi ve kapasite bilgisini
            güncelleyin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-5 text-sm font-semibold text-red-600 transition hover:bg-red-50">
            <Trash2 size={18} />
            Depoyu Sil
          </button>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
            <Save size={18} />
            Değişiklikleri Kaydet
          </button>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Warehouse}
              color="bg-blue-50 text-blue-600"
              title="Temel Depo Bilgileri"
              description="Depo adı, depo kodu, türü ve açıklamasını düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Depo Adı">
                <input defaultValue={warehouse.name} className="input-style" />
              </Field>

              <Field label="Depo Kodu">
                <input defaultValue={warehouse.code} className="input-style" />
              </Field>

              <Field label="Depo Türü">
                <select defaultValue={warehouse.type} className="input-style">
                  <option>Merkez Depo</option>
                  <option>Şube Depo</option>
                  <option>Geçici Depo</option>
                  <option>İade Deposu</option>
                </select>
              </Field>

              <Field label="Durum">
                <select defaultValue={warehouse.status} className="input-style">
                  <option>Aktif</option>
                  <option>Pasif</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Açıklama">
                  <textarea
                    rows={4}
                    defaultValue={warehouse.description}
                    className="textarea-style"
                  />
                </Field>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={MapPin}
              color="bg-emerald-50 text-emerald-600"
              title="Konum Bilgileri"
              description="Şehir, ilçe ve açık adres bilgisini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Şehir">
                <select defaultValue={warehouse.city} className="input-style">
                  <option>İstanbul</option>
                  <option>Ankara</option>
                  <option>İzmir</option>
                  <option>Bursa</option>
                  <option>Kocaeli</option>
                </select>
              </Field>

              <Field label="İlçe">
                <input
                  defaultValue={warehouse.district}
                  className="input-style"
                />
              </Field>

              <div className="md:col-span-2">
                <Field label="Açık Adres">
                  <textarea
                    rows={4}
                    defaultValue={warehouse.address}
                    className="textarea-style"
                  />
                </Field>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={UserRound}
              color="bg-violet-50 text-violet-600"
              title="Sorumlu Kişi"
              description="Depodan sorumlu personel ve iletişim bilgilerini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Sorumlu Ad Soyad">
                <input
                  defaultValue={warehouse.manager}
                  className="input-style"
                />
              </Field>

              <Field label="Telefon">
                <input defaultValue={warehouse.phone} className="input-style" />
              </Field>

              <Field label="E-posta">
                <input
                  type="email"
                  defaultValue={warehouse.email}
                  className="input-style"
                />
              </Field>

              <Field label="Kapasite">
                <input
                  type="number"
                  defaultValue={warehouse.capacity}
                  className="input-style"
                />
              </Field>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Depo Özeti</h2>
            <p className="mt-1 text-sm text-slate-500">
              Düzenlenen depo kaydının kısa bilgileri.
            </p>

            <div className="mt-5 flex min-h-[230px] flex-col items-center justify-center rounded-3xl bg-slate-50 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <Building2 size={30} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                {warehouse.name}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {warehouse.city} / {warehouse.district}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Kayıt Özeti</h2>

            <div className="mt-5 space-y-3">
              <SummaryItem label="Depo Kodu" value={warehouse.code} />
              <SummaryItem label="Depo Türü" value={warehouse.type} />
              <SummaryItem label="Sorumlu" value={warehouse.manager} />
              <SummaryItem
                label="Kapasite"
                value={warehouse.capacity.toLocaleString()}
              />
              <SummaryItem label="Durum" value={warehouse.status} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Depo Durumu</h2>

            <div className="mt-5 space-y-3">
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-blue-200 bg-blue-50 p-4">
                <div>
                  <p className="font-bold text-slate-900">Aktif</p>
                  <p className="text-xs text-slate-500">
                    Depo stok işlemlerinde kullanılabilir.
                  </p>
                </div>
                <input
                  type="radio"
                  name="status-card"
                  defaultChecked={warehouse.status === "Aktif"}
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-bold text-slate-900">Pasif</p>
                  <p className="text-xs text-slate-500">
                    Depo geçici olarak işlem dışı bırakılır.
                  </p>
                </div>
                <input
                  type="radio"
                  name="status-card"
                  defaultChecked={warehouse.status === "Pasif"}
                />
              </label>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex gap-3">
              <ShieldCheck className="mt-0.5 text-blue-600" size={22} />
              <div>
                <h3 className="font-bold text-blue-900">Düzenleme notu</h3>
                <p className="mt-2 text-sm leading-6 text-blue-800">
                  Depo bilgileri güncellendiğinde mevcut ürün ve stok hareketleri
                  korunur. Sadece depo kayıt bilgileri değişir.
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

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-sm font-bold text-slate-900">{value}</p>
    </div>
  );
}