"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Save,
  ShieldCheck,
  Trash2,
  UserRound,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

const inputClass =
  "h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

const textareaClass =
  "w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

export default function EditWarehousePage() {
  const params = useParams();
  const router = useRouter();
  const warehouseId = params.id as string;

  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    type: "",
    city: "",
    district: "",
    address: "",
    manager: "",
    phone: "",
    email: "",
    capacity: 0,
    status: "ACTIVE",
    description: "",
  });

  useEffect(() => {
    fetchWarehouse();
  }, []);

  async function fetchWarehouse() {
    try {
      const res = await fetch(`${API_URL}/warehouses/${warehouseId}`);

      if (!res.ok) throw new Error();

      const warehouse = await res.json();

      setFormData({
        name: warehouse.name ?? "",
        code: warehouse.code ?? "",
        type: warehouse.type ?? "",
        city: warehouse.city ?? "",
        district: warehouse.district ?? "",
        address: warehouse.address ?? "",
        manager: warehouse.manager ?? "",
        phone: warehouse.phone ?? "",
        email: warehouse.email ?? "",
        capacity: warehouse.capacity ?? 0,
        status: warehouse.status ?? "ACTIVE",
        description: warehouse.description ?? "",
      });
    } catch (error) {
      console.error(error);
      alert("Depo bilgileri alınamadı.");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "capacity" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    startTransition(async () => {
      try {
        const payload = {
          ...formData,
          type: formData.type || undefined,
          city: formData.city || undefined,
          district: formData.district || undefined,
          address: formData.address || undefined,
          manager: formData.manager || undefined,
          phone: formData.phone || undefined,
          email: formData.email || undefined,
          description: formData.description || undefined,
        };

        const res = await fetch(`${API_URL}/warehouses/${warehouseId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Depo güncellenemedi.");
        }

        alert("Depo başarıyla güncellendi.");
        router.push(`/warehouses/${warehouseId}`);
      } catch (error: any) {
        console.error(error);
        alert(error.message || "Bir hata oluştu.");
      }
    });
  }

  async function handleDelete() {
    if (!confirm("Bu depoyu silmek istediğine emin misin?")) return;

    try {
      const res = await fetch(`${API_URL}/warehouses/${warehouseId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error();

      alert("Depo başarıyla silindi.");
      router.push("/warehouses");
    } catch (error) {
      console.error(error);
      alert("Depo silinemedi.");
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm font-medium text-slate-500">
        Depo yükleniyor...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <Link
            href={`/warehouses/${warehouseId}`}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Detaya Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Depo Düzenle</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">
            {formData.name}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Depo bilgilerini, konumunu, sorumlu kişiyi ve kapasite bilgisini güncelleyin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <Trash2 size={18} />
            Depoyu Sil
          </button>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
          >
            <Save size={18} />
            {isPending ? "Kaydediliyor..." : "Değişiklikleri Kaydet"}
          </button>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <Card>
            <SectionTitle
              icon={Warehouse}
              color="bg-blue-50 text-blue-600"
              title="Temel Depo Bilgileri"
              description="Depo adı, depo kodu, türü ve açıklamasını düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Depo Adı">
                <input name="name" value={formData.name} onChange={handleChange} className={inputClass} />
              </Field>

              <Field label="Depo Kodu">
                <input name="code" value={formData.code} onChange={handleChange} className={inputClass} />
              </Field>

              <Field label="Depo Türü">
                <select name="type" value={formData.type} onChange={handleChange} className={inputClass}>
                  <option value="">Depo türü seçin</option>
                  <option>Merkez Depo</option>
                  <option>Şube Depo</option>
                  <option>Geçici Depo</option>
                  <option>İade Deposu</option>
                </select>
              </Field>

              <Field label="Durum">
                <select name="status" value={formData.status} onChange={handleChange} className={inputClass}>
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
                    className={textareaClass}
                  />
                </Field>
              </div>
            </div>
          </Card>

          <Card>
            <SectionTitle
              icon={MapPin}
              color="bg-emerald-50 text-emerald-600"
              title="Konum Bilgileri"
              description="Şehir, ilçe ve açık adres bilgisini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Şehir">
                <input name="city" value={formData.city} onChange={handleChange} className={inputClass} />
              </Field>

              <Field label="İlçe">
                <input name="district" value={formData.district} onChange={handleChange} className={inputClass} />
              </Field>

              <div className="md:col-span-2">
                <Field label="Açık Adres">
                  <textarea
                    rows={4}
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={textareaClass}
                  />
                </Field>
              </div>
            </div>
          </Card>

          <Card>
            <SectionTitle
              icon={UserRound}
              color="bg-violet-50 text-violet-600"
              title="Sorumlu Kişi"
              description="Depodan sorumlu personel ve iletişim bilgilerini düzenleyin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Sorumlu Ad Soyad">
                <input name="manager" value={formData.manager} onChange={handleChange} className={inputClass} />
              </Field>

              <Field label="Telefon">
                <input name="phone" value={formData.phone} onChange={handleChange} className={inputClass} />
              </Field>

              <Field label="E-posta">
                <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} />
              </Field>

              <Field label="Kapasite">
                <input
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>
            </div>
          </Card>
        </section>

        <aside className="space-y-6">
          <Card>
            <h2 className="text-lg font-bold text-slate-950">Depo Özeti</h2>

            <div className="mt-5 flex min-h-[230px] flex-col items-center justify-center rounded-3xl bg-slate-50 p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <Building2 size={30} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-800">
                {formData.name || "Depo adı"}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {(formData.city || "-") + " / " + (formData.district || "-")}
              </p>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-slate-950">Kayıt Özeti</h2>

            <div className="mt-5 space-y-3">
              <SummaryItem label="Depo Kodu" value={formData.code || "-"} />
              <SummaryItem label="Depo Türü" value={formData.type || "-"} />
              <SummaryItem label="Sorumlu" value={formData.manager || "-"} />
              <SummaryItem label="Kapasite" value={formData.capacity.toLocaleString("tr-TR")} />
              <SummaryItem label="Durum" value={formData.status === "ACTIVE" ? "Aktif" : "Pasif"} />
            </div>
          </Card>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex gap-3">
              <ShieldCheck className="mt-0.5 text-blue-600" size={22} />
              <div>
                <h3 className="font-bold text-blue-900">Düzenleme notu</h3>
                <p className="mt-2 text-sm leading-6 text-blue-800">
                  Depo bilgileri güncellendiğinde mevcut ürün ve stok hareketleri korunur.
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