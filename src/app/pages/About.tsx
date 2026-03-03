import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Target, Users, Award, Shield } from "lucide-react";

export function About() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About SpeedRide</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner for premium bike rentals since 2020
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                SpeedRide was founded with a simple mission: to make quality bike rentals accessible to everyone. We believe that the freedom of the open road should be available to all, whether you're a seasoned rider or just starting your journey.
              </p>
              <p>
                What started as a small collection of bikes has grown into a comprehensive rental service with over 50 premium motorcycles and scooters. Our commitment to quality, safety, and customer satisfaction has made us the preferred choice for thousands of riders.
              </p>
              <p>
                Today, we continue to expand our fleet and services, always keeping our customers' needs at the heart of everything we do. We're not just renting bikes – we're helping people create unforgettable memories.
              </p>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1764605513170-8836103aaae2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwcmlkZXIlMjBhY3Rpb258ZW58MXx8fHwxNzcyNDU3MzE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Motorcycle rider"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Customer First</h3>
                <p className="text-gray-600 text-sm">
                  Your satisfaction and safety are our top priorities in everything we do
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Safety & Quality</h3>
                <p className="text-gray-600 text-sm">
                  All our bikes are regularly maintained and fully insured for your peace of mind
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Community</h3>
                <p className="text-gray-600 text-sm">
                  Building a community of passionate riders who share the love for the open road
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Excellence</h3>
                <p className="text-gray-600 text-sm">
                  Committed to delivering exceptional service and premium bikes every time
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Choose SpeedRide?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Premium Bikes</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4+ Years</div>
              <div className="text-blue-100">In Business</div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-4">Our Commitment</h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            At SpeedRide, we're dedicated to providing you with the best bike rental experience. From the moment you browse our collection to the time you return your bike, we're here to ensure your journey is smooth and memorable.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-2">✓ Well-Maintained Fleet</h3>
                <p className="text-gray-600 text-sm">
                  Every bike undergoes regular maintenance and safety checks
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-2">✓ Transparent Pricing</h3>
                <p className="text-gray-600 text-sm">
                  No hidden fees – what you see is what you pay
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-2">✓ 24/7 Support</h3>
                <p className="text-gray-600 text-sm">
                  Our team is always available to assist you
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
