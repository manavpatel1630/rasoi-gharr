import { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_RECIPES } from '../data/recipes';
import { INITIAL_CATEGORIES } from '../data/categories';
import { INITIAL_PRODUCTS } from '../data/products';
import {
  INITIAL_INGREDIENTS,
  INITIAL_USERS,
  INITIAL_ORDERS,
  INITIAL_REVIEWS,
  INITIAL_QUERIES,
} from '../data/mockAdminData';

const KEY = 'rasoi_ghar_datastore_v1';

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        recipes: parsed.recipes || INITIAL_RECIPES,
        categories: parsed.categories || INITIAL_CATEGORIES,
        products: parsed.products || INITIAL_PRODUCTS,
        ingredients: parsed.ingredients || INITIAL_INGREDIENTS,
        users: parsed.users || INITIAL_USERS,
        orders: parsed.orders || INITIAL_ORDERS,
        reviews: parsed.reviews || INITIAL_REVIEWS,
        queries: parsed.queries || INITIAL_QUERIES,
      };
    }
  } catch {
    // ignore corrupted storage
  }
  return {
    recipes: INITIAL_RECIPES,
    categories: INITIAL_CATEGORIES,
    products: INITIAL_PRODUCTS,
    ingredients: INITIAL_INGREDIENTS,
    users: INITIAL_USERS,
    orders: INITIAL_ORDERS,
    reviews: INITIAL_REVIEWS,
    queries: INITIAL_QUERIES,
  };
}

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [store, setStore] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
    } catch {
      // ignore
    }
  }, [store]);

  const upsertRecipe = (recipe) => {
    setStore((prev) => {
      const exists = prev.recipes.some((r) => r.id === recipe.id);
      return {
        ...prev,
        recipes: exists
          ? prev.recipes.map((r) => (r.id === recipe.id ? recipe : r))
          : [recipe, ...prev.recipes],
      };
    });
  };

  const deleteRecipe = (id) => {
    setStore((prev) => ({ ...prev, recipes: prev.recipes.filter((r) => r.id !== id) }));
  };

  const upsertCategory = (category) => {
    setStore((prev) => {
      const exists = prev.categories.some((c) => c.id === category.id);
      return {
        ...prev,
        categories: exists
          ? prev.categories.map((c) => (c.id === category.id ? category : c))
          : [...prev.categories, category],
      };
    });
  };

  const deleteCategory = (id) => {
    setStore((prev) => ({ ...prev, categories: prev.categories.filter((c) => c.id !== id) }));
  };

  const upsertProduct = (product) => {
    setStore((prev) => {
      const exists = prev.products.some((p) => p.id === product.id);
      return {
        ...prev,
        products: exists
          ? prev.products.map((p) => (p.id === product.id ? product : p))
          : [product, ...prev.products],
      };
    });
  };

  const deleteProduct = (id) => {
    setStore((prev) => ({ ...prev, products: prev.products.filter((p) => p.id !== id) }));
  };

  const upsertIngredient = (ingredient) => {
    setStore((prev) => {
      const exists = prev.ingredients.some((i) => i.id === ingredient.id);
      return {
        ...prev,
        ingredients: exists
          ? prev.ingredients.map((i) => (i.id === ingredient.id ? ingredient : i))
          : [ingredient, ...prev.ingredients],
      };
    });
  };

  const deleteIngredient = (id) => {
    setStore((prev) => ({ ...prev, ingredients: prev.ingredients.filter((i) => i.id !== id) }));
  };

  const addOrder = (order) => {
    setStore((prev) => ({ ...prev, orders: [order, ...prev.orders] }));
  };

  const updateOrderStatus = (id, status) => {
    setStore((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }));
  };

  const addReview = (review) => {
    setStore((prev) => ({ ...prev, reviews: [review, ...prev.reviews] }));
  };

  const updateReviewStatus = (id, status) => {
    setStore((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) => (r.id === id ? { ...r, status } : r)),
    }));
  };

  const deleteReview = (id) => {
    setStore((prev) => ({ ...prev, reviews: prev.reviews.filter((r) => r.id !== id) }));
  };

  const addQuery = (query) => {
    setStore((prev) => ({ ...prev, queries: [query, ...prev.queries] }));
  };

  const updateQueryStatus = (id, status) => {
    setStore((prev) => ({
      ...prev,
      queries: prev.queries.map((q) => (q.id === id ? { ...q, status } : q)),
    }));
  };

  const toggleUserStatus = (id) => {
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u
      ),
    }));
  };

  return (
    <DataContext.Provider
      value={{
        ...store,
        upsertRecipe,
        deleteRecipe,
        upsertCategory,
        deleteCategory,
        upsertProduct,
        deleteProduct,
        upsertIngredient,
        deleteIngredient,
        addOrder,
        updateOrderStatus,
        addReview,
        updateReviewStatus,
        deleteReview,
        addQuery,
        updateQueryStatus,
        toggleUserStatus,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
