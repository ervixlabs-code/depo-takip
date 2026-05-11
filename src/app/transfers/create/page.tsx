import Link from "next/link";
import {
  ArrowLeft,
  ArrowRightLeft,
  Barcode,
  Boxes,
  CalendarDays,
  FileText,
  Package,
  Save,
  Truck,
  UserRound,
  Warehouse,
} from "lucide-react";

export default function CreateTransferPage() {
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

          <p className="text-sm font-medium text-blue-600">
            Yeni Transfer
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Transfer Oluştur
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ürünü kaynak depodan hedef depoya aktarmak için transfer kaydı oluşturun.
          </p>
        </div>

        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
          <Save size={18} />
          Transferi Kaydet
        </button>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Package}
              color="bg-blue-50 text-blue-600"
              title="Ürün Bilgileri"
              description="Transfer edilecek ürünü seçin veya barkod ile bulun."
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
                  <input placeholder="86900010024" className="input-style" />
                  <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white hover:bg-slate-800">
                    <Barcode size={20} />
                  </button>
                </div>
              </Field>

              <Field label="SKU">
                <input placeholder="SKU-10024" className="input-style" />
              </Field>

              <Field label="Kategori">
                <input placeholder="El Aletleri" className="input-style" />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Warehouse}
              color="bg-emerald-50 text-emerald-600"
              title="Depo Rotası"
              description="Transferin yapılacağı kaynak ve hedef depoyu seçin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Kaynak Depo">
                <select className="input-style">
                  <option>Kaynak depo seçin</option>
                  <option>Merkez Depo</option>
                  <option>Anadolu Depo</option>
                  <option>Şube Depo</option>
                </select>
              </Field>

              <Field label="Hedef Depo">
                <select className="input-style">
                  <option>Hedef depo seçin</option>
                  <option>Merkez Depo</option>
                  <option>Anadolu Depo</option>
                  <option>Şube Depo</option>
                </select>
              </Field>

              <Field label="Kaynak Raf / Lokasyon">
                <input placeholder="A-12 / Raf 3" className="input-style" />
              </Field>

              <Field label="Hedef Raf / Lokasyon">
                <input placeholder="B-04 / Raf 1" className="input-style" />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Boxes}
              color="bg-violet-50 text-violet-600"
              title="Transfer Miktarı"
              description="Aktarılacak ürün miktarı ve birim bilgisini girin."
            />

            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Mevcut Stok">
                <input placeholder="128 adet" className="input-style" readOnly />
              </Field>

              <Field label="Transfer Miktarı">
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
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Truck}
              color="bg-orange-50 text-orange-600"
              title="Sevkiyat ve Sorumlu Bilgileri"
              description="Transfer tarihi, sorumlu kişi ve transfer durumu bilgilerini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Sorumlu Kişi">
                <input placeholder="Örn: Ahmet Yılmaz" className="input-style" />
              </Field>

              <Field label="Transfer Durumu">
                <select className="input-style">
                  <option>Beklemede</option>
                  <option>Tamamlandı</option>
                  <option>İptal</option>
                </select>
              </Field>

              <Field label="Transfer Tarihi">
                <input type="date" className="input-style" />
              </Field>

              <Field label="Belge No">
                <input placeholder="TRF-2026-0004" className="input-style" />
              </Field>

              <div className="md:col-span-2">
                <Field label="Not">
                  <textarea
                    rows={4}
                    placeholder="Transfer işlemi için açıklama yazın..."
                    className="textarea-style"
                  />
                </Field>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Transfer Özeti
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Depolar arası aktarım için operasyon özeti.
            </p>

            <div className="mt-5 flex min-h-[230px] flex-col items-center justify-center rounded-3xl bg-blue-50 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <ArrowRightLeft size={30} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                Yeni Transfer Kaydı
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Kaydedildiğinde kaynak depodan stok düşer, hedef depoya stok eklenir.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Transfer Akışı
            </h2>

            <div className="mt-5 space-y-3">
              <FlowItem icon={Warehouse} title="1. Kaynak depo seç" />
              <FlowItem icon={Package} title="2. Ürün ve miktar gir" />
              <FlowItem icon={Truck} title="3. Hedef depoyu belirle" />
              <FlowItem icon={CalendarDays} title="4. Transferi kaydet" />
            </div>
          </div>

          <div className="rounded-3xl border border-orange-200 bg-orange-50 p-5">
            <div className="flex gap-3">
              <FileText className="mt-0.5 text-orange-600" size={22} />
              <div>
                <h3 className="font-bold text-orange-900">Transfer notu</h3>
                <p className="mt-2 text-sm leading-6 text-orange-800">
                  Kaynak ve hedef depo aynı seçilmemelidir. Transfer miktarı kaynak
                  depodaki mevcut stoktan fazla olmamalıdır.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Kayıt Kontrolü</h2>

            <div className="mt-5 space-y-3">
              <ChecklistItem icon={Package} text="Ürün seçildi" />
              <ChecklistItem icon={Warehouse} text="Kaynak depo seçildi" />
              <ChecklistItem icon={Warehouse} text="Hedef depo seçildi" />
              <ChecklistItem icon={Boxes} text="Miktar girildi" />
              <ChecklistItem icon={UserRound} text="Sorumlu belirlendi" />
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

function FlowItem({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
        <Icon size={18} />
      </div>
      <p className="text-sm font-bold text-slate-800">{title}</p>
    </div>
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