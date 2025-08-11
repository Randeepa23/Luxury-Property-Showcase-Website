"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import PropertyCard from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { Property } from "@/types";

// Mock data for demonstration
const mockProperties: Property[] = [
  {
    id: "1",
    title: "Luxury Manhattan Penthouse",
    description: "Stunning penthouse with panoramic city views, featuring marble finishes and state-of-the-art amenities.",
    price: 4500000,
    type: "PENTHOUSE",
    status: "ACTIVE",
    bedrooms: 3,
    bathrooms: 2,
    squareFootage: 2800,
    yearBuilt: 2020,
    address: {
      street: "432 Park Avenue",
      city: "New York",
      state: "NY",
      zipCode: "10022",
      country: "US"
    },
    location: {
      latitude: 40.7614,
      longitude: -73.9776
    },
    features: ["City Views", "Marble Finishes", "Concierge", "Fitness Center", "Rooftop Terrace"],
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    agentId: "agent1",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "2",
    title: "Beverly Hills Modern Villa",
    description: "Contemporary villa with infinity pool, smart home technology, and breathtaking mountain views.",
    price: 8750000,
    type: "VILLA",
    status: "ACTIVE",
    bedrooms: 5,
    bathrooms: 4,
    squareFootage: 4200,
    yearBuilt: 2021,
    address: {
      street: "9876 Sunset Boulevard",
      city: "Beverly Hills",
      state: "CA",
      zipCode: "90210",
      country: "US"
    },
    location: {
      latitude: 34.0901,
      longitude: -118.4065
    },
    features: ["Infinity Pool", "Smart Home", "Mountain Views", "Wine Cellar", "Home Theater"],
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    agentId: "agent2",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10")
  },
  {
    id: "3",
    title: "Miami Beach Waterfront Estate",
    description: "Oceanfront estate with private beach access, dock, and panoramic ocean views.",
    price: 6200000,
    type: "HOUSE",
    status: "ACTIVE",
    bedrooms: 4,
    bathrooms: 3,
    squareFootage: 3500,
    yearBuilt: 2019,
    address: {
      street: "1234 Ocean Drive",
      city: "Miami Beach",
      state: "FL",
      zipCode: "33139",
      country: "US"
    },
    location: {
      latitude: 25.7907,
      longitude: -80.1300
    },
    features: ["Ocean Views", "Private Beach", "Dock", "Pool", "Guest House"],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    agentId: "agent3",
    createdAt: new Date("2024-01-08"),
    updatedAt: new Date("2024-01-08")
  },
  {
    id: "4",
    title: "Aspen Mountain Retreat",
    description: "Stunning mountain retreat with ski-in/ski-out access and luxury amenities.",
    price: 12500000,
    type: "HOUSE",
    status: "ACTIVE",
    bedrooms: 6,
    bathrooms: 5,
    squareFootage: 5800,
    yearBuilt: 2018,
    address: {
      street: "789 Snowmass Village",
      city: "Aspen",
      state: "CO",
      zipCode: "81615",
      country: "US"
    },
    location: {
      latitude: 39.1911,
      longitude: -106.8175
    },
    features: ["Ski Access", "Mountain Views", "Hot Tub", "Fireplace", "Game Room"],
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    agentId: "agent4",
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-05")
  },
  {
    id: "5",
    title: "Hamptons Estate",
    description: "Classic Hamptons estate with tennis court, pool house, and manicured gardens.",
    price: 9800000,
    type: "HOUSE",
    status: "ACTIVE",
    bedrooms: 7,
    bathrooms: 6,
    squareFootage: 6200,
    yearBuilt: 2017,
    address: {
      street: "456 Meadow Lane",
      city: "Southampton",
      state: "NY",
      zipCode: "11968",
      country: "US"
    },
    location: {
      latitude: 40.8843,
      longitude: -72.3898
    },
    features: ["Tennis Court", "Pool House", "Gardens", "Ocean Access", "Guesthouse"],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    agentId: "agent5",
    createdAt: new Date("2024-01-03"),
    updatedAt: new Date("2024-01-03")
  },
  {
    id: "6",
    title: "Malibu Cliffside Villa",
    description: "Spectacular cliffside villa with infinity pool and unobstructed ocean views.",
    price: 15200000,
    type: "VILLA",
    status: "ACTIVE",
    bedrooms: 4,
    bathrooms: 4,
    squareFootage: 4800,
    yearBuilt: 2022,
    address: {
      street: "321 Pacific Coast Highway",
      city: "Malibu",
      state: "CA",
      zipCode: "90265",
      country: "US"
    },
    location: {
      latitude: 34.0259,
      longitude: -118.7798
    },
    features: ["Ocean Views", "Infinity Pool", "Private Beach", "Wine Cellar", "Spa"],
    images: [
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    agentId: "agent6",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01")
  }
];

export default function PropertyGrid() {
  const searchParams = useSearchParams();
  const [properties] = useState<Property[]>(mockProperties);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("created");
  const propertiesPerPage = 6;

  useEffect(() => {
    // Filter properties based on search parameters
    let filtered = properties;

    const query = searchParams.get("q");
    const location = searchParams.get("location");
    const type = searchParams.get("type");
    const price = searchParams.get("price");

    if (query) {
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(query.toLowerCase()) ||
        property.description.toLowerCase().includes(query.toLowerCase()) ||
        property.address.city.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (location) {
      filtered = filtered.filter(property =>
        property.address.city.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (type) {
      filtered = filtered.filter(property =>
        property.type.toLowerCase() === type.toLowerCase()
      );
    }

    if (price) {
      const [min, max] = price.split("-").map(Number);
      filtered = filtered.filter(property =>
        property.price >= min && property.price <= max
      );
    }

    // Sort properties
    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "created") {
      filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    setFilteredProperties(filtered);
    setCurrentPage(1);
  }, [searchParams, properties, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);
  const startIndex = (currentPage - 1) * propertiesPerPage;
  const currentProperties = filteredProperties.slice(startIndex, startIndex + propertiesPerPage);

  return (
    <div>
      {/* Results Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {filteredProperties.length} Properties Found
          </h2>
          <p className="text-gray-600">
            Showing {startIndex + 1}-{Math.min(startIndex + propertiesPerPage, filteredProperties.length)} of {filteredProperties.length} results
          </p>
        </div>
        
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        >
          <option value="created">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Properties Grid */}
      {currentProperties.length > 0 ? (
        <>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {currentProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2">
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <Button
                  key={page}
                  variant={currentPage === page ? "luxury" : "outline"}
                  onClick={() => setCurrentPage(page)}
                  className="w-10"
                >
                  {page}
                </Button>
              ))}
              
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No properties found</h3>
          <p className="text-gray-600">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
}
