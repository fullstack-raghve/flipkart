import { useQuery } from '@tanstack/react-query';
import client from '../api/client';

function StatCard({ label, value, color }) {
  return (
    <div className={`bg-white rounded-lg shadow p-6 border-l-4 ${color}`}>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-3xl font-bold text-gray-800 mt-1">{value ?? '—'}</p>
    </div>
  );
}

export function DashboardPage() {
  const { data: productsData } = useQuery({
    queryKey: ['admin-products-count'],
    queryFn: () => client.get('/products?limit=1').then((r) => r.data),
  });

  const { data: categoriesData } = useQuery({
    queryKey: ['admin-categories-count'],
    queryFn: () => client.get('/categories').then((r) => r.data),
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <StatCard label="Total Products" value={productsData?.total} color="border-blue-500" />
        <StatCard label="Categories" value={categoriesData?.length} color="border-green-500" />
        <StatCard label="API Status" value="Live" color="border-purple-500" />
      </div>
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h2 className="font-semibold text-gray-700 mb-3">Quick Links</h2>
        <ul className="text-sm space-y-1 text-blue-600">
          <li>
            <a
              href={`${import.meta.env.VITE_ADMIN_API_URL || 'http://localhost:3001'}/api/docs`}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              📖 Swagger API Documentation
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
