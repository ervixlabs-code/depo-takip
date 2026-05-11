import {
  Bell,
  Building2,
  Database,
  LockKeyhole,
  Mail,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Panel Yönetimi</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">Ayarlar</h1>
          <p className="mt-1 text-sm text-slate-500">
            Şirket, kullanıcı, bildirim ve sistem ayarlarını yönetin.
          </p>
        </div>

        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
          <Save size={18} />
          Ayarları Kaydet
        </button>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="space-y-6">
          <Card
            icon={Building2}
            title="Şirket Bilgileri"
            description="Panelde kullanılacak firma ve iletişim bilgileri."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Firma Adı">
                <input defaultValue="Depo Takip" className="input-style" />
              </Field>

              <Field label="Yetkili Kişi">
                <input defaultValue="Admin Kullanıcı" className="input-style" />
              </Field>

              <Field label="E-posta">
                <input defaultValue="admin@mail.com" className="input-style" />
              </Field>

              <Field label="Telefon">
                <input defaultValue="+90 5xx xxx xx xx" className="input-style" />
              </Field>

              <div className="md:col-span-2">
                <Field label="Adres">
                  <textarea
                    rows={4}
                    defaultValue="İstanbul / Türkiye"
                    className="textarea-style"
                  />
                </Field>
              </div>
            </div>
          </Card>

          <Card
            icon={UserRound}
            title="Kullanıcı Profili"
            description="Admin kullanıcısının profil bilgileri."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Ad Soyad">
                <input defaultValue="Admin" className="input-style" />
              </Field>

              <Field label="Rol">
                <select defaultValue="Yönetici" className="input-style">
                  <option>Yönetici</option>
                  <option>Depo Sorumlusu</option>
                  <option>Operasyon Kullanıcısı</option>
                </select>
              </Field>

              <Field label="Dil">
                <select defaultValue="Türkçe" className="input-style">
                  <option>Türkçe</option>
                  <option>English</option>
                </select>
              </Field>

              <Field label="Zaman Dilimi">
                <select defaultValue="Europe/Istanbul" className="input-style">
                  <option>Europe/Istanbul</option>
                  <option>UTC</option>
                </select>
              </Field>
            </div>
          </Card>

          <Card
            icon={Bell}
            title="Bildirim Ayarları"
            description="Stok ve sistem uyarılarının hangi durumlarda oluşacağını belirleyin."
          >
            <div className="space-y-3">
              <ToggleItem
                title="Kritik stok bildirimi"
                description="Ürün minimum stok altına düştüğünde bildirim oluştur."
                checked
              />
              <ToggleItem
                title="Transfer bildirimi"
                description="Transfer tamamlandığında veya iptal edildiğinde uyarı göster."
                checked
              />
              <ToggleItem
                title="Depo kapasite bildirimi"
                description="Depo doluluk oranı belirlenen eşiği geçtiğinde bildir."
                checked
              />
              <ToggleItem
                title="E-posta bildirimi"
                description="Kritik operasyonlarda e-posta gönderimi aktif olsun."
              />
            </div>
          </Card>

          <Card
            icon={LockKeyhole}
            title="Güvenlik"
            description="Panel erişim ve oturum güvenliği ayarları."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Oturum Süresi">
                <select defaultValue="60 dakika" className="input-style">
                  <option>30 dakika</option>
                  <option>60 dakika</option>
                  <option>120 dakika</option>
                </select>
              </Field>

              <Field label="Şifre Yenileme Periyodu">
                <select defaultValue="90 gün" className="input-style">
                  <option>30 gün</option>
                  <option>60 gün</option>
                  <option>90 gün</option>
                  <option>Zorunlu değil</option>
                </select>
              </Field>
            </div>

            <div className="mt-4 space-y-3">
              <ToggleItem
                title="İki aşamalı doğrulama"
                description="Admin girişlerinde ek doğrulama iste."
              />
              <ToggleItem
                title="Giriş loglarını tut"
                description="Kullanıcı giriş ve çıkış hareketlerini kaydet."
                checked
              />
            </div>
          </Card>
        </section>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Sistem Özeti</h2>

            <div className="mt-5 space-y-3">
              <SummaryItem icon={Database} label="Veri Kaynağı" value="Mock UI" />
              <SummaryItem icon={ShieldCheck} label="Güvenlik" value="Aktif" />
              <SummaryItem icon={Bell} label="Bildirimler" value="Açık" />
              <SummaryItem icon={Mail} label="E-posta" value="Pasif" />
            </div>
          </div>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
            <h3 className="font-bold text-blue-950">Entegrasyon notu</h3>
            <p className="mt-2 text-sm leading-6 text-blue-800">
              Backend bağlandığında bu ayarlar API üzerinden okunup
              güncellenecek. Şimdilik UI tarafı hazırlandı.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Panel Durumu</h2>

            <div className="mt-5 rounded-3xl bg-emerald-50 p-5">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-emerald-500" />
                <p className="font-bold text-emerald-900">Sistem aktif</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-emerald-800">
                Depo takip admin arayüzü çalışır durumda.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Card({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Icon size={21} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-950">{title}</h2>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
      </div>

      {children}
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

function ToggleItem({
  title,
  description,
  checked = false,
}: {
  title: string;
  description: string;
  checked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4">
      <div>
        <p className="font-bold text-slate-900">{title}</p>
        <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
      </div>

      <input type="checkbox" defaultChecked={checked} className="h-5 w-5" />
    </label>
  );
}

function SummaryItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
        <Icon size={18} />
      </div>

      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-sm font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}