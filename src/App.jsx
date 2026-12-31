import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import CookingPreloader from './components/common/CookingPreloader';

import { ToastProvider } from './context/ToastContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider, WishlistProvider } from './context/CartContext';
import { DataProvider } from './context/DataContext';

import PublicLayout from './components/layout/PublicLayout';
import AdminLayout from './components/layout/AdminLayout';

// Public Pages (16)
import Home from './pages/public/Home';
import AllRecipes from './pages/public/AllRecipes';
import RecipeDetails from './pages/public/RecipeDetails';
import Categories from './pages/public/Categories';
import SearchResults from './pages/public/SearchResults';
import AIRecipeSuggestions from './pages/public/AIRecipeSuggestions';
import MultilingualRecipes from './pages/public/MultilingualRecipes';
import CookingAssistant from './pages/public/CookingAssistant';
import Wishlist from './pages/public/Wishlist';
import GroceryShop from './pages/public/GroceryShop';
import ProductDetails from './pages/public/ProductDetails';
import Cart from './pages/public/Cart';
import MyOrders from './pages/public/MyOrders';
import UserProfile from './pages/public/UserProfile';
import AboutUs from './pages/public/AboutUs';
import ContactUs from './pages/public/ContactUs';

// Auth Pages (4)
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

// Admin Pages (13)
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageCategories from './pages/admin/ManageCategories';
import ManageRecipes from './pages/admin/ManageRecipes';
import AddEditRecipe from './pages/admin/AddEditRecipe';
import ManageIngredients from './pages/admin/ManageIngredients';
import ManageLanguages from './pages/admin/ManageLanguages';
import ManageProducts from './pages/admin/ManageProducts';
import ManageOrders from './pages/admin/ManageOrders';
import ManageReviews from './pages/admin/ManageReviews';
import ManageQueries from './pages/admin/ManageQueries';
import AdminProfile from './pages/admin/AdminProfile';

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <>
      {showPreloader && (
        <CookingPreloader onComplete={() => setShowPreloader(false)} />
      )}
      <BrowserRouter>
      <ToastProvider>
        <LanguageProvider>
          <AuthProvider>
            <DataProvider>
              <CartProvider>
                <WishlistProvider>
                  <AnimatePresence mode="wait">
                    <Routes>
                      {/* Public Website */}
                      <Route element={<PublicLayout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/recipes" element={<AllRecipes />} />
                        <Route path="/recipes/:slug" element={<RecipeDetails />} />
                        <Route path="/categories" element={<Categories />} />
                        <Route path="/search" element={<SearchResults />} />
                        <Route path="/ai-suggestions" element={<AIRecipeSuggestions />} />
                        <Route path="/multilingual" element={<MultilingualRecipes />} />
                        <Route path="/cooking-assistant" element={<CookingAssistant />} />
                        <Route path="/wishlist" element={<Wishlist />} />
                        <Route path="/shop" element={<GroceryShop />} />
                        <Route path="/shop/:slug" element={<ProductDetails />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/orders" element={<MyOrders />} />
                        <Route path="/profile" element={<UserProfile />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/contact" element={<ContactUs />} />
                      </Route>

                      {/* Authentication */}
                      <Route path="/login" element={<Login />} />
                      <Route path="/register" element={<Register />} />
                      <Route path="/forgot-password" element={<ForgotPassword />} />
                      <Route path="/reset-password" element={<ResetPassword />} />

                      {/* Admin Studio */}
                      <Route path="/admin/login" element={<AdminLogin />} />
                      <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<AdminDashboard />} />
                        <Route path="users" element={<ManageUsers />} />
                        <Route path="categories" element={<ManageCategories />} />
                        <Route path="recipes" element={<ManageRecipes />} />
                        <Route path="recipes/new" element={<AddEditRecipe />} />
                        <Route path="recipes/edit/:id" element={<AddEditRecipe />} />
                        <Route path="ingredients" element={<ManageIngredients />} />
                        <Route path="languages" element={<ManageLanguages />} />
                        <Route path="products" element={<ManageProducts />} />
                        <Route path="orders" element={<ManageOrders />} />
                        <Route path="reviews" element={<ManageReviews />} />
                        <Route path="queries" element={<ManageQueries />} />
                        <Route path="profile" element={<AdminProfile />} />
                      </Route>

                      {/* Fallback */}
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </AnimatePresence>
                </WishlistProvider>
              </CartProvider>
            </DataProvider>
          </AuthProvider>
        </LanguageProvider>
      </ToastProvider>
    </BrowserRouter>
    </>
  );
}
