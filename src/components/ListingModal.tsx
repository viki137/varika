import { useEffect } from 'react';
import { X, MapPin, Eye, Mail, Phone, Tag, Cpu, HardDrive, MonitorSmartphone, Battery, Package, Clock } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Listing } from '../lib/supabase';

const conditionLabels: Record<string, { label: string; color: string }> = {
  new: { label: 'New', color: 'bg-emerald-100 text-emerald-700' },
  like_new: { label: 'Like New', color: 'bg-blue-100 text-blue-700' },
  good: { label: 'Good', color: 'bg-amber-100 text-amber-700' },
  fair: { label: 'Fair', color: 'bg-orange-100 text-orange-700' },
  poor: { label: 'Poor', color: 'bg-red-100 text-red-700' },
};

interface ListingModalProps {
  listing: Listing;
  onClose: () => void;
}

export default function ListingModal({ listing, onClose }: ListingModalProps) {
  const cond = conditionLabels[listing.condition] ?? conditionLabels.good;

  useEffect(() => {
    supabase.rpc('increment_listing_views', { listing_id: listing.id }).then(() => {});
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [listing.id]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const specs: { icon: React.ElementType; label: string; value: string | undefined }[] = [
    { icon: Cpu, label: 'Processor', value: listing.specs.cpu },
    { icon: HardDrive, label: 'RAM', value: listing.specs.ram },
    { icon: HardDrive, label: 'Storage', value: listing.specs.storage },
    { icon: MonitorSmartphone, label: 'Display', value: listing.specs.screen },
    { icon: Package, label: 'GPU', value: listing.specs.gpu },
    { icon: Battery, label: 'Battery', value: listing.specs.battery },
    { icon: Clock, label: 'OS', value: listing.specs.os },
    { icon: Package, label: 'Weight', value: listing.specs.weight },
  ].filter((s) => s.value);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative bg-white w-full sm:max-w-2xl sm:rounded-3xl rounded-t-3xl max-h-[92vh] overflow-y-auto shadow-2xl">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors"
        >
          <X className="w-4 h-4 text-gray-700" />
        </button>

        {/* Image */}
        <div className="relative h-64 sm:h-80 bg-gray-100 sm:rounded-t-3xl rounded-t-3xl overflow-hidden">
          <img
            src={listing.image_url || 'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=800'}
            alt={listing.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=800';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cond.color}`}>
              {cond.label}
            </span>
            <span className="flex items-center gap-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
              <Eye className="w-3 h-3" />
              {listing.views} views
            </span>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Title & Price */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 leading-tight">{listing.title}</h2>
              <div className="flex items-center gap-1.5 mt-1.5">
                <Tag className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-sm text-gray-500">{listing.brand} · {listing.model}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-3xl font-extrabold text-gray-900">
                ${Number(listing.price).toLocaleString()}
              </div>
            </div>
          </div>

          {/* Location + posted date */}
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {listing.location}
            </span>
            <span className="text-gray-300">|</span>
            <span>
              Listed {new Date(listing.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Description</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{listing.description}</p>
          </div>

          {/* Specs */}
          {specs.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Specifications</h3>
              <div className="grid grid-cols-2 gap-3">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-2.5 p-3 bg-gray-50 rounded-xl">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
                      <Icon className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">{label}</div>
                      <div className="text-sm font-medium text-gray-800">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Seller */}
          <div className="border-t border-gray-100 pt-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Seller</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {listing.seller_name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="font-semibold text-gray-900">{listing.seller_name}</div>
                <div className="text-xs text-gray-400">{listing.location}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`mailto:${listing.seller_email}?subject=Interested in: ${encodeURIComponent(listing.title)}`}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Seller
              </a>
              {listing.seller_phone && (
                <a
                  href={`tel:${listing.seller_phone}`}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Seller
                </a>
              )}
              {!listing.seller_phone && (
                <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-400">
                  <Mail className="w-4 h-4" />
                  {listing.seller_email}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
