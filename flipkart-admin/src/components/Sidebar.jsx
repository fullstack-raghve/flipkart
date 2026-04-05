import { NavLink } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

const NAV = [
  { to: '/', label: 'Dashboard', icon: 'Chart' },
  { to: '/products', label: 'Products', icon: 'Box' },
  { to: '/products/new', label: 'Add Product', icon: 'Plus' },
  { to: '/categories', label: 'Categories', icon: 'Tags' },
  { to: '/banners', label: 'Hero Banners', icon: 'Image' },
];

export function Sidebar() {
  const { logout } = useAdminAuth();

  return (
    <aside className="w-56 min-h-screen bg-gray-900 text-white flex flex-col">
      <div className="px-5 py-4 border-b border-gray-700">
        <span className="text-xl font-bold text-blue-400">Flipkart</span>
        <span className="ml-2 text-xs text-gray-400 uppercase tracking-wider">Admin</span>
      </div>
      <nav className="flex-1 py-4">
        {NAV.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${
                isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800'
              }`
            }
          >
            <span className="w-10 text-xs font-semibold uppercase tracking-wide text-gray-500">
              {icon}
            </span>
            {label}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={logout}
        className="mx-4 mb-4 py-2 rounded text-sm text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
      >
        Sign out
      </button>
    </aside>
  );
}
