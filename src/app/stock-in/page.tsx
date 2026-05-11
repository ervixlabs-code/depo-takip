import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  Barcode,
  Boxes,
  CalendarDays,
  FileText,
  Package,
  Plus,
  Save,
  Truck,
  Warehouse,
} from "lucide-react";

export default function StockInPage() {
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

          <p className="text-sm font-medium text-blue-600">Stok Operasyonu</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Stok Giriş
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Depoya yeni ürün girişi, tedarikçi ve belge bilgilerini kaydedin.
          </p>
        </div>

        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
          <Save size={18} />
          Girişi Kaydet
        </button>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Package}
              color="bg-blue-50 text-blue-600"
              title="Ürün Bilgileri"
              description="Girişi yapılacak ürünü seçin veya barkod ile bulun."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Ürün">
                <select className="input-style">
                  <option>Ürün seçin</option>
                  <option>Bosch Matkap Ucu Seti</option>
                  <option>Makita Taşlama Diski</option>
                  <option>Kaynak Maskesi</option>
                  <option>Koruyucu Eldiven</option>
                </select>
              </Field>

              <Field label="Barkod">
                <div className="flex gap-2">
                  <input
                    placeholder="86900010024"
                    className="input-style"
                  />
                  <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white hover:bg-slate-800">
                    <Barcode size={20} />
                  </button>
                </div>
              </Field>

              <Field label="SKU">
                <input
                  placeholder="SKU-10024"
                  className="input-style"
                />
              </Field>

              <Field label="Kategori">
                <input
                  placeholder="El Aletleri"
                  className="input-style"
                />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Boxes}
              color="bg-emerald-50 text-emerald-600"
              title="Giriş Miktarı"
              description="Depoya eklenecek stok miktarı ve birim bilgisini girin."
            />

            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Giriş Miktarı">
                <input type="number" placeholder="0" className="input-style" />
              </Field>

              <Field label="Birim">
                <select className="input-style">
                  <option>Adet</option>
                  <option>Koli</option>
                  <option>Kg</option>
                  <option>Litre</option>
                  <option>Metre</option>
                </select>
              </Field>

              <Field label="Birim Maliyet">
                <input placeholder="₺0,00" className="input-style" />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Warehouse}
              color="bg-violet-50 text-violet-600"
              title="Depo ve Raf Bilgileri"
              description="Stok girişinin yapılacağı depo ve raf lokasyonunu seçin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Depo">
                <select className="input-style">
                  <option>Depo seçin</option>
                  <option>Merkez Depo</option>
                  <option>Şube Depo</option>
                  <option>Anadolu Depo</option>
                </select>
              </Field>

              <Field label="Raf / Lokasyon">
                <input placeholder="A-12 / Raf 3" className="input-style" />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Truck}
              color="bg-orange-50 text-orange-600"
              title="Tedarikçi ve Belge Bilgileri"
              description="Tedarikçi, irsaliye veya fatura bilgilerini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Tedarikçi">
                <input
                  placeholder="Örn: ABC Tedarik Ltd."
                  className="input-style"
                />
              </Field>

              <Field label="Belge No">
                <input placeholder="IRS-2026-0001" className="input-style" />
              </Field>

              <Field label="Giriş Tarihi">
                <input type="date" className="input-style" />
              </Field>

              <Field label="İşlem Tipi">
                <select className="input-style">
                  <option>Satın Alma</option>
                  <option>İade Girişi</option>
                  <option>Sayım Fazlası</option>
                  <option>Manuel Düzeltme</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Not">
                  <textarea
                    rows={4}
                    placeholder="Stok girişi için açıklama yazın..."
                    className="textarea-style"
                  />
                </Field>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Giriş Özeti</h2>
            <p className="mt-1 text-sm text-slate-500">
              Yapılacak stok girişinin kısa operasyon özeti.
            </p>

            <div className="mt-5 flex min-h-[220px] flex-col items-center justify-center rounded-3xl bg-emerald-50 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
                <ArrowDownToLine size={30} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                Yeni Stok Girişi
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Kaydettiğinizde seçilen ürünün depo stoğu artar.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Hızlı İşlemler
            </h2>

            <div className="mt-5 space-y-3">
              <Link
                href="/products/create"
                className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 hover:bg-blue-50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                  <Plus size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Yeni Ürün Ekle
                  </p>
                  <p className="text-xs text-slate-500">
                    Ürün sistemde yoksa ekleyin.
                  </p>
                </div>
              </Link>

              <Link
                href="/warehouses/create"
                className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 hover:bg-blue-50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                  <Warehouse size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Yeni Depo Ekle
                  </p>
                  <p className="text-xs text-slate-500">
                    Yeni depo kaydı oluşturun.
                  </p>
                </div>
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex gap-3">
              <FileText className="mt-0.5 text-blue-600" size={22} />
              <div>
                <h3 className="font-bold text-blue-900">Belge notu</h3>
                <p className="mt-2 text-sm leading-6 text-blue-800">
                  Fatura veya irsaliye numarası girilirse hareket geçmişinde bu
                  işlem belgeyle birlikte takip edilebilir.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Kayıt Kontrolü</h2>

            <div className="mt-5 space-y-3">
              <ChecklistItem icon={Package} text="Ürün seçildi" />
              <ChecklistItem icon={Boxes} text="Miktar girildi" />
              <ChecklistItem icon={Warehouse} text="Depo seçildi" />
              <ChecklistItem icon={CalendarDays} text="Tarih belirlendi" />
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

function ChecklistItem({
  icon: Icon,
  text,
}: {
  icon: React.ElementType;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
        <Icon size={17} />
      </div>
      <p className="text-sm font-semibold text-slate-700">{text}</p>
    </div>
  );
}