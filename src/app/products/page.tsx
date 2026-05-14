import Link from "next/link";
import { revalidatePath } from "next/cache";
import {
  Download,
  Eye,
  Filter,
  MoreHorizontal,
  PackagePlus,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

type WarehouseStock = {
  id: string;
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
  status: "ACTIVE" | "PASSIVE";
  updatedAt: string;
  warehouseStocks: WarehouseStock[];
};

type PageProps = {
  searchParams?: Promise<{
    q?: string;
    category?: string;
    status?: string;
  }>;
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${API_URL}/products`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Ürünler alınamadı.");
  }

  return res.json();
}

async function deleteProduct(formData: FormData) {
  "use server";

  const id = String(formData.get("id"));

  await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE",
  });

  revalidatePath("/products");
}

function getTotalStock(product: Product) {
  return product.warehouseStocks.reduce((sum, item) => sum + item.quantity, 0);
}

function getWarehouseNames(product: Product) {
  if (product.warehouseStocks.length === 0) return "Depo yok";

  return product.warehouseStocks
    .map((item) => item.warehouse.name)
    .filter(Boolean)
    .join(", ");
}

function getProductStatus(product: Product) {
  const totalStock = getTotalStock(product);

  if (totalStock <= product.minStock) return "Kritik";
  if (totalStock <= product.minStock * 2) return "Azalıyor";

  return "Yeterli";
}

function getStatusClass(status: string) {
  if (status === "Yeterli") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }

  if (status === "Azalıyor") {
    return "bg-orange-50 text-orange-700 ring-orange-200";
  }

  return "bg-red-50 text-red-700 ring-red-200";
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const q = params?.q?.toLowerCase().trim() ?? "";
  const category = params?.category ?? "all";
  const status = params?.status ?? "all";

  const products = await getProducts();

  const categories = Array.from(
    new Set(products.map((product) => product.category).filter(Boolean))
  ) as string[];

  const filteredProducts = products.filter((product) => {
    const computedStatus = getProductStatus(product);

    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.sku.toLowerCase().includes(q) ||
      product.barcode?.toLowerCase().includes(q);

    const matchesCategory =
      category === "all" || product.category === category;

    const matchesStatus = status === "all" || computedStatus === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Ürün Yönetimi</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">Ürünler</h1>
          <p className="mt-1 text-sm text-slate-500">
            Depodaki ürünleri, stok seviyelerini, barkod ve kategori bilgilerini
            yönetin.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <Download size={18} />
            Dışa Aktar
          </button>

          <Link
            href="/products/create"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <PackagePlus size={18} />
            Ürün Ekle
          </Link>
        </div>
      </section>

      <form
        action="/products"
        className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4">
            <Search size={18} className="text-slate-400" />
            <input
              name="q"
              defaultValue={params?.q ?? ""}
              placeholder="Ürün adı, SKU veya barkod ara..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <select
            name="category"
            defaultValue={category}
            className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none"
          >
            <option value="all">Tüm Kategoriler</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            name="status"
            defaultValue={status}
            className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none"
          >
            <option value="all">Tüm Durumlar</option>
            <option value="Yeterli">Yeterli</option>
            <option value="Azalıyor">Azalıyor</option>
            <option value="Kritik">Kritik</option>
          </select>

          <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800">
            <Filter size={18} />
            Filtrele
          </button>
        </div>
      </form>

      <section className="hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Ürün</th>
                <th className="px-5 py-4">SKU / Barkod</th>
                <th className="px-5 py-4">Kategori</th>
                <th className="px-5 py-4">Depo</th>
                <th className="px-5 py-4">Stok</th>
                <th className="px-5 py-4">Durum</th>
                <th className="px-5 py-4">Güncelleme</th>
                <th className="px-5 py-4 text-right">İşlem</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {filteredProducts.map((product) => {
                const stock = getTotalStock(product);
                const productStatus = getProductStatus(product);
                const warehouseNames = getWarehouseNames(product);

                return (
                  <tr
                    key={product.id}
                    className="cursor-pointer transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <Link
                        href={`/products/${product.id}`}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                          <PackagePlus size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-950">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            Minimum stok: {product.minStock}
                          </p>
                        </div>
                      </Link>
                    </td>

                    <td className="px-5 py-4">
                      <Link href={`/products/${product.id}`} className="block">
                        <p className="font-semibold text-slate-800">
                          {product.sku}
                        </p>
                        <p className="text-xs text-slate-400">
                          {product.barcode ?? "-"}
                        </p>
                      </Link>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {product.category ?? "-"}
                    </td>

                    <td className="max-w-[220px] truncate px-5 py-4 text-slate-600">
                      {warehouseNames}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-950">
                        {stock} {product.unit}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${getStatusClass(
                          productStatus
                        )}`}
                      >
                        {productStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {formatDate(product.updatedAt)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/products/${product.id}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                          title="Detay"
                        >
                          <Eye size={17} />
                        </Link>

                        <Link
                          href={`/products/${product.id}/edit`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                          title="Düzenle"
                        >
                          <Pencil size={17} />
                        </Link>

                        <form action={deleteProduct}>
                          <input type="hidden" name="id" value={product.id} />
                          <button
                            type="submit"
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 text-red-500 hover:bg-red-50"
                            title="Sil"
                          >
                            <Trash2 size={17} />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <div className="p-8 text-center text-sm font-medium text-slate-500">
              Ürün bulunamadı.
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4 lg:hidden">
        {filteredProducts.map((product) => {
          const stock = getTotalStock(product);
          const productStatus = getProductStatus(product);
          const warehouseNames = getWarehouseNames(product);

          return (
            <div
              key={product.id}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <Link href={`/products/${product.id}`} className="flex gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <PackagePlus size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-950">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {product.sku} • {product.barcode ?? "-"}
                    </p>
                  </div>
                </Link>

                <Link
                  href={`/products/${product.id}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500"
                >
                  <MoreHorizontal size={18} />
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <MiniBox label="Kategori" value={product.category ?? "-"} />
                <MiniBox label="Depo" value={warehouseNames} />
                <MiniBox label="Stok" value={`${stock} ${product.unit}`} />

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Durum</p>
                  <span
                    className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${getStatusClass(
                      productStatus
                    )}`}
                  >
                    {productStatus}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Link
                  href={`/products/${product.id}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Eye size={16} />
                  Detay
                </Link>

                <Link
                  href={`/products/${product.id}/edit`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  <Pencil size={16} />
                  Düzenle
                </Link>
              </div>
            </div>
          );
        })}

        {filteredProducts.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm font-medium text-slate-500">
            Ürün bulunamadı.
          </div>
        )}
      </section>

      <section className="flex flex-col items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
        <p className="text-sm text-slate-500">
          Toplam{" "}
          <span className="font-bold text-slate-900">
            {filteredProducts.length}
          </span>{" "}
          ürün gösteriliyor.
        </p>

        <div className="flex items-center gap-2">
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-500">
            Önceki
          </button>
          <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
            1
          </button>
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-500">
            Sonraki
          </button>
        </div>
      </section>
    </div>
  );
}

function MiniBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 truncate font-semibold text-slate-800">{value}</p>
    </div>
  );
}