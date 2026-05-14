import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import ListingsGrid from './components/ListingsGrid';
import SellForm from './components/SellForm';
import ListingModal from './components/ListingModal';
import Footer from './components/Footer';
import type { Listing } from './lib/supabase';

type Page = 'buy' | 'sell';

export default function App() {
  const [page, setPage] = useState<Page>('buy');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSellSuccess = () => {
    setPage('buy');
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        currentPage={page}
        onNavigate={setPage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {page === 'buy' ? (
          <>
            <Hero onBrowse={() => setPage('buy')} onSell={() => setPage('sell')} />
            <ListingsGrid
              searchQuery={searchQuery}
              onSelectListing={setSelectedListing}
              refreshKey={refreshKey}
            />
            <HowItWorks />
          </>
        ) : (
          <SellForm onSuccess={handleSellSuccess} />
        )}
      </main>

      <Footer />

      {selectedListing && (
        <ListingModal
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
        />
      )}
    </div>
  );
}
