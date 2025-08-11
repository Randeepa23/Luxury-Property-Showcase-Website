import { Suspense } from "react";
import PropertySearch from "@/components/property/PropertySearch";
import PropertyGrid from "@/components/property/PropertyGrid";
import PropertyFilters from "@/components/property/PropertyFilters";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Luxury Properties | Premium Real Estate",
  description: "Browse our exclusive collection of luxury properties in the world's most prestigious locations.",
};

export default function PropertiesPage() {
  return (
    <main className="min-h-screen bg-gray-50 -mt-16">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-16 pt-32">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Luxury Properties
            </h1>
            <p className="text-xl text-gray-200">
              Discover exceptional homes in the world&apos;s most desirable locations
            </p>
          </div>
          
          {/* Search Component */}
          <Suspense fallback={<div className="animate-pulse bg-gray-200 h-20 rounded-lg" />}>
            <PropertySearch />
          </Suspense>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Suspense fallback={<div className="animate-pulse bg-gray-200 h-96 rounded-lg" />}>
              <PropertyFilters />
            </Suspense>
          </div>

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            <Suspense fallback={<div className="animate-pulse bg-gray-200 h-96 rounded-lg" />}>
              <PropertyGrid />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
