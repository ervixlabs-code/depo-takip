"use client";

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
import { useEffect, useState, useTransition } from "react";
import { useParams, useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type Warehouse = {
  id: string;
  name: string;
  code: string;
};

type Product = {
  id: string;
  name: string;
  sku: string;
  barcode?: string | null;
  category?: string | null;
  unit: string;
  minStock: number;
  purchasePrice: string;
  salePrice: string;
  status: "ACTIVE" | "PASSIVE";
  description?: string | null;
  warehouseStocks: {
    warehouseId: string;
    quantity: number;
    warehouse: {
      id: string;
      name: string;
    };
  }[];
};

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();

  const productId = params.id as string;

  const [isPending, startTransition] = useTransition();

  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    barcode: "",
    category: "",
    warehouseId: "",
    unit: "Adet",
    minStock: 0,
    purchasePrice: 0,
    salePrice: 0,
    description: "",
    status: "ACTIVE",
  });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [productRes, warehouseRes] = await Promise.all([
        fetch(`${API_URL}/products/${productId}`),
        fetch(`${API_URL}/warehouses`),
      ]);

      if (!productRes.ok || !warehouseRes.ok) {
        throw new Error();
      }

      const product: Product = await productRes.json();
      const warehouseData = await warehouseRes.json();

      setWarehouses(warehouseData);

      setFormData({
        name: product.name,
        sku: product.sku,
        barcode: product.barcode || "",
        category: product.category || "",
        warehouseId:
          product.warehouseStocks[0]?.warehouseId || "",
        unit: product.unit,
        minStock: product.minStock,
        purchasePrice: Number(product.purchasePrice),
        salePrice: Number(product.salePrice),
        description: product.description || "",
        status: product.status,
      });
    } catch (error) {
      console.error(error);
      alert("Ürün bilgileri alınamadı.");
    } finally {
      setLoading(false);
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
          barcode: formData.barcode || undefined,
          category: formData.category || undefined,
          description: formData.description || undefined,
        };

        const res = await fetch(`${API_URL}/products/${productId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Ürün güncellenemedi.");
        }

        alert("Ürün başarıyla güncellendi.");

        router.push(`/products/${productId}`);
      } catch (error: any) {
        console.error(error);
        alert(error.message || "Bir hata oluştu.");
      }
    });
  }

  async function handleDelete() {
    const confirmed = confirm(
      "Bu ürünü silmek istediğinize emin misiniz?"
    );

    if (!confirmed) return;

    try {
      const res = await fetch(`${API_URL}/products/${productId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error();
      }

      alert("Ürün başarıyla silindi.");

      router.push("/products");
    } catch (error) {
      console.error(error);
      alert("Ürün silinemedi.");
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm font-medium text-slate-500">
        Ürün yükleniyor...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href={`/products/${productId}`}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Detaya Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">
            Ürün Düzenle
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {formData.name}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Ürün bilgilerini güncelleyin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <Trash2 size={18} />
            Ürünü Sil
          </button>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
          >
            <Save size={18} />
            {isPending
              ? "Kaydediliyor..."
              : "Değişiklikleri Kaydet"}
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
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-style"
                />
              </Field>

              <Field label="SKU Kodu">
                <input
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  className="input-style"
                />
              </Field>

              <Field label="Kategori">
                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="input-style"
                />
              </Field>

              <Field label="Durum">
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="input-style"
                >
                  <option value="ACTIVE">Aktif</option>
                  <option value="PASSIVE">Pasif</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Açıklama">
                  <textarea
                    rows={4}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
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
              description="Depo, birim ve minimum stok bilgilerini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Depo">
                <select
                  name="warehouseId"
                  value={formData.warehouseId}
                  onChange={handleChange}
                  className="input-style"
                >
                  <option value="">Depo seçin</option>

                  {warehouses.map((warehouse) => (
                    <option
                      key={warehouse.id}
                      value={warehouse.id}
                    >
                      {warehouse.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Birim">
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="input-style"
                >
                  <option>Adet</option>
                  <option>Koli</option>
                  <option>Kg</option>
                  <option>Litre</option>
                  <option>Metre</option>
                </select>
              </Field>

              <Field label="Minimum Stok Limiti">
                <input
                  type="number"
                  name="minStock"
                  value={formData.minStock}
                  onChange={handleChange}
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
              description="Barkod, alış ve satış fiyatlarını düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Barkod">
                <input
                  name="barcode"
                  value={formData.barcode}
                  onChange={handleChange}
                  className="input-style"
                />
              </Field>

              <Field label="Alış Fiyatı">
                <input
                  type="number"
                  name="purchasePrice"
                  value={formData.purchasePrice}
                  onChange={handleChange}
                  className="input-style"
                />
              </Field>

              <Field label="Satış Fiyatı">
                <input
                  type="number"
                  name="salePrice"
                  value={formData.salePrice}
                  onChange={handleChange}
                  className="input-style"
                />
              </Field>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Ürün Görseli
            </h2>

            <div className="mt-5 flex min-h-[250px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <ImagePlus size={28} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                Görsel upload yakında
              </p>
            </div>
          </div>
        </aside>
      </div>
    </form>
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
        <h2 className="text-lg font-bold text-slate-950">
          {title}
        </h2>

        <p className="text-sm text-slate-500">
          {description}
        </p>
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
      <span className="text-sm font-semibold text-slate-700">
        {label}
      </span>

      <div className="mt-2">{children}</div>
    </label>
  );
}