import { useEffect, useState } from "react";
import { Card, CardContent } from "../../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Calendar, DollarSign } from "lucide-react";
import MockDatabase, { Booking, Bike, User } from "../../utils/mockDatabase";

interface BookingWithDetails extends Booking {
  userName: string;
  userEmail: string;
  bikeName: string;
  bikeModel: string;
}

export function AdminBookings() {
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    const allBookings = MockDatabase.getBookings();
    const bikes = MockDatabase.getBikes();
    const users = MockDatabase.getUsers();

    const bookingsWithDetails = allBookings.map((booking) => {
      const bike = bikes.find((b) => b.bike_id === booking.bike_id);
      const user = users.find((u) => u.user_id === booking.user_id);

      return {
        ...booking,
        userName: user?.name || "Unknown User",
        userEmail: user?.email || "",
        bikeName: bike?.bike_name || "Unknown Bike",
        bikeModel: bike?.model || "",
      };
    });

    // Sort by most recent first
    bookingsWithDetails.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    setBookings(bookingsWithDetails);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const calculateDays = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1;
  };

  const totalRevenue = bookings.reduce((sum, b) => sum + b.total_amount, 0);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Bookings Management</h1>
        <p className="text-gray-600">View and manage all customer bookings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Bookings</p>
                <p className="text-2xl font-bold">{bookings.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold">${totalRevenue}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Average Booking</p>
                <p className="text-2xl font-bold">
                  ${bookings.length > 0 ? (totalRevenue / bookings.length).toFixed(2) : 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bookings Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Bike</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Total Amount</TableHead>
                  <TableHead>Booked On</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.length > 0 ? (
                  bookings.map((booking) => (
                    <TableRow key={booking.booking_id}>
                      <TableCell className="font-mono">
                        <Badge variant="outline">#{booking.booking_id}</Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-semibold">{booking.userName}</div>
                          <div className="text-sm text-gray-500">{booking.userEmail}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-semibold">{booking.bikeName}</div>
                          <div className="text-sm text-gray-500">{booking.bikeModel}</div>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(booking.start_date)}</TableCell>
                      <TableCell>{formatDate(booking.end_date)}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {calculateDays(booking.start_date, booking.end_date)} days
                        </Badge>
                      </TableCell>
                      <TableCell className="font-bold text-green-600">
                        ${booking.total_amount}
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {formatDate(booking.created_at)}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      No bookings yet. Bookings will appear here once customers start renting bikes.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
