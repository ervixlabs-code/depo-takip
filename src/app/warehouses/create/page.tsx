import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Save,
  ShieldCheck,
  UserRound,
  Warehouse,
} from "lucide-react";

export default function CreateWarehousePage() {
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

          <p className="text-sm font-medium text-blue-600">Yeni Depo</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">Depo Ekle</h1>
          <p className="mt-1 text-sm text-slate-500">
            Yeni depo kaydı, konum ve sorumlu kişi bilgilerini girin.
          </p>
        </div>

        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
          <Save size={18} />
          Depoyu Kaydet
        </button>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Warehouse}
              color="bg-blue-50 text-blue-600"
              title="Temel Depo Bilgileri"
              description="Depo adı, depo kodu ve depo türü bilgilerini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Depo Adı">
                <input
                  placeholder="Örn: Merkez Depo"
                  className="input-style"
                />
              </Field>

              <Field label="Depo Kodu">
                <input placeholder="WH-001" className="input-style" />
              </Field>

              <Field label="Depo Türü">
                <select className="input-style">
                  <option>Depo türü seçin</option>
                  <option>Merkez Depo</option>
                  <option>Şube Depo</option>
                  <option>Geçici Depo</option>
                  <option>İade Deposu</option>
                </select>
              </Field>

              <Field label="Durum">
                <select className="input-style">
                  <option>Aktif</option>
                  <option>Pasif</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Açıklama">
                  <textarea
                    rows={4}
                    placeholder="Depo açıklaması yazın..."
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
              description="Depo adresi, şehir ve ilçe bilgilerini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Şehir">
                <select className="input-style">
                  <option>Şehir seçin</option>
                  <option>İstanbul</option>
                  <option>Ankara</option>
                  <option>İzmir</option>
                  <option>Bursa</option>
                  <option>Kocaeli</option>
                </select>
              </Field>

              <Field label="İlçe">
                <input placeholder="Örn: Başakşehir" className="input-style" />
              </Field>

              <div className="md:col-span-2">
                <Field label="Açık Adres">
                  <textarea
                    rows={4}
                    placeholder="Mahalle, cadde, sokak, bina no..."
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
              description="Depodan sorumlu personel ve iletişim bilgilerini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Sorumlu Ad Soyad">
                <input placeholder="Örn: Ahmet Yılmaz" className="input-style" />
              </Field>

              <Field label="Telefon">
                <input placeholder="+90 5xx xxx xx xx" className="input-style" />
              </Field>

              <Field label="E-posta">
                <input
                  type="email"
                  placeholder="ornek@mail.com"
                  className="input-style"
                />
              </Field>

              <Field label="Kapasite">
                <input
                  type="number"
                  placeholder="Örn: 25000"
                  className="input-style"
                />
              </Field>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Depo Önizleme</h2>
            <p className="mt-1 text-sm text-slate-500">
              Kaydedilecek depo için kısa özet alanı.
            </p>

            <div className="mt-5 flex min-h-[230px] flex-col items-center justify-center rounded-3xl bg-slate-50 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <Building2 size={30} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                Yeni Depo Kaydı
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Depo bilgileri girildiğinde sistem üzerinde aktif olarak
                listelenir.
              </p>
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
                <input type="radio" name="status" defaultChecked />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-bold text-slate-900">Pasif</p>
                  <p className="text-xs text-slate-500">
                    Depo geçici olarak işlem dışı bırakılır.
                  </p>
                </div>
                <input type="radio" name="status" />
              </label>
            </div>
          </div>

          <div className="rounded-3xl border border-orange-200 bg-orange-50 p-5">
            <div className="flex gap-3">
              <ShieldCheck className="mt-0.5 text-orange-600" size={22} />
              <div>
                <h3 className="font-bold text-orange-900">Operasyon notu</h3>
                <p className="mt-2 text-sm leading-6 text-orange-800">
                  Yeni depo oluşturulduktan sonra stok giriş, çıkış ve transfer
                  işlemlerinde seçilebilir hale gelir.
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