import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect away
  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true });
  }, [isAuthenticated, navigate, from]);

  useEffect(() => {
    document.title = 'Login — Flipkart';
  }, []);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username.trim() || !form.password.trim()) {
      setError('Username and password are required.');
      return;
    }
    setLoading(true);
    try {
      await login(form.username.trim(), form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-flipkart-gray flex items-center justify-center px-4 py-8">
      <div className="flex w-full max-w-3xl shadow-lg rounded overflow-hidden">
        {/* Left panel — brand splash */}
        <div className="hidden md:flex flex-col justify-between bg-flipkart-blue p-8 w-2/5">
          <div>
            <h1 className="text-white text-3xl font-bold mb-2">Login</h1>
            <p className="text-blue-200 text-base leading-relaxed">
              Get access to your Orders, Wishlist and Recommendations
            </p>
          </div>
          <img
            src="https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/login_img_c4a81e.svg"
            alt="Login illustration"
            loading="lazy"
            className="w-3/4 mx-auto mt-6"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>

        {/* Right panel — form */}
        <div className="flex-1 bg-white p-8">
          <form onSubmit={handleSubmit} noValidate>
            {/* Error banner */}
            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-red-700 text-sm rounded px-3 py-2 mb-4"
              >
                {error}
              </div>
            )}

            <div className="mb-4">
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                Username or Email
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter username or email"
                className="w-full border-b-2 border-gray-300 focus:border-flipkart-blue outline-none py-2 text-sm transition-colors"
              />
            </div>

            <div className="mb-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full border-b-2 border-gray-300 focus:border-flipkart-blue outline-none py-2 text-sm transition-colors"
              />
            </div>

            <p className="text-xs text-gray-500 mb-5">
              By continuing, you agree to Flipkart's Terms of Use and Privacy Policy.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-flipkart-yellow text-white font-semibold py-3 rounded hover:bg-yellow-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in…' : 'Login'}
            </button>

            <div className="flex items-center my-4">
              <div className="flex-1 border-t border-gray-200" />
              <span className="mx-3 text-xs text-gray-400">OR</span>
              <div className="flex-1 border-t border-gray-200" />
            </div>

            <Link
              to="/signup"
              className="block w-full text-center border border-flipkart-yellow text-flipkart-yellow font-semibold py-3 rounded hover:bg-yellow-50 transition-colors"
            >
              Create Account
            </Link>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-6 p-3 bg-blue-50 border border-blue-100 rounded text-xs text-blue-800">
            <p className="font-semibold mb-1">🧪 Demo Credentials (DummyJSON)</p>
            <p>Username: <strong>emilys</strong></p>
            <p>Password: <strong>emilyspass</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}
