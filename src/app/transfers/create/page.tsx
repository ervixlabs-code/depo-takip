"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRightLeft,
  Barcode,
  Boxes,
  CalendarDays,
  CheckCircle2,
  FileText,
  Package,
  Save,
  Truck,
  UserRound,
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
  warehouseStocks: {
    warehouseId: string;
    quantity: number;
  }[];
};

type Warehouse = {
  id: string;
  name: string;
  code: string;
};

export default function CreateTransferPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);

  const [formData, setFormData] = useState({
    productId: "",
    fromWarehouseId: "",
    toWarehouseId: "",
    quantity: 1,
    unit: "Adet",
    status: "PENDING",
    fromLocation: "",
    toLocation: "",
    responsible: "",
    documentNo: "",
    transferDate: new Date().toISOString().slice(0, 10),
    note: "",
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  const selectedProduct = useMemo(
    () => products.find((item) => item.id === formData.productId),
    [products, formData.productId]
  );

  const selectedFromWarehouse = useMemo(
    () => warehouses.find((item) => item.id === formData.fromWarehouseId),
    [warehouses, formData.fromWarehouseId]
  );

  const selectedToWarehouse = useMemo(
    () => warehouses.find((item) => item.id === formData.toWarehouseId),
    [warehouses, formData.toWarehouseId]
  );

  const availableFromWarehouses = useMemo(() => {
    if (!selectedProduct) return warehouses;

    const ids = selectedProduct.warehouseStocks.map((stock) => stock.warehouseId);
    return warehouses.filter((warehouse) => ids.includes(warehouse.id));
  }, [selectedProduct, warehouses]);

  const currentStock =
    selectedProduct?.warehouseStocks.find(
      (stock) => stock.warehouseId === formData.fromWarehouseId
    )?.quantity ?? 0;

  const isSameWarehouse =
    Boolean(formData.fromWarehouseId) &&
    formData.fromWarehouseId === formData.toWarehouseId;

  const isOverStock =
    Boolean(formData.fromWarehouseId) && formData.quantity > currentStock;

  async function fetchInitialData() {
    try {
      const [productsRes, warehousesRes] = await Promise.all([
        fetch(`${API_URL}/products`),
        fetch(`${API_URL}/warehouses`),
      ]);

      if (!productsRes.ok || !warehousesRes.ok) {
        throw new Error();
      }

      const productData = await productsRes.json();
      const warehouseData = await warehousesRes.json();

      setProducts(productData);
      setWarehouses(warehouseData);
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
        next.fromWarehouseId = "";
        next.toWarehouseId = "";
        const product = products.find((item) => item.id === value);
        next.unit = product?.unit ?? "Adet";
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
      fromWarehouseId: "",
      toWarehouseId: "",
      unit: product.unit,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!formData.productId) return alert("Lütfen ürün seçin.");
    if (!formData.fromWarehouseId) return alert("Lütfen kaynak depo seçin.");
    if (!formData.toWarehouseId) return alert("Lütfen hedef depo seçin.");
    if (isSameWarehouse) return alert("Kaynak ve hedef depo aynı olamaz.");
    if (formData.quantity <= 0) return alert("Transfer miktarı 1 veya daha büyük olmalı.");
    if (isOverStock) return alert(`Yetersiz stok. Mevcut stok: ${currentStock}`);

    startTransition(async () => {
      try {
        const res = await fetch(`${API_URL}/transfers`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: formData.productId,
            fromWarehouseId: formData.fromWarehouseId,
            toWarehouseId: formData.toWarehouseId,
            quantity: formData.quantity,
            unit: formData.unit,
            status: formData.status,
            fromLocation: formData.fromLocation || undefined,
            toLocation: formData.toLocation || undefined,
            responsible: formData.responsible || undefined,
            documentNo: formData.documentNo || undefined,
            transferDate: formData.transferDate || undefined,
            note: formData.note || undefined,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Transfer oluşturulamadı.");
        }

        alert("Transfer başarıyla oluşturuldu.");
        router.push(`/transfers/${data.id}`);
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
            href="/transfers"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Transferlere Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Yeni Transfer</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            Transfer Oluştur
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ürünü kaynak depodan hedef depoya aktarmak için transfer kaydı oluşturun.
          </p>
        </div>

        <button
          type="submit"
          disabled={isPending || isOverStock || isSameWarehouse}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          <Save size={18} />
          {isPending ? "Kaydediliyor..." : "Transferi Kaydet"}
        </button>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <Card>
            <SectionTitle
              icon={Package}
              color="bg-blue-50 text-blue-600"
              title="Ürün Bilgileri"
              description="Transfer edilecek ürünü seçin veya barkod ile bulun."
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
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white hover:bg-slate-800"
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
          </Card>

          <Card>
            <SectionTitle
              icon={Warehouse}
              color="bg-emerald-50 text-emerald-600"
              title="Depo Rotası"
              description="Transferin yapılacağı kaynak ve hedef depoyu seçin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Kaynak Depo">
                <select
                  name="fromWarehouseId"
                  value={formData.fromWarehouseId}
                  onChange={handleChange}
                  disabled={!formData.productId}
                  className={inputClass}
                >
                  <option value="">
                    {formData.productId ? "Kaynak depo seçin" : "Önce ürün seçin"}
                  </option>

                  {availableFromWarehouses.map((warehouse) => (
                    <option key={warehouse.id} value={warehouse.id}>
                      {warehouse.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Hedef Depo">
                <select
                  name="toWarehouseId"
                  value={formData.toWarehouseId}
                  onChange={handleChange}
                  disabled={!formData.productId}
                  className={inputClass}
                >
                  <option value="">
                    {formData.productId ? "Hedef depo seçin" : "Önce ürün seçin"}
                  </option>

                  {warehouses
                    .filter((warehouse) => warehouse.id !== formData.fromWarehouseId)
                    .map((warehouse) => (
                      <option key={warehouse.id} value={warehouse.id}>
                        {warehouse.name}
                      </option>
                    ))}
                </select>
              </Field>

              <Field label="Kaynak Raf / Lokasyon">
                <input
                  name="fromLocation"
                  value={formData.fromLocation}
                  onChange={handleChange}
                  placeholder="A-12 / Raf 3"
                  className={inputClass}
                />
              </Field>

              <Field label="Hedef Raf / Lokasyon">
                <input
                  name="toLocation"
                  value={formData.toLocation}
                  onChange={handleChange}
                  placeholder="B-04 / Raf 1"
                  className={inputClass}
                />
              </Field>
            </div>

            {isSameWarehouse && (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
                Kaynak ve hedef depo aynı seçilemez.
              </div>
            )}
          </Card>

          <Card>
            <SectionTitle
              icon={Boxes}
              color="bg-violet-50 text-violet-600"
              title="Transfer Miktarı"
              description="Aktarılacak ürün miktarı ve birim bilgisini girin."
            />

            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Mevcut Stok">
                <input
                  value={
                    formData.fromWarehouseId
                      ? `${currentStock} ${selectedProduct?.unit ?? ""}`
                      : "Kaynak depo seçildiğinde gösterilir"
                  }
                  className={inputClass}
                  readOnly
                />
              </Field>

              <Field label="Transfer Miktarı">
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
                <input value={selectedProduct?.unit ?? formData.unit} readOnly className={inputClass} />
              </Field>
            </div>

            {isOverStock && (
              <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
                Transfer miktarı kaynak depodaki mevcut stoktan fazla olamaz.
                Mevcut stok: {currentStock}
              </div>
            )}
          </Card>

          <Card>
            <SectionTitle
              icon={Truck}
              color="bg-orange-50 text-orange-600"
              title="Sevkiyat ve Sorumlu Bilgileri"
              description="Transfer tarihi, sorumlu kişi ve transfer durumu bilgilerini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Sorumlu Kişi">
                <input
                  name="responsible"
                  value={formData.responsible}
                  onChange={handleChange}
                  placeholder="Örn: Ahmet Yılmaz"
                  className={inputClass}
                />
              </Field>

              <Field label="Transfer Durumu">
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="PENDING">Beklemede</option>
                  <option value="COMPLETED">Tamamlandı</option>
                  <option value="CANCELLED">İptal</option>
                </select>
              </Field>

              <Field label="Transfer Tarihi">
                <input
                  type="date"
                  name="transferDate"
                  value={formData.transferDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>

              <Field label="Belge No">
                <input
                  name="documentNo"
                  value={formData.documentNo}
                  onChange={handleChange}
                  placeholder="TRF-DOC-0001"
                  className={inputClass}
                />
              </Field>

              <div className="md:col-span-2">
                <Field label="Not">
                  <textarea
                    rows={4}
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                    placeholder="Transfer işlemi için açıklama yazın..."
                    className={textareaClass}
                  />
                </Field>
              </div>
            </div>
          </Card>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Transfer Özeti</h2>
            <p className="mt-1 text-sm text-slate-500">
              Depolar arası aktarım için operasyon özeti.
            </p>

            <div className="mt-5 rounded-3xl bg-white p-5 shadow-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <ArrowRightLeft size={30} />
              </div>

              <div className="mt-5 space-y-3">
                <SummaryItem label="Ürün" value={selectedProduct?.name ?? "-"} />
                <SummaryItem label="Kaynak" value={selectedFromWarehouse?.name ?? "-"} />
                <SummaryItem label="Hedef" value={selectedToWarehouse?.name ?? "-"} />
                <SummaryItem
                  label="Miktar"
                  value={`${formData.quantity || 0} ${selectedProduct?.unit ?? ""}`}
                />
              </div>
            </div>
          </div>

          <Card>
            <h2 className="text-lg font-bold text-slate-950">Transfer Akışı</h2>

            <div className="mt-5 space-y-3">
              <ChecklistItem icon={Package} text="Ürün seçildi" done={Boolean(formData.productId)} />
              <ChecklistItem icon={Warehouse} text="Kaynak depo seçildi" done={Boolean(formData.fromWarehouseId)} />
              <ChecklistItem icon={Warehouse} text="Hedef depo seçildi" done={Boolean(formData.toWarehouseId) && !isSameWarehouse} />
              <ChecklistItem icon={Boxes} text="Miktar uygun" done={formData.quantity > 0 && !isOverStock} />
              <ChecklistItem icon={UserRound} text="Sorumlu belirlendi" done={Boolean(formData.responsible)} />
              <ChecklistItem icon={CalendarDays} text="Tarih belirlendi" done={Boolean(formData.transferDate)} />
            </div>
          </Card>

          <div className="rounded-3xl border border-orange-200 bg-orange-50 p-5">
            <div className="flex gap-3">
              <FileText className="mt-0.5 text-orange-600" size={22} />
              <div>
                <h3 className="font-bold text-orange-900">Transfer notu</h3>
                <p className="mt-2 text-sm leading-6 text-orange-800">
                  Tamamlandı seçilirse kaynak depodan stok düşer ve hedef depoya
                  stok eklenir. Beklemede seçilirse sadece transfer kaydı oluşur.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      {children}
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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-slate-800">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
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