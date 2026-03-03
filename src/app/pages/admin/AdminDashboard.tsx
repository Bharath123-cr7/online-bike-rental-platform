import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Bike, Users, Calendar, DollarSign } from "lucide-react";
import MockDatabase from "../../utils/mockDatabase";

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBikes: 0,
    availableBikes: 0,
    totalBookings: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    const bikes = MockDatabase.getBikes();
    const bookings = MockDatabase.getBookings();
    const users = MockDatabase.getUsers();

    const availableBikes = bikes.filter((b) => b.availability).length;
    const totalRevenue = bookings.reduce((sum, b) => sum + b.total_amount, 0);

    setStats({
      totalBikes: bikes.length,
      availableBikes,
      totalBookings: bookings.length,
      totalRevenue,
    });
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome to SpeedRide Admin Panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Bikes</CardTitle>
            <Bike className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalBikes}</div>
            <p className="text-xs text-gray-500 mt-1">
              {stats.availableBikes} available
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Available Bikes</CardTitle>
            <Bike className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.availableBikes}</div>
            <p className="text-xs text-gray-500 mt-1">
              {stats.totalBikes - stats.availableBikes} booked
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Bookings</CardTitle>
            <Calendar className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalBookings}</div>
            <p className="text-xs text-gray-500 mt-1">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
            <DollarSign className="h-5 w-5 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${stats.totalRevenue}</div>
            <p className="text-xs text-gray-500 mt-1">From all bookings</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <a
              href="/admin/bikes"
              className="block p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <Bike className="h-6 w-6 text-blue-600" />
                <div>
                  <div className="font-semibold">Manage Bikes</div>
                  <div className="text-sm text-gray-600">Add, edit, or delete bikes</div>
                </div>
              </div>
            </a>
            <a
              href="/admin/bookings"
              className="block p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <Calendar className="h-6 w-6 text-purple-600" />
                <div>
                  <div className="font-semibold">View Bookings</div>
                  <div className="text-sm text-gray-600">See all customer bookings</div>
                </div>
              </div>
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-gray-600">Database Status</span>
              <span className="text-green-600 font-semibold">Active</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-gray-600">Storage</span>
              <span className="font-semibold">LocalStorage</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-gray-600">Last Updated</span>
              <span className="font-semibold">{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Version</span>
              <span className="font-semibold">1.0.0</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
