import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpFromLine,
  Barcode,
  Boxes,
  CalendarDays,
  FileText,
  Package,
  Save,
  UserRound,
  Warehouse,
} from "lucide-react";

export default function StockOutPage() {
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

          <p className="text-sm font-medium text-red-600">Stok Operasyonu</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">Stok Çıkış</h1>
          <p className="mt-1 text-sm text-slate-500">
            Depodan ürün çıkışı, talep eden kişi ve çıkış nedeni bilgilerini kaydedin.
          </p>
        </div>

        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700">
          <Save size={18} />
          Çıkışı Kaydet
        </button>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Package}
              color="bg-blue-50 text-blue-600"
              title="Ürün Bilgileri"
              description="Çıkışı yapılacak ürünü seçin veya barkod ile bulun."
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
                  <input placeholder="86900010031" className="input-style" />
                  <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white hover:bg-slate-800">
                    <Barcode size={20} />
                  </button>
                </div>
              </Field>

              <Field label="Mevcut Stok">
                <input placeholder="128 adet" className="input-style" readOnly />
              </Field>

              <Field label="Minimum Stok">
                <input placeholder="30 adet" className="input-style" readOnly />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Boxes}
              color="bg-red-50 text-red-600"
              title="Çıkış Miktarı"
              description="Depodan düşülecek miktarı ve çıkış tipini belirleyin."
            />

            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Çıkış Miktarı">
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

              <Field label="Çıkış Nedeni">
                <select className="input-style">
                  <option>Satış</option>
                  <option>Kullanım</option>
                  <option>Fire / Hasar</option>
                  <option>İade Çıkışı</option>
                  <option>Sayım Eksikliği</option>
                  <option>Manuel Düzeltme</option>
                </select>
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Warehouse}
              color="bg-violet-50 text-violet-600"
              title="Depo Bilgileri"
              description="Çıkışın yapılacağı depo ve raf lokasyonunu seçin."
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
              icon={UserRound}
              color="bg-orange-50 text-orange-600"
              title="Talep ve Belge Bilgileri"
              description="Talep eden kişi, belge numarası ve işlem tarihini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Talep Eden">
                <input placeholder="Örn: Mehmet Kaya" className="input-style" />
              </Field>

              <Field label="Belge No">
                <input placeholder="CIK-2026-0001" className="input-style" />
              </Field>

              <Field label="Çıkış Tarihi">
                <input type="date" className="input-style" />
              </Field>

              <Field label="İşlem Önceliği">
                <select className="input-style">
                  <option>Normal</option>
                  <option>Acil</option>
                  <option>Kritik</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Not">
                  <textarea
                    rows={4}
                    placeholder="Stok çıkışı için açıklama yazın..."
                    className="textarea-style"
                  />
                </Field>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Çıkış Özeti</h2>
            <p className="mt-1 text-sm text-slate-500">
              Yapılacak stok çıkışının operasyon özeti.
            </p>

            <div className="mt-5 flex min-h-[220px] flex-col items-center justify-center rounded-3xl bg-red-50 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-red-600 shadow-sm">
                <ArrowUpFromLine size={30} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                Yeni Stok Çıkışı
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Kaydettiğinizde seçilen ürünün depo stoğu azalır.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-red-200 bg-red-50 p-5">
            <div className="flex gap-3">
              <AlertTriangle className="mt-0.5 text-red-600" size={22} />
              <div>
                <h3 className="font-bold text-red-900">Stok kontrolü</h3>
                <p className="mt-2 text-sm leading-6 text-red-800">
                  Çıkış miktarı mevcut stoktan fazla olmamalı. İşlem sonrası ürün minimum
                  stok altına düşerse kritik stok ekranında uyarı oluşur.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Kayıt Kontrolü</h2>

            <div className="mt-5 space-y-3">
              <ChecklistItem icon={Package} text="Ürün seçildi" />
              <ChecklistItem icon={Boxes} text="Çıkış miktarı girildi" />
              <ChecklistItem icon={Warehouse} text="Depo seçildi" />
              <ChecklistItem icon={CalendarDays} text="Tarih belirlendi" />
              <ChecklistItem icon={FileText} text="Belge bilgisi kontrol edildi" />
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
      <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${color}`}>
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
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
        <Icon size={17} />
      </div>
      <p className="text-sm font-semibold text-slate-700">{text}</p>
    </div>
  );
}