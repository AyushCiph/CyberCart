import React, { useMemo, useState } from 'react';
import { Heart, Package, Search, Star, X } from 'lucide-react';
import { Product, ProductCategory } from '../../types/admin';
import { StatusIndicator } from '../StatusIndicator';

interface ProductsViewProps {
  products: Product[];
  isAddModalOpen: boolean;
  onCloseAddModal: () => void;
  onAddProduct: (product: Omit<Product, 'id' | 'status' | 'rating' | 'reviewCount' | 'wishlistCount'>) => void;
  onAdjustStock: (id: string, delta: number) => void;
}

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Audio',
  'Peripherals',
  'Wearables',
  'Accessories',
];

export function ProductsView({
  products,
  isAddModalOpen,
  onCloseAddModal,
  onAddProduct,
  onAdjustStock,
}: ProductsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Add Product Form State
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Audio');
  const [price, setPrice] = useState('149.00');
  const [stock, setStock] = useState('25');
  const [description, setDescription] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !sku.trim()) return;
    onAddProduct({
      name: name.trim(),
      sku: sku.trim().toUpperCase(),
      category,
      price: Math.max(1, Number(price) || 0),
      stock: Math.max(0, Math.floor(Number(stock) || 0)),
      image: '',
      description: description.trim() || 'Newly added CyberCart catalog item.',
    });
    setName('');
    setSku('');
    setDescription('');
    onCloseAddModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Product Catalog & Inventory
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Search SKUs, organize categories, monitor ratings, and adjust inventory counts.
          </p>
        </div>

        {/* Category Segmented Filter */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-white/[0.08] overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                selectedCategory === cat
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/25'
                  : 'text-slate-400 hover:text-slate-100 border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search product name, SKU, or category..."
          aria-label="Search products"
          className="glass-input w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl text-sm text-slate-100 placeholder:text-slate-500"
        />
      </div>

      {/* Product Table */}
      <section className="glass-panel rounded-2xl overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="w-10 h-10 text-slate-500 mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-200">No matching products found</p>
            <p className="text-xs text-slate-400 mt-1">
              Clear your search filter or add a new SKU to the CyberCart catalog.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] text-xs font-medium text-slate-400">
                  <th className="py-3.5 px-6">Product</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Reviews & Wishlist</th>
                  <th className="py-3.5 px-4">Inventory</th>
                  <th className="py-3.5 px-4 text-right">Price</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-white/[0.025] transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-3.5">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="w-14 h-11 rounded-lg object-cover border border-white/10 shrink-0 bg-slate-800"
                          />
                        ) : (
                          <div className="w-14 h-11 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 flex items-center justify-center text-slate-400 shrink-0">
                            <Package className="w-5 h-5" aria-hidden="true" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="font-medium text-slate-100 hover:text-sky-400 transition-colors text-left truncate block max-w-[260px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                          >
                            {product.name}
                          </button>
                          <p className="font-mono text-xs text-slate-400 mt-0.5">{product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">{product.category}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3 text-xs text-slate-300 font-mono">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                          {product.rating.toFixed(1)} ({product.reviewCount})
                        </span>
                        <span className="text-slate-600" aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Heart className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                          {product.wishlistCount}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-slate-200 w-8">{product.stock}</span>
                        {product.status === 'In Stock' && (
                          <StatusIndicator label="In Stock" tone="success" icon="check" />
                        )}
                        {product.status === 'Low Stock' && (
                          <StatusIndicator label="Low Stock" tone="warning" icon="warning" />
                        )}
                        {product.status === 'Out of Stock' && (
                          <StatusIndicator label="Out of Stock" tone="danger" icon="cancel" />
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-100 whitespace-nowrap">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onAdjustStock(product.id, -1)}
                          aria-label={`Decrease stock for ${product.name}`}
                          className="min-w-[32px] min-h-[32px] rounded-lg border border-white/10 hover:bg-white/[0.08] text-slate-300 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          -1
                        </button>
                        <button
                          type="button"
                          onClick={() => onAdjustStock(product.id, 5)}
                          aria-label={`Restock 5 units for ${product.name}`}
                          className="min-w-[36px] min-h-[32px] px-2 rounded-lg border border-white/10 hover:bg-white/[0.08] text-slate-200 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          +5
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Product Details Drawer */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Product details"
        >
          <div className="glass-sidebar w-full max-w-md h-full p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <h3 className="text-lg font-semibold text-slate-100">Product Details</h3>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close product details"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-100 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {selectedProduct.image ? (
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover rounded-xl border border-white/10"
                  />
                ) : (
                  <div className="w-full aspect-[4/3] rounded-xl bg-slate-900 border border-white/10 flex flex-col items-center justify-center text-slate-500">
                    <Package className="w-10 h-10 mb-2" aria-hidden="true" />
                    <span className="text-xs">{selectedProduct.name}</span>
                  </div>
                )}

                <div>
                  <p className="font-mono text-xs text-sky-400">{selectedProduct.sku} · {selectedProduct.category}</p>
                  <h4 className="text-xl font-semibold text-slate-100 mt-1">{selectedProduct.name}</h4>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    {selectedProduct.description}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/[0.08]">
                  <div>
                    <p className="text-xs text-slate-400">Unit Price</p>
                    <p className="font-mono text-base font-semibold text-slate-100 mt-0.5">
                      ${selectedProduct.price.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Rating</p>
                    <p className="font-mono text-base font-semibold text-slate-100 mt-0.5">
                      {selectedProduct.rating.toFixed(1)} / 5
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Wishlisted</p>
                    <p className="font-mono text-base font-semibold text-slate-100 mt-0.5">
                      {selectedProduct.wishlistCount}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="mt-6 w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.12] text-sm font-medium text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Close Inspector
            </button>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-product-title"
        >
          <div className="glass-panel w-full max-w-lg rounded-2xl p-6 relative">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <h3 id="add-product-title" className="text-lg font-semibold text-slate-100">
                Add Catalog Product
              </h3>
              <button
                type="button"
                onClick={onCloseAddModal}
                aria-label="Close modal"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-100 hover:bg-white/[0.06]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prod-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Product Name
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Pulse USB-C Hub"
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm text-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="prod-sku" className="block text-xs font-medium text-slate-300 mb-1.5">
                    SKU Code
                  </label>
                  <input
                    id="prod-sku"
                    type="text"
                    required
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    placeholder="e.g. CC-ACC-088"
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm font-mono text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="prod-cat" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Category
                  </label>
                  <select
                    id="prod-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm text-slate-100"
                  >
                    <option value="Audio">Audio</option>
                    <option value="Peripherals">Peripherals</option>
                    <option value="Wearables">Wearables</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="prod-price" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Price ($)
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min="1"
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm font-mono text-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="prod-stock" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Initial Stock
                  </label>
                  <input
                    id="prod-stock"
                    type="number"
                    min="0"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm font-mono text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="prod-desc" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Product Description
                </label>
                <textarea
                  id="prod-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Key hardware specifications and materials..."
                  className="glass-input w-full px-3 py-2 rounded-xl text-sm text-slate-100"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onCloseAddModal}
                  className="min-h-[40px] px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-slate-100 hover:bg-white/[0.06]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
