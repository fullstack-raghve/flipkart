import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useOrders } from '../hooks/useOrders';
import { formatPrice } from '../lib/utils';

const TABS = [
  { id: 'info', label: 'Account Info' },
  { id: 'orders', label: 'My Orders' },
];

// ─── Account Info Tab ────────────────────────────────────────────────────────

function AccountInfo({ user, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    email: user.email || '',
    phone: user.phone || '',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onUpdate(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-md">
      {saved && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded px-3 py-2 mb-4">
          ✓ Profile updated successfully
        </div>
      )}

      {/* Avatar */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src={user.image || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent((user.firstName || '') + ' ' + (user.lastName || ''))}`}
          alt={`${user.firstName} ${user.lastName}`}
          loading="lazy"
          className="w-16 h-16 rounded-full object-cover border-2 border-flipkart-blue"
        />
        <div>
          <p className="font-bold text-lg text-gray-900">
            {user.firstName} {user.lastName}
          </p>
          <p className="text-sm text-flipkart-gray-dark">@{user.username}</p>
        </div>
      </div>

      {editing ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[['firstName', 'First Name'], ['lastName', 'Last Name']].map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input
                  value={form[key]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  className="w-full border-b-2 border-gray-300 focus:border-flipkart-blue outline-none py-1.5 text-sm"
                />
              </div>
            ))}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full border-b-2 border-gray-300 focus:border-flipkart-blue outline-none py-1.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="+91 XXXXX XXXXX"
              className="w-full border-b-2 border-gray-300 focus:border-flipkart-blue outline-none py-1.5 text-sm"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              className="bg-flipkart-blue text-white font-semibold px-6 py-2 rounded hover:bg-flipkart-blue-dark transition-colors text-sm"
            >
              Save Changes
            </button>
            <button
              onClick={() => setEditing(false)}
              className="border border-flipkart-border text-gray-600 font-medium px-6 py-2 rounded hover:bg-flipkart-gray transition-colors text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {[
            ['Full Name', `${user.firstName} ${user.lastName}`],
            ['Username', `@${user.username}`],
            ['Email', user.email || '—'],
            ['Phone', user.phone || '—'],
          ].map(([label, value]) => (
            <div key={label} className="flex gap-4">
              <span className="text-sm text-flipkart-gray-dark w-28 flex-shrink-0">{label}</span>
              <span className="text-sm text-gray-800 font-medium">{value}</span>
            </div>
          ))}
          <button
            onClick={() => setEditing(true)}
            className="mt-4 border border-flipkart-blue text-flipkart-blue font-semibold px-6 py-2 rounded hover:bg-blue-50 transition-colors text-sm"
          >
            Edit Profile
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Order Card ──────────────────────────────────────────────────────────────

function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-flipkart-border rounded overflow-hidden">
      {/* Order header */}
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-flipkart-gray transition-colors"
        onClick={() => setExpanded((o) => !o)}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
          <div>
            <p className="text-xs text-flipkart-gray-dark">ORDER ID</p>
            <p className="text-sm font-semibold text-gray-800">{order.id}</p>
          </div>
          <div>
            <p className="text-xs text-flipkart-gray-dark">DATE</p>
            <p className="text-sm text-gray-700">
              {new Date(order.date).toLocaleDateString('en-IN', {
                day: '2-digit', month: 'short', year: 'numeric',
              })}
            </p>
          </div>
          <div>
            <p className="text-xs text-flipkart-gray-dark">TOTAL</p>
            <p className="text-sm font-bold text-gray-900">{formatPrice(order.total / 83)}</p>
          </div>
          <div>
            <p className="text-xs text-flipkart-gray-dark">PAYMENT ID</p>
            <p className="text-xs text-flipkart-blue font-mono">{order.paymentId}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-green-100 text-flipkart-green text-xs font-semibold px-2 py-0.5 rounded-full">
            {order.status.toUpperCase()}
          </span>
          <span className="text-flipkart-gray-dark text-lg">{expanded ? '▲' : '▼'}</span>
        </div>
      </div>

      {/* Order items */}
      {expanded && (
        <div className="border-t border-flipkart-border p-4 bg-white">
          <div className="space-y-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  className="w-12 h-12 object-contain rounded bg-flipkart-gray"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 line-clamp-1">{item.title}</p>
                  <p className="text-xs text-flipkart-gray-dark">Qty: {item.qty}</p>
                </div>
                <p className="text-sm font-bold text-gray-900">
                  {formatPrice((item.price * item.qty) / 83)}
                </p>
              </div>
            ))}
          </div>
          {order.address && (
            <div className="mt-4 pt-3 border-t border-flipkart-border text-sm text-gray-600">
              <p className="font-medium text-gray-700 mb-0.5">Delivered to:</p>
              <p>{order.address.name}, {order.address.address}, {order.address.city} — {order.address.pincode}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Orders Tab ──────────────────────────────────────────────────────────────

function OrdersTab({ orders }) {
  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">📦</div>
        <p className="text-lg font-semibold text-gray-700 mb-1">No orders yet</p>
        <p className="text-sm text-flipkart-gray-dark">Your placed orders will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}

// ─── ProfilePage ─────────────────────────────────────────────────────────────

export function ProfilePage() {
  const { user, logout, updateUser } = useAuth();
  const { orders } = useOrders();
  const navigate = useNavigate();
  const [tab, setTab] = useState('info');

  useEffect(() => {
    document.title = `${user?.firstName}'s Profile — Flipkart`;
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Sidebar */}
        <aside className="sm:w-56 bg-white rounded shadow-card overflow-hidden self-start">
          {/* User summary */}
          <div className="p-4 border-b border-flipkart-border flex items-center gap-3">
            <img
              src={user?.image || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent((user?.firstName || '') + ' ' + (user?.lastName || ''))}`}
              alt="avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="text-xs text-flipkart-gray-dark">Hello,</p>
              <p className="text-sm font-bold text-gray-800 truncate">
                {user?.firstName} {user?.lastName}
              </p>
            </div>
          </div>

          {/* Nav */}
          <nav>
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors border-b border-flipkart-border last:border-b-0 ${
                  tab === t.id
                    ? 'text-flipkart-blue bg-blue-50 border-l-2 border-l-flipkart-blue'
                    : 'text-gray-700 hover:bg-flipkart-gray'
                }`}
              >
                {t.label}
                {t.id === 'orders' && orders.length > 0 && (
                  <span className="ml-2 bg-flipkart-blue text-white text-[10px] font-bold rounded-full px-1.5 py-0.5">
                    {orders.length}
                  </span>
                )}
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 text-sm font-medium text-flipkart-red hover:bg-red-50 transition-colors"
            >
              Logout
            </button>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 bg-white rounded shadow-card p-6">
          <h1 className="text-base font-bold text-gray-800 mb-5 pb-3 border-b border-flipkart-border">
            {TABS.find((t) => t.id === tab)?.label}
          </h1>
          {tab === 'info' && <AccountInfo user={user} onUpdate={updateUser} />}
          {tab === 'orders' && <OrdersTab orders={orders} />}
        </main>
      </div>
    </div>
  );
}
