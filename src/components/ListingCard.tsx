import { MapPin, Eye, Tag } from 'lucide-react';
import type { Listing } from '../lib/supabase';

const conditionLabels: Record<string, { label: string; color: string }> = {
  new: { label: 'New', color: 'bg-emerald-100 text-emerald-700' },
  like_new: { label: 'Like New', color: 'bg-blue-100 text-blue-700' },
  good: { label: 'Good', color: 'bg-amber-100 text-amber-700' },
  fair: { label: 'Fair', color: 'bg-orange-100 text-orange-700' },
  poor: { label: 'Poor', color: 'bg-red-100 text-red-700' },
};

interface ListingCardProps {
  listing: Listing;
  onClick: (listing: Listing) => void;
}

export default function ListingCard({ listing, onClick }: ListingCardProps) {
  const cond = conditionLabels[listing.condition] ?? conditionLabels.good;

  return (
    <article
      onClick={() => onClick(listing)}
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      <div className="relative h-52 overflow-hidden bg-gray-100">
        <img
          src={listing.image_url || 'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cond.color}`}>
            {cond.label}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
          <Eye className="w-3 h-3" />
          <span>{listing.views}</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
            {listing.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 mb-3">
          <Tag className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-xs text-gray-500">{listing.brand} · {listing.model}</span>
        </div>

        {/* Key specs */}
        {(listing.specs.ram || listing.specs.storage || listing.specs.cpu) && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {listing.specs.ram && (
              <span className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2 py-0.5 rounded-md">
                {listing.specs.ram} RAM
              </span>
            )}
            {listing.specs.storage && (
              <span className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2 py-0.5 rounded-md">
                {listing.specs.storage}
              </span>
            )}
            {listing.specs.screen && (
              <span className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2 py-0.5 rounded-md">
                {listing.specs.screen}
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            ${Number(listing.price).toLocaleString()}
          </span>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <MapPin className="w-3.5 h-3.5" />
            <span className="truncate max-w-[100px]">{listing.location}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
