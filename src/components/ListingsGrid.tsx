import { useEffect, useState, useCallback } from 'react';
import { SlidersHorizontal, ChevronDown, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Listing } from '../lib/supabase';
import ListingCard from './ListingCard';

const BRANDS = ['All', 'Apple', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'Microsoft', 'Samsung', 'MSI', 'Razer'];
const CONDITIONS = ['All', 'New', 'Like New', 'Good', 'Fair', 'Poor'];
const SORT_OPTIONS = [
  { label: 'Newest First', value: 'created_at_desc' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Most Viewed', value: 'views_desc' },
];

const conditionMap: Record<string, string> = {
  'Like New': 'like_new',
  'New': 'new',
  'Good': 'good',
  'Fair': 'fair',
  'Poor': 'poor',
};

interface ListingsGridProps {
  searchQuery: string;
  onSelectListing: (listing: Listing) => void;
  refreshKey: number;
}

export default function ListingsGrid({ searchQuery, onSelectListing, refreshKey }: ListingsGridProps) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [brand, setBrand] = useState('All');
  const [condition, setCondition] = useState('All');
  const [sort, setSort] = useState('created_at_desc');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const fetchListings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase.from('listings').select('*').eq('status', 'active');

      if (brand !== 'All') query = query.eq('brand', brand);
      if (condition !== 'All') query = query.eq('condition', conditionMap[condition] ?? condition.toLowerCase());
      if (minPrice) query = query.gte('price', parseFloat(minPrice));
      if (maxPrice) query = query.lte('price', parseFloat(maxPrice));
      if (searchQuery) {
        query = query.or(
          `title.ilike.%${searchQuery}%,brand.ilike.%${searchQuery}%,model.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`
        );
      }

      const [col, dir] = sort.split('_').slice(0, -1).join('_') === sort.split('_').slice(0, -1).join('_')
        ? [sort.replace(/_asc$|_desc$/, ''), sort.endsWith('_asc')]
        : [sort.replace(/_asc$|_desc$/, ''), sort.endsWith('_asc')];

      const ascending = sort.endsWith('_asc');
      const column = sort.replace(/_asc$|_desc$/, '');
      query = query.order(column, { ascending });

      const { data, error: err } = await query;
      if (err) throw err;
      setListings((data as Listing[]) ?? []);
    } catch (e) {
      setError('Failed to load listings. Please try again.');
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brand, condition, sort, minPrice, maxPrice, searchQuery, refreshKey]);

  useEffect(() => { fetchListings(); }, [fetchListings]);

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mr-auto">
            {loading ? 'Loading...' : `${listings.length} Laptop${listings.length !== 1 ? 's' : ''} Available`}
          </h2>

          {/* Sort */}
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Filters toggle */}
          <button
            onClick={() => setShowFilters((f) => !f)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
              showFilters ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="mb-8 p-5 bg-gray-50 rounded-2xl border border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Brand */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Brand</label>
              <div className="relative">
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full appearance-none pl-3 pr-8 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {BRANDS.map((b) => <option key={b}>{b}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Condition</label>
              <div className="relative">
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full appearance-none pl-3 pr-8 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {CONDITIONS.map((c) => <option key={c}>{c}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Price range */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Min Price ($)</label>
              <input
                type="number"
                placeholder="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Max Price ($)</label>
              <input
                type="number"
                placeholder="Any"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* States */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            <span className="text-sm">Loading listings...</span>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <AlertCircle className="w-10 h-10 text-red-400" />
            <p className="text-gray-600">{error}</p>
            <button
              onClick={fetchListings}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && listings.length === 0 && (
          <div className="text-center py-24">
            <p className="text-4xl mb-4">💻</p>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No listings found</h3>
            <p className="text-gray-400 text-sm">Try adjusting your filters or search query.</p>
          </div>
        )}

        {!loading && !error && listings.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} onClick={onSelectListing} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
