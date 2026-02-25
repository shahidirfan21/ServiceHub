import Home from "../pages/Home.jsx";
import LoginClient from "../pages/LoginClients.jsx";
import LoginProvider from "../pages/LoginProvider.jsx";
import RegisterClient from "../pages/RegisterClient.jsx";
import RegisterProvider from "../pages/RegisterProvider.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Services from "../pages/Services.jsx";
import ProviderProfile from "../pages/ProviderProfile.jsx";
import AddService from "../pages/AddService.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";
import { Routes, Route } from "react-router-dom";

export default function AppRoutes(){
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login-client" element={<LoginClient />} />
      <Route path="/login-provider" element={<LoginProvider />} />
      <Route path="/register-client" element={<RegisterClient />} />
      <Route path="/register-provider" element={<RegisterProvider />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/provider/list" element={<AddService />} />
      </Route>
      <Route path="/services" element={<Services />} />
      <Route path="/providers/:id" element={<ProviderProfile />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
