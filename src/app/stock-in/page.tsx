"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDownToLine,
  ArrowLeft,
  Barcode,
  Boxes,
  CalendarDays,
  CheckCircle2,
  FileText,
  Package,
  Plus,
  Save,
  Truck,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

const inputClass =
  "h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500";

const textareaClass =
  "w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

type Product = {
  id: string;
  name: string;
  sku: string;
  barcode?: string | null;
  category?: string | null;
  unit: string;
};

type Warehouse = {
  id: string;
  name: string;
  code: string;
};

export default function StockInPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);

  const [formData, setFormData] = useState({
    productId: "",
    warehouseId: "",
    quantity: 1,
    documentNo: "",
    responsible: "",
    location: "",
    note: "",
    supplier: "",
    operationType: "Satın Alma",
    date: new Date().toISOString().slice(0, 10),
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === formData.productId),
    [products, formData.productId]
  );

  const selectedWarehouse = useMemo(
    () => warehouses.find((warehouse) => warehouse.id === formData.warehouseId),
    [warehouses, formData.warehouseId]
  );

  async function fetchInitialData() {
    try {
      const [productsRes, warehousesRes] = await Promise.all([
        fetch(`${API_URL}/products`),
        fetch(`${API_URL}/warehouses`),
      ]);

      if (!productsRes.ok || !warehousesRes.ok) {
        throw new Error();
      }

      setProducts(await productsRes.json());
      setWarehouses(await warehousesRes.json());
    } catch (error) {
      console.error(error);
      alert("Ürün veya depo bilgileri alınamadı.");
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "quantity" ? Number(value) : value,
    }));
  }

  function handleBarcodeSearch() {
    const barcode = window.prompt("Okutulan/girilen barkodu yaz:");

    if (!barcode) return;

    const product = products.find((item) => item.barcode === barcode.trim());

    if (!product) {
      alert("Bu barkoda ait ürün bulunamadı.");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      productId: product.id,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!formData.productId) {
      alert("Lütfen ürün seçin.");
      return;
    }

    if (!formData.warehouseId) {
      alert("Lütfen depo seçin.");
      return;
    }

    if (formData.quantity <= 0) {
      alert("Giriş miktarı 1 veya daha büyük olmalı.");
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch(`${API_URL}/stock-movements/in`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: formData.productId,
            warehouseId: formData.warehouseId,
            quantity: formData.quantity,
            documentNo: formData.documentNo || undefined,
            responsible: formData.responsible || formData.supplier || undefined,
            location: formData.location || undefined,
            note:
              formData.note ||
              `${formData.operationType} - Tarih: ${formData.date}`,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Stok girişi kaydedilemedi.");
        }

        alert("Stok girişi başarıyla kaydedildi.");
        router.push("/movements");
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

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          <Save size={18} />
          {isPending ? "Kaydediliyor..." : "Girişi Kaydet"}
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
                <select
                  name="productId"
                  value={formData.productId}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Ürün seçin</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Barkod">
                <div className="flex gap-2">
                  <input
                    value={selectedProduct?.barcode ?? ""}
                    readOnly
                    placeholder="Ürün seçildiğinde dolar"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={handleBarcodeSearch}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm hover:bg-slate-800"
                  >
                    <Barcode size={20} />
                  </button>
                </div>
              </Field>

              <Field label="SKU">
                <input
                  value={selectedProduct?.sku ?? ""}
                  readOnly
                  placeholder="Ürün seçildiğinde dolar"
                  className={inputClass}
                />
              </Field>

              <Field label="Kategori">
                <input
                  value={selectedProduct?.category ?? ""}
                  readOnly
                  placeholder="Ürün seçildiğinde dolar"
                  className={inputClass}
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
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min={1}
                  className={inputClass}
                />
              </Field>

              <Field label="Birim">
                <input
                  value={selectedProduct?.unit ?? "-"}
                  readOnly
                  className={inputClass}
                />
              </Field>

              <Field label="Birim Maliyet">
                <input
                  placeholder="Opsiyonel"
                  className={inputClass}
                />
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
                <select
                  name="warehouseId"
                  value={formData.warehouseId}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Depo seçin</option>
                  {warehouses.map((warehouse) => (
                    <option key={warehouse.id} value={warehouse.id}>
                      {warehouse.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Raf / Lokasyon">
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="A-12 / Raf 3"
                  className={inputClass}
                />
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
              <Field label="Tedarikçi / Sorumlu">
                <input
                  name="supplier"
                  value={formData.supplier}
                  onChange={handleChange}
                  placeholder="Örn: ABC Tedarik Ltd."
                  className={inputClass}
                />
              </Field>

              <Field label="Belge No">
                <input
                  name="documentNo"
                  value={formData.documentNo}
                  onChange={handleChange}
                  placeholder="IRS-2026-0001"
                  className={inputClass}
                />
              </Field>

              <Field label="Giriş Tarihi">
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>

              <Field label="İşlem Tipi">
                <select
                  name="operationType"
                  value={formData.operationType}
                  onChange={handleChange}
                  className={inputClass}
                >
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
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                    placeholder="Stok girişi için açıklama yazın..."
                    className={textareaClass}
                  />
                </Field>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Giriş Özeti</h2>
            <p className="mt-1 text-sm text-slate-500">
              Yapılacak stok girişinin kısa operasyon özeti.
            </p>

            <div className="mt-5 rounded-3xl bg-white p-5 shadow-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <ArrowDownToLine size={30} />
              </div>

              <div className="mt-5 space-y-3">
                <SummaryItem label="Ürün" value={selectedProduct?.name ?? "-"} />
                <SummaryItem
                  label="Depo"
                  value={selectedWarehouse?.name ?? "-"}
                />
                <SummaryItem
                  label="Miktar"
                  value={`${formData.quantity || 0} ${
                    selectedProduct?.unit ?? ""
                  }`}
                />
                <SummaryItem label="Belge" value={formData.documentNo || "-"} />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              Hızlı İşlemler
            </h2>

            <div className="mt-5 space-y-3">
              <QuickLink
                href="/products/create"
                icon={Plus}
                title="Yeni Ürün Ekle"
                description="Ürün sistemde yoksa ekleyin."
              />
              <QuickLink
                href="/warehouses/create"
                icon={Warehouse}
                title="Yeni Depo Ekle"
                description="Yeni depo kaydı oluşturun."
              />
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
              <ChecklistItem
                icon={Package}
                text="Ürün seçildi"
                done={Boolean(formData.productId)}
              />
              <ChecklistItem
                icon={Boxes}
                text="Miktar girildi"
                done={formData.quantity > 0}
              />
              <ChecklistItem
                icon={Warehouse}
                text="Depo seçildi"
                done={Boolean(formData.warehouseId)}
              />
              <ChecklistItem
                icon={CalendarDays}
                text="Tarih belirlendi"
                done={Boolean(formData.date)}
              />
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
      <span className="text-sm font-bold text-slate-800">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function ChecklistItem({
  icon: Icon,
  text,
  done,
}: {
  icon: React.ElementType;
  text: string;
  done: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
          <Icon size={17} />
        </div>
        <p className="text-sm font-semibold text-slate-700">{text}</p>
      </div>

      {done && <CheckCircle2 size={18} className="text-emerald-600" />}
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-right text-sm font-bold text-slate-950">{value}</p>
    </div>
  );
}

function QuickLink({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string;
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 transition hover:bg-blue-50"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900">{title}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </Link>
  );
}