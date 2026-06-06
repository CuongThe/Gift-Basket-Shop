import { Routes, Route, useLocation, Outlet, Navigate } from "react-router-dom";
import Gift from "./pages/Gift";
import Home from "./pages/Home";
import GiftPack from "./pages/GiftPack";
import About from "./pages/About";
import Contac from "./pages/Contac";
import ClientLayout from "./layout/ClientLayout";
import AdminLayout from "./layout/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminGift from "./pages/AdminGift";
import AdminGiftPack from "./pages/AdminGiftPack";
import AdminGiftUpdate from "./pages/AdminGiftUpdate";
import AdminGiftPackUpdate from "./pages/AdminGiftPackUpdate";
import { useEffect } from "react";
import Search from "./pages/Search";
import ProductDetail from "./pages/ProductDetail";
import { CartProvider } from "./context/CartContext";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import AdminOrders from "./pages/AdminOrders";
import TrackingOrder from "./pages/TrackingOrder";
import AdminOrderDetail from "./pages/AdminOrderDetail";
import AdminLogin from "./pages/AdminLogin";

const ProtectedRoute = () => {
  const token = localStorage.getItem('adminToken');
  return token ? <Outlet /> : <Navigate to="/admin-login" replace />;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <CartProvider >
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<ClientLayout />}>
            <Route index element={<Home />} />
            <Route path="qua-tet" element={<Gift />} />
            <Route path="gio-qua-tet" element={<GiftPack />} />
            <Route path="qua-tet/:sku" element={<ProductDetail />} />
            <Route path="gio-qua-tet/:sku" element={<ProductDetail />} />
            <Route path="ve-happybox" element={<About />} />
            <Route path="lien-he" element={<Contac />} />
            <Route path="search" element={<Search />} />

            <Route path="thanh-toan" element={<Checkout />} />
            <Route path="dat-hang-thanh-cong" element={<OrderSuccess />} />
            <Route path="tra-cuu-don-hang" element={<TrackingOrder />} />

            <Route path="/admin-login" element={<AdminLogin />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="qua-tet-admin" element={<AdminGift />} />
              <Route path="qua-tet-admin/update/:id" element={<AdminGiftUpdate />} />
              <Route path="gio-qua-tet-admin" element={<AdminGiftPack />} />
              <Route path="gio-qua-tet-admin/update/:id" element={<AdminGiftPackUpdate />} />
              <Route path="orders/:id" element={<AdminOrderDetail />} />
            </Route>
          </Route>
        </Routes>
      </CartProvider>
    </>
  )
}

export default App
