import { Navbar } from '@/components/layout/Navbar';
import { ListingCard } from '@/components/listings/ListingCard';
import { LISTINGS } from '@/app/lib/mock-data';
import { FilterSidebar } from '@/components/search/FilterSidebar';
import { MobileNav } from '@/components/layout/MobileNav';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-[72px] max-w-[1440px] mx-auto px-4 md:px-6 flex gap-8">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block w-[320px] sticky top-[72px] h-[calc(100vh-72px)] py-8 overflow-y-auto border-r border-border pr-8 scrollbar-hide">
          <FilterSidebar />
        </aside>

        {/* Listings Feed */}
        <div className="flex-1 py-8 pb-24 lg:pb-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-headline font-bold text-primary">
              All Properties <span className="text-muted-foreground font-normal ml-2">({LISTINGS.length})</span>
            </h1>
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              Sort by: <span className="text-primary cursor-pointer hover:underline">Newest First</span>
            </div>
          </div>

          {/* Listings Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {LISTINGS.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          {/* Empty State / Pagination Placeholder */}
          {LISTINGS.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">🏘️</span>
              </div>
              <h3 className="text-lg font-bold">No results found</h3>
              <p className="text-muted-foreground">Try adjusting your filters to find more properties.</p>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Navigation */}
      <MobileNav />
    </div>
  );
}