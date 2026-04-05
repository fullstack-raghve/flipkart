import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const INITIAL = {
  firstName: '',
  lastName: '',
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function FieldError({ msg }) {
  return msg ? <p className="text-xs text-red-500 mt-0.5">{msg}</p> : null;
}

export function SignupPage() {
  const { signup, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate('/', { replace: true });
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    document.title = 'Create Account — Flipkart';
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerError('');
  };

  function validate() {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    if (!form.lastName.trim()) e.lastName = 'Last name is required';
    if (!form.username.trim()) e.username = 'Username is required';
    else if (form.username.length < 3) e.username = 'At least 3 characters';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'At least 6 characters';
    if (form.confirmPassword !== form.password) e.confirmPassword = 'Passwords do not match';
    return e;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    try {
      await signup({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate('/', { replace: true });
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-flipkart-gray flex items-center justify-center px-4 py-8">
      <div className="bg-white shadow-lg rounded w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Create Account</h1>

        {serverError && (
          <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm rounded px-3 py-2 mb-4">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                First Name
              </label>
              <input
                id="firstName"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="John"
                className={`w-full border-b-2 outline-none py-2 text-sm transition-colors ${errors.firstName ? 'border-red-400' : 'border-gray-300 focus:border-flipkart-blue'}`}
              />
              <FieldError msg={errors.firstName} />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                Last Name
              </label>
              <input
                id="lastName"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Doe"
                className={`w-full border-b-2 outline-none py-2 text-sm transition-colors ${errors.lastName ? 'border-red-400' : 'border-gray-300 focus:border-flipkart-blue'}`}
              />
              <FieldError msg={errors.lastName} />
            </div>
          </div>

          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              id="username"
              name="username"
              autoComplete="username"
              value={form.username}
              onChange={handleChange}
              placeholder="johndoe123"
              className={`w-full border-b-2 outline-none py-2 text-sm transition-colors ${errors.username ? 'border-red-400' : 'border-gray-300 focus:border-flipkart-blue'}`}
            />
            <FieldError msg={errors.username} />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={`w-full border-b-2 outline-none py-2 text-sm transition-colors ${errors.email ? 'border-red-400' : 'border-gray-300 focus:border-flipkart-blue'}`}
            />
            <FieldError msg={errors.email} />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              className={`w-full border-b-2 outline-none py-2 text-sm transition-colors ${errors.password ? 'border-red-400' : 'border-gray-300 focus:border-flipkart-blue'}`}
            />
            <FieldError msg={errors.password} />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              className={`w-full border-b-2 outline-none py-2 text-sm transition-colors ${errors.confirmPassword ? 'border-red-400' : 'border-gray-300 focus:border-flipkart-blue'}`}
            />
            <FieldError msg={errors.confirmPassword} />
          </div>

          <p className="text-xs text-gray-500">
            By continuing, you agree to Flipkart's Terms of Use and Privacy Policy.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-flipkart-yellow text-white font-semibold py-3 rounded hover:bg-yellow-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Account…' : 'Create Account'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-flipkart-blue font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
