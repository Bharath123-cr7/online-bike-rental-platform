import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Search } from "lucide-react";
import MockDatabase, { Bike } from "../utils/mockDatabase";

export function Bikes() {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [filteredBikes, setFilteredBikes] = useState<Bike[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");

  useEffect(() => {
    const allBikes = MockDatabase.getBikes();
    setBikes(allBikes);
    setFilteredBikes(allBikes);
  }, []);

  useEffect(() => {
    let filtered = bikes;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (bike) =>
          bike.bike_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          bike.model.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter((bike) => bike.category === categoryFilter);
    }

    // Availability filter
    if (availabilityFilter === "available") {
      filtered = filtered.filter((bike) => bike.availability);
    } else if (availabilityFilter === "unavailable") {
      filtered = filtered.filter((bike) => !bike.availability);
    }

    setFilteredBikes(filtered);
  }, [searchQuery, categoryFilter, availabilityFilter, bikes]);

  const categories = Array.from(new Set(bikes.map((bike) => bike.category).filter(Boolean)));

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Our Bike Collection</h1>
          <p className="text-gray-600">Browse through our wide selection of premium bikes</p>
        </div>

        {/* Filters */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search bikes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category!}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Bikes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Bikes</SelectItem>
              <SelectItem value="available">Available Only</SelectItem>
              <SelectItem value="unavailable">Unavailable Only</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results count */}
        <div className="mb-4">
          <p className="text-gray-600">
            Showing {filteredBikes.length} of {bikes.length} bikes
          </p>
        </div>

        {/* Bikes Grid */}
        {filteredBikes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBikes.map((bike) => (
              <Card key={bike.bike_id} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={bike.image}
                    alt={bike.bike_name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant={bike.availability ? "default" : "secondary"}>
                      {bike.availability ? "Available" : "Booked"}
                    </Badge>
                  </div>
                  {bike.category && (
                    <div className="absolute top-3 left-3">
                      <Badge variant="outline" className="bg-white/90">
                        {bike.category}
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{bike.bike_name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{bike.model}</p>
                  {bike.description && (
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{bike.description}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-blue-600">${bike.price_per_day}</span>
                      <span className="text-gray-600">/day</span>
                    </div>
                    <Button asChild size="sm" disabled={!bike.availability}>
                      <Link to={`/bikes/${bike.bike_id}`}>
                        {bike.availability ? "Book Now" : "View Details"}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No bikes found matching your criteria</p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("all");
                setAvailabilityFilter("all");
              }}
              variant="outline"
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
