"use client";

import {
  ArrowLeft,
  Barcode,
  Boxes,
  ImagePlus,
  PackagePlus,
  Save,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type Warehouse = {
  id: string;
  name: string;
  code: string;
};

type FormDataType = {
  name: string;
  sku: string;
  category: string;
  description: string;
  warehouseId: string;
  unit: string;
  initialStock: number;
  minStock: number;
  barcode: string;
  purchasePrice: number;
  salePrice: number;
  status: "ACTIVE" | "PASSIVE";
};

export default function CreateProductPage() {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);

  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    sku: "",
    category: "",
    description: "",
    warehouseId: "",
    unit: "Adet",
    initialStock: 0,
    minStock: 0,
    barcode: "",
    purchasePrice: 0,
    salePrice: 0,
    status: "ACTIVE",
  });

  useEffect(() => {
    fetchWarehouses();
  }, []);

  async function fetchWarehouses() {
    try {
      const res = await fetch(`${API_URL}/warehouses`);

      if (!res.ok) {
        throw new Error();
      }

      const data = await res.json();

      setWarehouses(data);
    } catch (error) {
      console.error(error);
      alert("Depolar alınamadı.");
    }
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "initialStock" ||
        name === "minStock" ||
        name === "purchasePrice" ||
        name === "salePrice"
          ? Number(value)
          : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    startTransition(async () => {
      try {
        const payload = {
          ...formData,
          category: formData.category || undefined,
          barcode: formData.barcode || undefined,
          description: formData.description || undefined,
          warehouseId: formData.warehouseId || undefined,
        };

        const res = await fetch(`${API_URL}/products`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Ürün oluşturulamadı.");
        }

        alert("Ürün başarıyla oluşturuldu.");

        router.push(`/products/${data.id}`);
      } catch (error: any) {
        console.error(error);
        alert(error.message || "Bir hata oluştu.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          <Save size={18} />
          {isPending ? "Kaydediliyor..." : "Ürünü Kaydet"}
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
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Örn: Bosch Matkap Ucu Seti"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  SKU Kodu
                </label>

                <input
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  required
                  placeholder="SKU-10024"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Kategori
                </label>

                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Kategori girin"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-slate-700">
                  Açıklama
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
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

                <select
                  name="warehouseId"
                  value={formData.warehouseId}
                  onChange={handleChange}
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                >
                  <option value="">Depo seçin</option>

                  {warehouses.map((warehouse) => (
                    <option key={warehouse.id} value={warehouse.id}>
                      {warehouse.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Birim
                </label>

                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                >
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
                  name="initialStock"
                  value={formData.initialStock}
                  onChange={handleChange}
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
                  name="minStock"
                  value={formData.minStock}
                  onChange={handleChange}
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
                  name="barcode"
                  value={formData.barcode}
                  onChange={handleChange}
                  placeholder="86900010024"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Alış Fiyatı
                </label>

                <input
                  type="number"
                  name="purchasePrice"
                  value={formData.purchasePrice}
                  onChange={handleChange}
                  placeholder="0"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Satış Fiyatı
                </label>

                <input
                  type="number"
                  name="salePrice"
                  value={formData.salePrice}
                  onChange={handleChange}
                  placeholder="0"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Ürün Görseli
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Görsel upload kısmını daha sonra bağlayacağız.
            </p>

            <div className="mt-5 flex min-h-[240px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <ImagePlus size={26} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                Görsel upload yakında
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Yayın Durumu
            </h2>

            <div className="mt-5 space-y-3">
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-blue-200 bg-blue-50 p-4">
                <div>
                  <p className="font-bold text-slate-900">Aktif</p>
                </div>

                <input
                  type="radio"
                  name="status"
                  checked={formData.status === "ACTIVE"}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      status: "ACTIVE",
                    }))
                  }
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-bold text-slate-900">Pasif</p>
                </div>

                <input
                  type="radio"
                  name="status"
                  checked={formData.status === "PASSIVE"}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      status: "PASSIVE",
                    }))
                  }
                />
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
    </form>
  );
}