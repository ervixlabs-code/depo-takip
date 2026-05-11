import {
  ArrowLeft,
  Barcode,
  Boxes,
  ImagePlus,
  PackagePlus,
  Save,
} from "lucide-react";
import Link from "next/link";

export default function CreateProductPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href="/products"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Ürünlere Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Yeni Ürün</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Ürün Ekle
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Depo sistemine yeni ürün, barkod, stok ve kategori bilgisi ekleyin.
          </p>
        </div>

        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
          <Save size={18} />
          Ürünü Kaydet
        </button>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <PackagePlus size={21} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Temel Ürün Bilgileri
                </h2>
                <p className="text-sm text-slate-500">
                  Ürün adı, kategori ve açıklama bilgilerini girin.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-slate-700">
                  Ürün Adı
                </label>
                <input
                  placeholder="Örn: Bosch Matkap Ucu Seti"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  SKU Kodu
                </label>
                <input
                  placeholder="SKU-10024"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Kategori
                </label>
                <select className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white">
                  <option>Kategori seçin</option>
                  <option>El Aletleri</option>
                  <option>Sarf Malzeme</option>
                  <option>İş Güvenliği</option>
                  <option>Koruyucu Ekipman</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-slate-700">
                  Açıklama
                </label>
                <textarea
                  rows={4}
                  placeholder="Ürün açıklaması yazın..."
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Boxes size={21} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Stok ve Depo Bilgileri
                </h2>
                <p className="text-sm text-slate-500">
                  Ürünün stok miktarı, depo ve minimum limit bilgilerini girin.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Depo
                </label>
                <select className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white">
                  <option>Depo seçin</option>
                  <option>Merkez Depo</option>
                  <option>Şube Depo</option>
                  <option>Anadolu Depo</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Birim
                </label>
                <select className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white">
                  <option>Adet</option>
                  <option>Koli</option>
                  <option>Kg</option>
                  <option>Litre</option>
                  <option>Metre</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Mevcut Stok
                </label>
                <input
                  type="number"
                  placeholder="0"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Minimum Stok Limiti
                </label>
                <input
                  type="number"
                  placeholder="10"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                <Barcode size={21} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Barkod ve Fiyat Bilgileri
                </h2>
                <p className="text-sm text-slate-500">
                  Barkod, alış ve satış fiyatı bilgilerini girin.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Barkod
                </label>
                <input
                  placeholder="86900010024"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Alış Fiyatı
                </label>
                <input
                  placeholder="₺0,00"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Satış Fiyatı
                </label>
                <input
                  placeholder="₺0,00"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Ürün Görseli</h2>
            <p className="mt-1 text-sm text-slate-500">
              Ürün için temsilî bir görsel yükleyin.
            </p>

            <div className="mt-5 flex min-h-[240px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <ImagePlus size={26} />
              </div>
              <p className="mt-4 text-sm font-bold text-slate-800">
                Görsel yükle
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
            <h2 className="text-lg font-bold text-slate-950">
              Yayın Durumu
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Ürünün sistemde aktif görünüp görünmeyeceğini seçin.
            </p>

            <div className="mt-5 space-y-3">
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-blue-200 bg-blue-50 p-4">
                <div>
                  <p className="font-bold text-slate-900">Aktif</p>
                  <p className="text-xs text-slate-500">
                    Ürün stok ekranlarında görünür.
                  </p>
                </div>
                <input type="radio" name="status" defaultChecked />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-bold text-slate-900">Pasif</p>
                  <p className="text-xs text-slate-500">
                    Ürün geçici olarak gizlenir.
                  </p>
                </div>
                <input type="radio" name="status" />
              </label>
            </div>
          </div>

          <div className="rounded-3xl border border-orange-200 bg-orange-50 p-5">
            <h3 className="font-bold text-orange-900">Kritik stok notu</h3>
            <p className="mt-2 text-sm leading-6 text-orange-800">
              Minimum stok limiti girildiğinde ürün bu seviyenin altına düşerse
              kritik stok ekranında uyarı olarak gösterilir.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}