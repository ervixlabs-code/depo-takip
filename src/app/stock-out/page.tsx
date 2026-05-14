"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpFromLine,
  Barcode,
  Boxes,
  CalendarDays,
  CheckCircle2,
  FileText,
  Package,
  Save,
  UserRound,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

const inputClass =
  "h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500";

const textareaClass =
  "w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-4 focus:ring-red-100";

type WarehouseStock = {
  warehouseId: string;
  quantity: number;
  minStock: number;
  unit: string;
  warehouse: {
    id: string;
    name: string;
    code: string;
  };
};

type Product = {
  id: string;
  name: string;
  sku: string;
  barcode?: string | null;
  category?: string | null;
  unit: string;
  minStock: number;
  warehouseStocks: WarehouseStock[];
};

type Warehouse = {
  id: string;
  name: string;
  code: string;
};

export default function StockOutPage() {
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
    reason: "Satış",
    priority: "Normal",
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

  const selectedWarehouseStock = useMemo(() => {
    if (!selectedProduct || !formData.warehouseId) return undefined;

    return selectedProduct.warehouseStocks.find(
      (stock) => stock.warehouseId === formData.warehouseId
    );
  }, [selectedProduct, formData.warehouseId]);

  const availableWarehouses = useMemo(() => {
    if (!selectedProduct) return warehouses;

    const stockWarehouseIds = selectedProduct.warehouseStocks.map(
      (stock) => stock.warehouseId
    );

    return warehouses.filter((warehouse) =>
      stockWarehouseIds.includes(warehouse.id)
    );
  }, [warehouses, selectedProduct]);

  const currentStock = selectedWarehouseStock?.quantity ?? 0;
  const minStock = selectedWarehouseStock?.minStock ?? selectedProduct?.minStock ?? 0;
  const nextStock = currentStock - formData.quantity;
  const isOverStock = Boolean(formData.warehouseId) && formData.quantity > currentStock;
  const willBeCritical = Boolean(formData.warehouseId) && nextStock <= minStock;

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

    setFormData((prev) => {
      const next = {
        ...prev,
        [name]: name === "quantity" ? Number(value) : value,
      };

      if (name === "productId") {
        next.warehouseId = "";
      }

      return next;
    });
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
      warehouseId: "",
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
      alert("Çıkış miktarı 1 veya daha büyük olmalı.");
      return;
    }

    if (formData.quantity > currentStock) {
      alert(`Yetersiz stok. Mevcut stok: ${currentStock}`);
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch(`${API_URL}/stock-movements/out`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: formData.productId,
            warehouseId: formData.warehouseId,
            quantity: formData.quantity,
            documentNo: formData.documentNo || undefined,
            responsible: formData.responsible || undefined,
            location: formData.location || undefined,
            note:
              formData.note ||
              `${formData.reason} - Öncelik: ${formData.priority} - Tarih: ${formData.date}`,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Stok çıkışı kaydedilemedi.");
        }

        alert("Stok çıkışı başarıyla kaydedildi.");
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
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-red-600"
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

        <button
          type="submit"
          disabled={isPending || isOverStock}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
        >
          <Save size={18} />
          {isPending ? "Kaydediliyor..." : "Çıkışı Kaydet"}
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

              <Field label="Mevcut Stok">
                <input
                  value={
                    formData.warehouseId
                      ? `${currentStock} ${selectedProduct?.unit ?? ""}`
                      : "Depo seçildiğinde gösterilir"
                  }
                  readOnly
                  className={inputClass}
                />
              </Field>

              <Field label="Minimum Stok">
                <input
                  value={
                    formData.warehouseId
                      ? `${minStock} ${selectedProduct?.unit ?? ""}`
                      : "Depo seçildiğinde gösterilir"
                  }
                  readOnly
                  className={inputClass}
                />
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

              <Field label="Çıkış Nedeni">
                <select
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Satış</option>
                  <option>Kullanım</option>
                  <option>Fire / Hasar</option>
                  <option>İade Çıkışı</option>
                  <option>Sayım Eksikliği</option>
                  <option>Manuel Düzeltme</option>
                </select>
              </Field>
            </div>

            {isOverStock && (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
                Çıkış miktarı mevcut stoktan fazla olamaz. Mevcut stok:{" "}
                {currentStock}
              </div>
            )}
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
                <select
                  name="warehouseId"
                  value={formData.warehouseId}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={!formData.productId}
                >
                  <option value="">
                    {formData.productId ? "Depo seçin" : "Önce ürün seçin"}
                  </option>

                  {availableWarehouses.map((warehouse) => (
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
              icon={UserRound}
              color="bg-orange-50 text-orange-600"
              title="Talep ve Belge Bilgileri"
              description="Talep eden kişi, belge numarası ve işlem tarihini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Talep Eden / Sorumlu">
                <input
                  name="responsible"
                  value={formData.responsible}
                  onChange={handleChange}
                  placeholder="Örn: Mehmet Kaya"
                  className={inputClass}
                />
              </Field>

              <Field label="Belge No">
                <input
                  name="documentNo"
                  value={formData.documentNo}
                  onChange={handleChange}
                  placeholder="CIK-2026-0001"
                  className={inputClass}
                />
              </Field>

              <Field label="Çıkış Tarihi">
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>

              <Field label="İşlem Önceliği">
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Normal</option>
                  <option>Acil</option>
                  <option>Kritik</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Not">
                  <textarea
                    rows={4}
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                    placeholder="Stok çıkışı için açıklama yazın..."
                    className={textareaClass}
                  />
                </Field>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-red-200 bg-gradient-to-br from-red-50 to-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Çıkış Özeti</h2>
            <p className="mt-1 text-sm text-slate-500">
              Yapılacak stok çıkışının operasyon özeti.
            </p>

            <div className="mt-5 rounded-3xl bg-white p-5 shadow-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <ArrowUpFromLine size={30} />
              </div>

              <div className="mt-5 space-y-3">
                <SummaryItem label="Ürün" value={selectedProduct?.name ?? "-"} />
                <SummaryItem label="Depo" value={selectedWarehouse?.name ?? "-"} />
                <SummaryItem
                  label="Mevcut Stok"
                  value={`${currentStock} ${selectedProduct?.unit ?? ""}`}
                />
                <SummaryItem
                  label="Çıkış"
                  value={`${formData.quantity || 0} ${selectedProduct?.unit ?? ""}`}
                />
                <SummaryItem
                  label="Kalan"
                  value={
                    formData.warehouseId
                      ? `${Math.max(nextStock, 0)} ${selectedProduct?.unit ?? ""}`
                      : "-"
                  }
                />
              </div>
            </div>
          </div>

          {willBeCritical && !isOverStock && (
            <div className="rounded-3xl border border-orange-200 bg-orange-50 p-5">
              <div className="flex gap-3">
                <AlertTriangle className="mt-0.5 text-orange-600" size={22} />
                <div>
                  <h3 className="font-bold text-orange-900">
                    Kritik stok uyarısı
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-orange-800">
                    Bu işlemden sonra ürün minimum stok seviyesine yaklaşır veya
                    altına düşer.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="rounded-3xl border border-red-200 bg-red-50 p-5">
            <div className="flex gap-3">
              <AlertTriangle className="mt-0.5 text-red-600" size={22} />
              <div>
                <h3 className="font-bold text-red-900">Stok kontrolü</h3>
                <p className="mt-2 text-sm leading-6 text-red-800">
                  Çıkış miktarı mevcut stoktan fazla olmamalı. Backend de bu
                  kontrolü tekrar yapar.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Kayıt Kontrolü</h2>

            <div className="mt-5 space-y-3">
              <ChecklistItem icon={Package} text="Ürün seçildi" done={Boolean(formData.productId)} />
              <ChecklistItem icon={Boxes} text="Çıkış miktarı girildi" done={formData.quantity > 0 && !isOverStock} />
              <ChecklistItem icon={Warehouse} text="Depo seçildi" done={Boolean(formData.warehouseId)} />
              <ChecklistItem icon={CalendarDays} text="Tarih belirlendi" done={Boolean(formData.date)} />
              <ChecklistItem icon={FileText} text="Belge bilgisi kontrol edildi" done={Boolean(formData.documentNo)} />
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
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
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