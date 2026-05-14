"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Save,
  ShieldCheck,
  UserRound,
  Warehouse,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

const inputClass =
  "h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

const textareaClass =
  "w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

export default function CreateWarehousePage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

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
    description: "",
    status: "ACTIVE",
  });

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

    if (!formData.name.trim()) {
      alert("Depo adı zorunludur.");
      return;
    }

    if (!formData.code.trim()) {
      alert("Depo kodu zorunludur.");
      return;
    }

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

        const res = await fetch(`${API_URL}/warehouses`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Depo oluşturulamadı.");
        }

        alert("Depo başarıyla oluşturuldu.");
        router.push("/warehouses");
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
            href="/warehouses"
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Depolara Dön
          </Link>

          <p className="text-sm font-medium text-blue-600">Yeni Depo</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">Depo Ekle</h1>
          <p className="mt-1 text-sm text-slate-500">
            Yeni depo kaydı, konum ve sorumlu kişi bilgilerini girin.
          </p>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          <Save size={18} />
          {isPending ? "Kaydediliyor..." : "Depoyu Kaydet"}
        </button>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <Card>
            <SectionTitle
              icon={Warehouse}
              color="bg-blue-50 text-blue-600"
              title="Temel Depo Bilgileri"
              description="Depo adı, depo kodu ve depo türü bilgilerini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Depo Adı">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Örn: Merkez Depo"
                  className={inputClass}
                  required
                />
              </Field>

              <Field label="Depo Kodu">
                <input
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder="WH-001"
                  className={inputClass}
                  required
                />
              </Field>

              <Field label="Depo Türü">
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Depo türü seçin</option>
                  <option>Merkez Depo</option>
                  <option>Şube Depo</option>
                  <option>Geçici Depo</option>
                  <option>İade Deposu</option>
                </select>
              </Field>

              <Field label="Durum">
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="ACTIVE">Aktif</option>
                  <option value="PASSIVE">Pasif</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Açıklama">
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Depo açıklaması yazın..."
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
              description="Depo adresi, şehir ve ilçe bilgilerini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Şehir">
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Örn: İstanbul"
                  className={inputClass}
                />
              </Field>

              <Field label="İlçe">
                <input
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  placeholder="Örn: Başakşehir"
                  className={inputClass}
                />
              </Field>

              <div className="md:col-span-2">
                <Field label="Açık Adres">
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Mahalle, cadde, sokak, bina no..."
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
              description="Depodan sorumlu personel ve iletişim bilgilerini girin."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Sorumlu Ad Soyad">
                <input
                  name="manager"
                  value={formData.manager}
                  onChange={handleChange}
                  placeholder="Örn: Ahmet Yılmaz"
                  className={inputClass}
                />
              </Field>

              <Field label="Telefon">
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+90 5xx xxx xx xx"
                  className={inputClass}
                />
              </Field>

              <Field label="E-posta">
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="ornek@mail.com"
                  className={inputClass}
                />
              </Field>

              <Field label="Kapasite">
                <input
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  type="number"
                  min={0}
                  placeholder="Örn: 25000"
                  className={inputClass}
                />
              </Field>
            </div>
          </Card>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Depo Önizleme</h2>
            <p className="mt-1 text-sm text-slate-500">
              Kaydedilecek depo için kısa özet alanı.
            </p>

            <div className="mt-5 rounded-3xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Building2 size={30} />
              </div>

              <p className="mt-4 text-sm font-bold text-slate-900">
                {formData.name || "Yeni Depo Kaydı"}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {formData.code || "Depo kodu bekleniyor"}
              </p>

              <div className="mt-5 space-y-3 text-left">
                <SummaryItem label="Şehir" value={formData.city || "-"} />
                <SummaryItem label="İlçe" value={formData.district || "-"} />
                <SummaryItem
                  label="Kapasite"
                  value={String(formData.capacity || 0)}
                />
                <SummaryItem
                  label="Durum"
                  value={formData.status === "ACTIVE" ? "Aktif" : "Pasif"}
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-orange-200 bg-orange-50 p-5">
            <div className="flex gap-3">
              <ShieldCheck className="mt-0.5 text-orange-600" size={22} />
              <div>
                <h3 className="font-bold text-orange-900">Operasyon notu</h3>
                <p className="mt-2 text-sm leading-6 text-orange-800">
                  Yeni depo oluşturulduktan sonra stok giriş ve çıkış
                  işlemlerinde seçilebilir hale gelir.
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

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-right text-sm font-bold text-slate-950">{value}</p>
    </div>
  );
}