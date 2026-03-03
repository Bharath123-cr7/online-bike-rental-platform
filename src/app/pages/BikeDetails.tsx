import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Label } from "../components/ui/label";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Calendar } from "../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { format, differenceInDays, addDays } from "date-fns";
import { CalendarIcon, ArrowLeft, Check } from "lucide-react";
import MockDatabase, { Bike } from "../utils/mockDatabase";
import { toast } from "sonner";

export function BikeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bike, setBike] = useState<Bike | null>(null);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    if (id) {
      const bikeData = MockDatabase.getBikeById(parseInt(id));
      if (bikeData) {
        setBike(bikeData);
      } else {
        toast.error("Bike not found");
        navigate("/bikes");
      }
    }
  }, [id, navigate]);

  useEffect(() => {
    if (startDate && endDate && bike) {
      const days = differenceInDays(endDate, startDate) + 1;
      if (days > 0) {
        setTotalAmount(days * bike.price_per_day);
      }
    }
  }, [startDate, endDate, bike]);

  const handleBooking = () => {
    const user = MockDatabase.getCurrentUser();
    
    if (!user) {
      toast.error("Please login to book a bike");
      navigate("/login");
      return;
    }

    if (!startDate || !endDate) {
      toast.error("Please select both start and end dates");
      return;
    }

    if (!bike) return;

    try {
      MockDatabase.addBooking({
        user_id: user.user_id,
        bike_id: bike.bike_id,
        start_date: format(startDate, "yyyy-MM-dd"),
        end_date: format(endDate, "yyyy-MM-dd"),
        total_amount: totalAmount,
      });

      toast.success("Booking confirmed successfully!", {
        description: `You have booked ${bike.bike_name} for ${differenceInDays(endDate, startDate) + 1} days`,
      });

      navigate("/bikes");
    } catch (error) {
      toast.error("Failed to create booking");
    }
  };

  if (!bike) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/bikes")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Bikes
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Bike Image and Info */}
          <div className="space-y-6">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <ImageWithFallback
                src={bike.image}
                alt={bike.bike_name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <Badge variant={bike.availability ? "default" : "secondary"} className="text-lg px-4 py-1">
                  {bike.availability ? "Available" : "Booked"}
                </Badge>
              </div>
            </div>

            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{bike.bike_name}</h1>
                  <p className="text-xl text-gray-600">{bike.model}</p>
                  {bike.category && (
                    <Badge variant="outline" className="mt-2">
                      {bike.category}
                    </Badge>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-blue-600">${bike.price_per_day}</div>
                  <div className="text-gray-600">per day</div>
                </div>
              </div>

              {bike.description && (
                <div className="mt-6">
                  <h2 className="text-xl font-semibold mb-2">Description</h2>
                  <p className="text-gray-600">{bike.description}</p>
                </div>
              )}

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Check className="h-5 w-5 text-green-600" />
                    <span className="font-semibold">Free Helmet</span>
                  </div>
                  <p className="text-sm text-gray-600">Complimentary helmet included</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Check className="h-5 w-5 text-green-600" />
                    <span className="font-semibold">Fully Insured</span>
                  </div>
                  <p className="text-sm text-gray-600">Comprehensive coverage</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Check className="h-5 w-5 text-green-600" />
                    <span className="font-semibold">24/7 Support</span>
                  </div>
                  <p className="text-sm text-gray-600">Round-the-clock assistance</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Check className="h-5 w-5 text-green-600" />
                    <span className="font-semibold">Free Delivery</span>
                  </div>
                  <p className="text-sm text-gray-600">Within city limits</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Book This Bike</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {!bike.availability && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-800 text-sm">
                      This bike is currently unavailable for booking. Please check other bikes or contact us.
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left"
                        disabled={!bike.availability}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {startDate ? format(startDate, "PPP") : "Select start date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={setStartDate}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left"
                        disabled={!bike.availability || !startDate}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {endDate ? format(endDate, "PPP") : "Select end date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={setEndDate}
                        disabled={(date) => !startDate || date < startDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {startDate && endDate && (
                  <div className="bg-blue-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Rental Period:</span>
                      <span className="font-semibold">
                        {differenceInDays(endDate, startDate) + 1} days
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Price per day:</span>
                      <span className="font-semibold">${bike.price_per_day}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between">
                      <span className="font-semibold">Total Amount:</span>
                      <span className="text-2xl font-bold text-blue-600">${totalAmount}</span>
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleBooking}
                  className="w-full"
                  size="lg"
                  disabled={!bike.availability || !startDate || !endDate}
                >
                  Confirm Booking
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  By booking, you agree to our terms and conditions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
