"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { X, Filter } from "lucide-react";

interface FilterState {
  priceRange: [number, number];
  bedrooms: string[];
  bathrooms: string[];
  propertyTypes: string[];
  features: string[];
  yearBuilt: [number, number];
  squareFootage: [number, number];
}

const propertyTypeOptions = [
  { value: "HOUSE", label: "House" },
  { value: "CONDO", label: "Condo" },
  { value: "TOWNHOUSE", label: "Townhouse" },
  { value: "PENTHOUSE", label: "Penthouse" },
  { value: "VILLA", label: "Villa" },
  { value: "APARTMENT", label: "Apartment" }
];

const featureOptions = [
  "Pool", "Garage", "Fireplace", "Garden", "Balcony", "Terrace",
  "Gym", "Spa", "Wine Cellar", "Home Theater", "Office", "Library",
  "Guest House", "Security System", "Smart Home", "Ocean Views",
  "Mountain Views", "City Views", "Tennis Court", "Basketball Court"
];

const bedroomOptions = ["1", "2", "3", "4", "5", "6+"];
const bathroomOptions = ["1", "1.5", "2", "2.5", "3", "3.5", "4", "4.5", "5+"];

export default function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 20000000],
    bedrooms: [],
    bathrooms: [],
    propertyTypes: [],
    features: [],
    yearBuilt: [1900, new Date().getFullYear()],
    squareFootage: [0, 10000]
  });

  // Initialize filters from URL params
  useEffect(() => {
    const urlFilters: Partial<FilterState> = {};
    
    const price = searchParams.get("price");
    if (price) {
      const [min, max] = price.split("-").map(Number);
      urlFilters.priceRange = [min, max];
    }
    
    const type = searchParams.get("type");
    if (type) {
      urlFilters.propertyTypes = [type.toUpperCase()];
    }
    
    const bedrooms = searchParams.get("bedrooms");
    if (bedrooms) {
      urlFilters.bedrooms = [bedrooms];
    }
    
    const bathrooms = searchParams.get("bathrooms");
    if (bathrooms) {
      urlFilters.bathrooms = [bathrooms];
    }

    setFilters(prev => ({ ...prev, ...urlFilters }));
  }, [searchParams]);

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`;
    }
    if (price >= 1000) {
      return `$${(price / 1000).toFixed(0)}K`;
    }
    return `$${price.toLocaleString()}`;
  };

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    
    // Price range
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 20000000) {
      params.set("price", `${filters.priceRange[0]}-${filters.priceRange[1]}`);
    } else {
      params.delete("price");
    }
    
    // Property types
    if (filters.propertyTypes.length > 0) {
      params.set("types", filters.propertyTypes.join(","));
    } else {
      params.delete("types");
    }
    
    // Bedrooms
    if (filters.bedrooms.length > 0) {
      params.set("bedrooms", filters.bedrooms.join(","));
    } else {
      params.delete("bedrooms");
    }
    
    // Bathrooms
    if (filters.bathrooms.length > 0) {
      params.set("bathrooms", filters.bathrooms.join(","));
    } else {
      params.delete("bathrooms");
    }
    
    // Features
    if (filters.features.length > 0) {
      params.set("features", filters.features.join(","));
    } else {
      params.delete("features");
    }
    
    // Year built
    if (filters.yearBuilt[0] > 1900 || filters.yearBuilt[1] < new Date().getFullYear()) {
      params.set("yearBuilt", `${filters.yearBuilt[0]}-${filters.yearBuilt[1]}`);
    } else {
      params.delete("yearBuilt");
    }
    
    // Square footage
    if (filters.squareFootage[0] > 0 || filters.squareFootage[1] < 10000) {
      params.set("sqft", `${filters.squareFootage[0]}-${filters.squareFootage[1]}`);
    } else {
      params.delete("sqft");
    }

    router.push(`/properties?${params.toString()}`);
    setIsOpen(false);
  };

  const clearFilters = () => {
    setFilters({
      priceRange: [0, 20000000],
      bedrooms: [],
      bathrooms: [],
      propertyTypes: [],
      features: [],
      yearBuilt: [1900, new Date().getFullYear()],
      squareFootage: [0, 10000]
    });
    
    const params = new URLSearchParams(searchParams.toString());
    params.delete("price");
    params.delete("types");
    params.delete("bedrooms");
    params.delete("bathrooms");
    params.delete("features");
    params.delete("yearBuilt");
    params.delete("sqft");
    
    router.push(`/properties?${params.toString()}`);
  };

  const toggleArrayFilter = (
    filterKey: keyof FilterState,
    value: string
  ) => {
    setFilters(prev => ({
      ...prev,
      [filterKey]: (prev[filterKey] as string[]).includes(value)
        ? (prev[filterKey] as string[]).filter(item => item !== value)
        : [...(prev[filterKey] as string[]), value]
    }));
  };

  const activeFiltersCount = [
    filters.propertyTypes.length > 0,
    filters.bedrooms.length > 0,
    filters.bathrooms.length > 0,
    filters.features.length > 0,
    filters.priceRange[0] > 0 || filters.priceRange[1] < 20000000,
    filters.yearBuilt[0] > 1900 || filters.yearBuilt[1] < new Date().getFullYear(),
    filters.squareFootage[0] > 0 || filters.squareFootage[1] < 10000
  ].filter(Boolean).length;

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setIsOpen(true)}
          className="w-full flex items-center justify-center gap-2"
        >
          <Filter className="w-4 h-4" />
          Filters
          {activeFiltersCount > 0 && (
            <span className="bg-amber-600 text-white text-xs px-2 py-0.5 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </Button>
      </div>

      {/* Filter Sidebar */}
      <div
        className={`fixed lg:relative top-0 left-0 h-full w-full lg:w-80 bg-white z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } overflow-y-auto`}
      >
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between lg:hidden">
            <h2 className="text-xl font-bold">Filters</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Price Range */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Price Range</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Slider
                value={filters.priceRange}
                onValueChange={(value: number[]) => setFilters(prev => ({ ...prev, priceRange: value as [number, number] }))}
                max={20000000}
                min={0}
                step={100000}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>{formatPrice(filters.priceRange[0])}</span>
                <span>{formatPrice(filters.priceRange[1])}</span>
              </div>
            </CardContent>
          </Card>

          {/* Property Type */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Property Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {propertyTypeOptions.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={option.value}
                      checked={filters.propertyTypes.includes(option.value)}
                      onCheckedChange={() => toggleArrayFilter("propertyTypes", option.value)}
                    />
                    <Label htmlFor={option.value} className="text-sm font-normal">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bedrooms */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Bedrooms</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2">
                {bedroomOptions.map((option) => (
                  <Button
                    key={option}
                    variant={filters.bedrooms.includes(option) ? "luxury" : "outline"}
                    size="sm"
                    onClick={() => toggleArrayFilter("bedrooms", option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bathrooms */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Bathrooms</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2">
                {bathroomOptions.map((option) => (
                  <Button
                    key={option}
                    variant={filters.bathrooms.includes(option) ? "luxury" : "outline"}
                    size="sm"
                    onClick={() => toggleArrayFilter("bathrooms", option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Square Footage */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Square Footage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Slider
                value={filters.squareFootage}
                onValueChange={(value: number[]) => setFilters(prev => ({ ...prev, squareFootage: value as [number, number] }))}
                max={10000}
                min={0}
                step={100}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>{filters.squareFootage[0].toLocaleString()} sqft</span>
                <span>{filters.squareFootage[1].toLocaleString()} sqft</span>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {featureOptions.map((feature) => (
                  <div key={feature} className="flex items-center space-x-2">
                    <Checkbox
                      id={feature}
                      checked={filters.features.includes(feature)}
                      onCheckedChange={() => toggleArrayFilter("features", feature)}
                    />
                    <Label htmlFor={feature} className="text-sm font-normal">
                      {feature}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-2">
            <Button onClick={applyFilters} className="w-full">
              Apply Filters
            </Button>
            <Button variant="outline" onClick={clearFilters} className="w-full">
              Clear All
            </Button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
