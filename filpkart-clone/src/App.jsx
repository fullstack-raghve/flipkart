import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Skeleton } from './components/ui/Skeleton';
import { range } from './lib/utils';
import { NotFoundPage } from './pages/NotFoundPage';

// ─── Lazy-loaded page chunks ─────────────────────────────────────────────────
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ProductListPage = lazy(() =>
  import('./pages/ProductListPage').then((m) => ({ default: m.ProductListPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const SignupPage = lazy(() => import('./pages/SignupPage').then((m) => ({ default: m.SignupPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })));

// ─── Page-level skeleton ─────────────────────────────────────────────────────
function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-4" aria-busy="true" aria-label="Loading page">
      <Skeleton className="w-full h-48 rounded-lg" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {range(8).map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="aspect-square rounded" />
            <Skeleton className="h-3 w-4/5 rounded" />
            <Skeleton className="h-3 w-2/5 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Wrap a lazy page in ErrorBoundary + Suspense
function Page({ children }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageSkeleton />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Page><HomePage /></Page>} />
        <Route path="products" element={<Page><ProductListPage /></Page>} />
        <Route path="products/:id" element={<Page><ProductDetailPage /></Page>} />
        <Route path="cart" element={<Page><CartPage /></Page>} />

        {/* Auth routes */}
        <Route path="login" element={<Page><LoginPage /></Page>} />
        <Route path="signup" element={<Page><SignupPage /></Page>} />

        {/* Protected route — requires auth */}
        <Route
          path="profile"
          element={
            <Page>
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            </Page>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
