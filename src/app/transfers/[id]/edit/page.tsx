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
  Trash2,
  Truck,
  UserRound,
  Warehouse,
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

export default function EditTransferPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href={`/transfers/${transfer.id}`}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Detaya Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Transfer Düzenle</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {transfer.code}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Transfer ürününü, depo rotasını, miktarı ve durum bilgisini
            güncelleyin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-5 text-sm font-semibold text-red-600 transition hover:bg-red-50">
            <Trash2 size={18} />
            Transferi Sil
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
              icon={Package}
              color="bg-blue-50 text-blue-600"
              title="Ürün Bilgileri"
              description="Transfer edilen ürünü ve barkod bilgilerini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Ürün">
                <select defaultValue={transfer.product} className="input-style">
                  <option>Bosch Matkap Ucu Seti</option>
                  <option>Makita Taşlama Diski</option>
                  <option>Kaynak Maskesi</option>
                  <option>Koruyucu Eldiven</option>
                </select>
              </Field>

              <Field label="Barkod">
                <div className="flex gap-2">
                  <input
                    defaultValue={transfer.barcode}
                    className="input-style"
                  />
                  <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white hover:bg-slate-800">
                    <Barcode size={20} />
                  </button>
                </div>
              </Field>

              <Field label="SKU">
                <input defaultValue={transfer.sku} className="input-style" />
              </Field>

              <Field label="Kategori">
                <input
                  defaultValue={transfer.category}
                  className="input-style"
                />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Warehouse}
              color="bg-emerald-50 text-emerald-600"
              title="Depo Rotası"
              description="Kaynak ve hedef depo bilgilerini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Kaynak Depo">
                <select
                  defaultValue={transfer.fromWarehouse}
                  className="input-style"
                >
                  <option>Merkez Depo</option>
                  <option>Anadolu Depo</option>
                  <option>Şube Depo</option>
                </select>
              </Field>

              <Field label="Hedef Depo">
                <select
                  defaultValue={transfer.toWarehouse}
                  className="input-style"
                >
                  <option>Merkez Depo</option>
                  <option>Anadolu Depo</option>
                  <option>Şube Depo</option>
                </select>
              </Field>

              <Field label="Kaynak Raf / Lokasyon">
                <input
                  defaultValue={transfer.fromLocation}
                  className="input-style"
                />
              </Field>

              <Field label="Hedef Raf / Lokasyon">
                <input
                  defaultValue={transfer.toLocation}
                  className="input-style"
                />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Boxes}
              color="bg-violet-50 text-violet-600"
              title="Miktar Bilgileri"
              description="Transfer miktarı ve birim bilgisini güncelleyin."
            />

            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Transfer Miktarı">
                <input
                  type="number"
                  defaultValue={transfer.quantity}
                  className="input-style"
                />
              </Field>

              <Field label="Birim">
                <select defaultValue={transfer.unit} className="input-style">
                  <option>Adet</option>
                  <option>Koli</option>
                  <option>Kg</option>
                  <option>Litre</option>
                  <option>Metre</option>
                </select>
              </Field>

              <Field label="Transfer Durumu">
                <select defaultValue={transfer.status} className="input-style">
                  <option>Beklemede</option>
                  <option>Tamamlandı</option>
                  <option>İptal</option>
                </select>
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Truck}
              color="bg-orange-50 text-orange-600"
              title="Sevkiyat ve Sorumlu"
              description="Sorumlu kişi, tarih, belge numarası ve not bilgisini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Sorumlu Kişi">
                <input
                  defaultValue={transfer.responsible}
                  className="input-style"
                />
              </Field>

              <Field label="Belge No">
                <input
                  defaultValue={transfer.documentNo}
                  className="input-style"
                />
              </Field>

              <Field label="Transfer Tarihi">
                <input
                  type="date"
                  defaultValue={transfer.date}
                  className="input-style"
                />
              </Field>

              <Field label="Transfer Kodu">
                <input defaultValue={transfer.code} className="input-style" />
              </Field>

              <div className="md:col-span-2">
                <Field label="Not">
                  <textarea
                    rows={4}
                    defaultValue={transfer.note}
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
              Düzenlenen transfer kaydının kısa özeti.
            </p>

            <div className="mt-5 flex min-h-[230px] flex-col items-center justify-center rounded-3xl bg-blue-50 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <ArrowRightLeft size={30} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                {transfer.code}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {transfer.fromWarehouse} → {transfer.toWarehouse}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Kayıt Özeti</h2>

            <div className="mt-5 space-y-3">
              <SummaryItem label="Ürün" value={transfer.product} />
              <SummaryItem label="SKU" value={transfer.sku} />
              <SummaryItem
                label="Kaynak Depo"
                value={transfer.fromWarehouse}
              />
              <SummaryItem label="Hedef Depo" value={transfer.toWarehouse} />
              <SummaryItem
                label="Miktar"
                value={`${transfer.quantity} ${transfer.unit}`}
              />
              <SummaryItem label="Durum" value={transfer.status} />
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Transfer Durumu
            </h2>

            <div className="mt-5 space-y-3">
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-orange-200 bg-orange-50 p-4">
                <div>
                  <p className="font-bold text-slate-900">Beklemede</p>
                  <p className="text-xs text-slate-500">
                    Transfer henüz tamamlanmadı.
                  </p>
                </div>
                <input
                  type="radio"
                  name="status-card"
                  defaultChecked={transfer.status === "Beklemede"}
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <div>
                  <p className="font-bold text-slate-900">Tamamlandı</p>
                  <p className="text-xs text-slate-500">
                    Stok kaynak depodan düşer, hedef depoya eklenir.
                  </p>
                </div>
                <input
                  type="radio"
                  name="status-card"
                  defaultChecked={transfer.status === "Tamamlandı"}
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-red-200 bg-red-50 p-4">
                <div>
                  <p className="font-bold text-slate-900">İptal</p>
                  <p className="text-xs text-slate-500">
                    Transfer işlemi iptal edilir.
                  </p>
                </div>
                <input
                  type="radio"
                  name="status-card"
                  defaultChecked={transfer.status === "İptal"}
                />
              </label>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex gap-3">
              <FileText className="mt-0.5 text-blue-600" size={22} />
              <div>
                <h3 className="font-bold text-blue-900">Düzenleme notu</h3>
                <p className="mt-2 text-sm leading-6 text-blue-800">
                  Tamamlandı durumuna alınan transferlerde stok hareketi oluşmuş
                  kabul edilir. Beklemede durumunda operasyon sadece kayıt olarak
                  tutulur.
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
      <p className="max-w-[170px] truncate text-sm font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}