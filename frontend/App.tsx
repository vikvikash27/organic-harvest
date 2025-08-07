// import React from "react";
// import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
// import { AppProvider } from "./context/AppContext";
// import { useAppContext } from "./hooks/useAppContext";

// import Header from "./components/Header";
// import HomePage from "./pages/HomePage";
// import CartPage from "./pages/CartPage";
// import CheckoutPage from "./pages/CheckoutPage";
// import LoginPage from "./pages/LoginPage";
// import ProfilePage from "./pages/ProfilePage";
// import AdminLogin from "./pages/admin/AdminLogin";
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminOrders from "./pages/admin/AdminOrders";
// import AdminProducts from "./pages/admin/AdminProducts";
// import AdminUsers from "./pages/admin/AdminUsers";

// const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({
//   children,
// }) => {
//   const { user } = useAppContext();
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }
//   return <>{children}</>;
// };

// const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const { user, isAdmin } = useAppContext();
//   if (!user || !isAdmin) {
//     return <Navigate to="/admin/login" replace />;
//   }
//   return <>{children}</>;
// };

// const App: React.FC = () => {
//   return (
//     <AppProvider>
//       <HashRouter>
//         <Header />
//         <Routes>
//           {/* Customer Routes */}
//           <Route path="/" element={<HomePage />} />
//           <Route path="/cart" element={<CartPage />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route
//             path="/checkout"
//             element={
//               <PrivateRoute>
//                 <CheckoutPage />
//               </PrivateRoute>
//             }
//           />
//           <Route
//             path="/profile"
//             element={
//               <PrivateRoute>
//                 <ProfilePage />
//               </PrivateRoute>
//             }
//           />

//           {/* Admin Routes */}
//           <Route path="/admin/login" element={<AdminLogin />} />
//           <Route
//             path="/admin/orders"
//             element={
//               <AdminRoute>
//                 <AdminOrders />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/products"
//             element={
//               <AdminRoute>
//                 <AdminProducts />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <AdminRoute>
//                 <AdminUsers />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin"
//             element={
//               <AdminRoute>
//                 <AdminDashboard />
//               </AdminRoute>
//             }
//           />

//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       </HashRouter>
//     </AppProvider>
//   );
// };

// export default App;
//---------------------------------------------------

import React from "react";
import {
  HashRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { useAppContext } from "./hooks/useAppContext";

import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminUsers from "./pages/admin/AdminUsers";

const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({
  children,
}) => {
  const { user } = useAppContext();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const AdminRoute: React.FC<{ children: React.ReactElement }> = ({
  children,
}) => {
  const { user, isAdmin } = useAppContext();
  const location = useLocation();

  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return children;
};

const AppRoutes: React.FC = () => {
  return (
    <div className="bg-background min-h-screen font-sans text-on-surface">
      <Header />
      <main className="container mx-auto p-4 md:p-6">
        <Routes>
          {/* Customer Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/checkout"
            element={
              <PrivateRoute>
                <CheckoutPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <ProfilePage />
              </PrivateRoute>
            }
          />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/orders"
            element={
              <AdminRoute>
                <AdminOrders />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <AdminRoute>
                <AdminProducts />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <AdminUsers />
              </AdminRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProvider>
  );
};

export default App;
