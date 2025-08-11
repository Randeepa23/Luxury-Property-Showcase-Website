"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, MapPin, Home, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function PropertySearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [priceRange, setPriceRange] = useState("");

  // Initialize state from URL parameters
  useEffect(() => {
    setSearchQuery(searchParams.get("q") || "");
    setLocation(searchParams.get("location") || "");
    setPropertyType(searchParams.get("type") || "");
    setPriceRange(searchParams.get("price") || "");
  }, [searchParams]);

  const handleSearch = () => {
    const params = new URLSearchParams();
    
    if (searchQuery) params.set("q", searchQuery);
    if (location) params.set("location", location);
    if (propertyType) params.set("type", propertyType);
    if (priceRange) params.set("price", priceRange);
    
    router.push(`/properties?${params.toString()}`);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <Card className="p-6 shadow-lg border-0">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Main Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search properties..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10 h-12"
          />
        </div>

        {/* Location */}
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md bg-white text-gray-900 h-12 appearance-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            <option value="">All Locations</option>
            <option value="manhattan">Manhattan, NY</option>
            <option value="beverly-hills">Beverly Hills, CA</option>
            <option value="miami-beach">Miami Beach, FL</option>
            <option value="aspen">Aspen, CO</option>
            <option value="hamptons">The Hamptons, NY</option>
            <option value="malibu">Malibu, CA</option>
          </select>
        </div>

        {/* Property Type */}
        <div className="relative">
          <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md bg-white text-gray-900 h-12 appearance-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            <option value="">All Types</option>
            <option value="house">House</option>
            <option value="apartment">Apartment</option>
            <option value="condo">Condo</option>
            <option value="townhouse">Townhouse</option>
            <option value="villa">Villa</option>
            <option value="penthouse">Penthouse</option>
            <option value="loft">Loft</option>
          </select>
        </div>

        {/* Price Range */}
        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md bg-white text-gray-900 h-12 appearance-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            <option value="">Any Price</option>
            <option value="0-1000000">Under $1M</option>
            <option value="1000000-2500000">$1M - $2.5M</option>
            <option value="2500000-5000000">$2.5M - $5M</option>
            <option value="5000000-10000000">$5M - $10M</option>
            <option value="10000000-999999999">$10M+</option>
          </select>
        </div>
      </div>

      <div className="flex justify-center">
        <Button 
          variant="luxury" 
          size="lg" 
          onClick={handleSearch}
          className="px-12"
        >
          <Search className="mr-2 h-5 w-5" />
          Search Properties
        </Button>
      </div>
    </Card>
  );
}
