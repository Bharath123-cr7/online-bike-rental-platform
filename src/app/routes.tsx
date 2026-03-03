import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Bikes } from "./pages/Bikes";
import { BikeDetails } from "./pages/BikeDetails";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminBikes } from "./pages/admin/AdminBikes";
import { AdminBookings } from "./pages/admin/AdminBookings";
import { NotFound } from "./pages/NotFound";
import { Layout } from "./components/Layout";
import { AdminLayout } from "./components/AdminLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "bikes", Component: Bikes },
      { path: "bikes/:id", Component: BikeDetails },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
    ],
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboard },
      { path: "bikes", Component: AdminBikes },
      { path: "bookings", Component: AdminBookings },
    ],
  },
  { path: "*", Component: NotFound },
]);
