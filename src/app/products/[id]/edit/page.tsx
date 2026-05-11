import {
  ArrowLeft,
  Barcode,
  Boxes,
  ImagePlus,
  PackagePlus,
  Save,
  Trash2,
} from "lucide-react";
import Link from "next/link";

const product = {
  id: 1,
  name: "Bosch Matkap Ucu Seti",
  sku: "SKU-10024",
  barcode: "86900010024",
  category: "El Aletleri",
  warehouse: "Merkez Depo",
  stock: 128,
  minStock: 30,
  unit: "Adet",
  purchasePrice: "240",
  salePrice: "399",
  status: "Aktif",
  description:
    "Profesyonel kullanım için uygun, farklı uç ölçülerinden oluşan dayanıklı matkap ucu seti.",
};

export default function EditProductPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href={`/products/${product.id}`}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Detaya Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Ürün Düzenle</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {product.name}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ürün bilgilerini, stok limitlerini, fiyat ve barkod verilerini
            güncelleyin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-5 text-sm font-semibold text-red-600 transition hover:bg-red-50">
            <Trash2 size={18} />
            Ürünü Sil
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
              icon={PackagePlus}
              color="bg-blue-50 text-blue-600"
              title="Temel Ürün Bilgileri"
              description="Ürün adı, SKU, kategori ve açıklama bilgilerini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Ürün Adı">
                <input
                  defaultValue={product.name}
                  className="input-style"
                />
              </Field>

              <Field label="SKU Kodu">
                <input
                  defaultValue={product.sku}
                  className="input-style"
                />
              </Field>

              <Field label="Kategori">
                <select defaultValue={product.category} className="input-style">
                  <option>El Aletleri</option>
                  <option>Sarf Malzeme</option>
                  <option>İş Güvenliği</option>
                  <option>Koruyucu Ekipman</option>
                </select>
              </Field>

              <Field label="Durum">
                <select defaultValue={product.status} className="input-style">
                  <option>Aktif</option>
                  <option>Pasif</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Açıklama">
                  <textarea
                    rows={4}
                    defaultValue={product.description}
                    className="textarea-style"
                  />
                </Field>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Boxes}
              color="bg-emerald-50 text-emerald-600"
              title="Stok ve Depo Bilgileri"
              description="Depo, birim, mevcut stok ve minimum stok limitini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Depo">
                <select defaultValue={product.warehouse} className="input-style">
                  <option>Merkez Depo</option>
                  <option>Şube Depo</option>
                  <option>Anadolu Depo</option>
                </select>
              </Field>

              <Field label="Birim">
                <select defaultValue={product.unit} className="input-style">
                  <option>Adet</option>
                  <option>Koli</option>
                  <option>Kg</option>
                  <option>Litre</option>
                  <option>Metre</option>
                </select>
              </Field>

              <Field label="Mevcut Stok">
                <input
                  type="number"
                  defaultValue={product.stock}
                  className="input-style"
                />
              </Field>

              <Field label="Minimum Stok Limiti">
                <input
                  type="number"
                  defaultValue={product.minStock}
                  className="input-style"
                />
              </Field>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionTitle
              icon={Barcode}
              color="bg-violet-50 text-violet-600"
              title="Barkod ve Fiyat Bilgileri"
              description="Barkod, alış fiyatı ve satış fiyatı bilgilerini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Barkod">
                <input
                  defaultValue={product.barcode}
                  className="input-style"
                />
              </Field>

              <Field label="Alış Fiyatı">
                <input
                  defaultValue={product.purchasePrice}
                  className="input-style"
                />
              </Field>

              <Field label="Satış Fiyatı">
                <input
                  defaultValue={product.salePrice}
                  className="input-style"
                />
              </Field>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Ürün Görseli</h2>
            <p className="mt-1 text-sm text-slate-500">
              Mevcut ürün görselini değiştirin veya yeni görsel yükleyin.
            </p>

            <div className="mt-5 flex min-h-[250px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <ImagePlus size={28} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                Görseli değiştir
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                PNG, JPG veya WEBP formatında ürün görseli seçin.
              </p>

              <button className="mt-4 rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
                Dosya Seç
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Özet</h2>

            <div className="mt-5 space-y-3">
              <SummaryItem label="Ürün" value={product.name} />
              <SummaryItem label="SKU" value={product.sku} />
              <SummaryItem label="Depo" value={product.warehouse} />
              <SummaryItem label="Stok" value={`${product.stock} ${product.unit}`} />
              <SummaryItem label="Minimum Limit" value={`${product.minStock} ${product.unit}`} />
            </div>
          </div>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
            <h3 className="font-bold text-blue-900">Düzenleme notu</h3>
            <p className="mt-2 text-sm leading-6 text-blue-800">
              Ürün bilgileri güncellendiğinde stok hareket geçmişi korunur.
              Sadece ürünün temel kayıt bilgileri değişir.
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