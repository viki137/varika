import { useState } from 'react';
import { CheckCircle, Loader2, AlertCircle, Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { NewListing } from '../lib/supabase';

const BRANDS = ['Apple', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'Microsoft', 'Samsung', 'MSI', 'Razer', 'Toshiba', 'LG', 'Other'];
const CONDITIONS = [
  { value: 'new', label: 'New — Sealed box, never used' },
  { value: 'like_new', label: 'Like New — Used briefly, no signs of wear' },
  { value: 'good', label: 'Good — Normal use wear, fully functional' },
  { value: 'fair', label: 'Fair — Visible wear, works fine' },
  { value: 'poor', label: 'Poor — Heavy wear or minor issues' },
];

const emptyForm = {
  title: '',
  brand: '',
  model: '',
  price: '',
  condition: 'good',
  description: '',
  image_url: '',
  seller_name: '',
  seller_email: '',
  seller_phone: '',
  location: '',
  ram: '',
  storage: '',
  cpu: '',
  gpu: '',
  screen: '',
  os: '',
};

interface SellFormProps {
  onSuccess: () => void;
}

export default function SellForm({ onSuccess }: SellFormProps) {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const listing: NewListing = {
      title: form.title.trim(),
      brand: form.brand,
      model: form.model.trim(),
      price: parseFloat(form.price),
      condition: form.condition as NewListing['condition'],
      description: form.description.trim(),
      image_url: form.image_url.trim(),
      seller_name: form.seller_name.trim(),
      seller_email: form.seller_email.trim(),
      seller_phone: form.seller_phone.trim() || null,
      location: form.location.trim(),
      specs: {
        ...(form.ram && { ram: form.ram }),
        ...(form.storage && { storage: form.storage }),
        ...(form.cpu && { cpu: form.cpu }),
        ...(form.gpu && { gpu: form.gpu }),
        ...(form.screen && { screen: form.screen }),
        ...(form.os && { os: form.os }),
      },
    };

    const { error: err } = await supabase.from('listings').insert(listing);
    if (err) {
      setError('Something went wrong. Please try again.');
      setSubmitting(false);
      return;
    }
    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center py-20 px-4">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Listing Published!</h2>
        <p className="text-gray-500 mb-8">
          Your laptop is now live and visible to thousands of buyers. We'll notify you when someone reaches out.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => { setForm(emptyForm); setSubmitted(false); }}
            className="px-6 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Post Another
          </button>
          <button
            onClick={onSuccess}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Browse Listings
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="py-12 bg-gray-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sell Your Laptop</h1>
          <p className="text-gray-500">Fill in the details below. The more info you provide, the faster it sells.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Listing info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            <h2 className="font-semibold text-gray-800 text-base">Listing Details</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Listing Title <span className="text-red-500">*</span></label>
              <input
                required
                type="text"
                placeholder="e.g., Apple MacBook Pro 14in M3 - Excellent Condition"
                value={form.title}
                onChange={(e) => set('title', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Brand <span className="text-red-500">*</span></label>
                <select
                  required
                  value={form.brand}
                  onChange={(e) => set('brand', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">Select brand</option>
                  {BRANDS.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Model <span className="text-red-500">*</span></label>
                <input
                  required
                  type="text"
                  placeholder="e.g., XPS 15 9530"
                  value={form.model}
                  onChange={(e) => set('model', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (USD) <span className="text-red-500">*</span></label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">$</span>
                  <input
                    required
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="0.00"
                    value={form.price}
                    onChange={(e) => set('price', e.target.value)}
                    className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Condition <span className="text-red-500">*</span></label>
                <select
                  required
                  value={form.condition}
                  onChange={(e) => set('condition', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  {CONDITIONS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description <span className="text-red-500">*</span></label>
              <textarea
                required
                rows={4}
                placeholder="Describe the laptop's condition, history, what's included (charger, bag, etc.)..."
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          </div>

          {/* Specs */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            <h2 className="font-semibold text-gray-800 text-base">Technical Specs <span className="text-gray-400 font-normal text-sm">(optional but recommended)</span></h2>

            <div className="grid grid-cols-2 gap-4">
              {[
                { field: 'cpu', label: 'Processor', placeholder: 'e.g., Intel i7-13700H' },
                { field: 'ram', label: 'RAM', placeholder: 'e.g., 16GB' },
                { field: 'storage', label: 'Storage', placeholder: 'e.g., 512GB SSD' },
                { field: 'gpu', label: 'Graphics', placeholder: 'e.g., NVIDIA RTX 4060' },
                { field: 'screen', label: 'Screen', placeholder: 'e.g., 15.6" OLED' },
                { field: 'os', label: 'Operating System', placeholder: 'e.g., Windows 11' },
              ].map(({ field, label, placeholder }) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                  <input
                    type="text"
                    placeholder={placeholder}
                    value={form[field as keyof typeof form]}
                    onChange={(e) => set(field, e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Photo */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
            <h2 className="font-semibold text-gray-800 text-base">Photo</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Image URL</label>
              <div className="relative">
                <Upload className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="url"
                  placeholder="https://..."
                  value={form.image_url}
                  onChange={(e) => set('image_url', e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1.5">Paste a direct link to your photo (Imgur, Google Drive public link, etc.)</p>
            </div>
            {form.image_url && (
              <img
                src={form.image_url}
                alt="Preview"
                className="w-full h-44 object-cover rounded-xl border border-gray-100"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            )}
          </div>

          {/* Contact */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            <h2 className="font-semibold text-gray-800 text-base">Contact & Location</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name <span className="text-red-500">*</span></label>
                <input
                  required
                  type="text"
                  placeholder="Display name"
                  value={form.seller_name}
                  onChange={(e) => set('seller_name', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Location <span className="text-red-500">*</span></label>
                <input
                  required
                  type="text"
                  placeholder="e.g., Nairobi, Kenya"
                  value={form.location}
                  onChange={(e) => set('location', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email <span className="text-red-500">*</span></label>
                <input
                  required
                  type="email"
                  placeholder="you@email.com"
                  value={form.seller_email}
                  onChange={(e) => set('seller_email', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone <span className="text-gray-400 font-normal">(optional)</span></label>
                <input
                  type="tel"
                  placeholder="+254 700 000 000"
                  value={form.seller_phone}
                  onChange={(e) => set('seller_phone', e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Publishing...
              </>
            ) : (
              'Publish Listing'
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
