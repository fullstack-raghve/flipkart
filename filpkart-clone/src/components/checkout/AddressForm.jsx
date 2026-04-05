const FIELDS = [
  { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
  { name: 'phone', label: 'Mobile Number', type: 'tel', placeholder: '10-digit mobile number', required: true },
  { name: 'pincode', label: 'Pincode', type: 'text', placeholder: '6-digit pincode', required: true },
  { name: 'address', label: 'Address (House No., Building, Street)', type: 'text', placeholder: 'Street address', required: true },
  { name: 'city', label: 'Town / City', type: 'text', placeholder: 'City', required: true },
  { name: 'state', label: 'State', type: 'text', placeholder: 'State', required: true },
];

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Full name is required';
  if (!form.phone.trim()) errors.phone = 'Mobile number is required';
  else if (!/^\+?[\d\s-]{8,15}$/.test(form.phone.trim())) errors.phone = 'Enter a valid mobile number';
  if (!form.pincode.trim()) errors.pincode = 'Pincode is required';
  else if (!/^\d{5,6}$/.test(form.pincode.trim())) errors.pincode = 'Enter a valid pincode';
  if (!form.address.trim()) errors.address = 'Address is required';
  if (!form.city.trim()) errors.city = 'City is required';
  if (!form.state.trim()) errors.state = 'State is required';
  return errors;
}

/**
 * Address collection form used inside CheckoutModal.
 * Calls onSubmit(addressData) on valid submission.
 */
export function AddressForm({ initialValues = {}, onSubmit, loading }) {
  const [form, setForm] = useState({
    name: '', phone: '', pincode: '', address: '', city: '', state: '', ...initialValues,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="space-y-3">
        {FIELDS.map(({ name, label, type, placeholder }) => (
          <div key={name}>
            <label htmlFor={`addr-${name}`} className="block text-xs font-medium text-gray-600 mb-0.5">
              {label} {/* required fields don't need asterisk in a compact form */}
            </label>
            <input
              id={`addr-${name}`}
              name={name}
              type={type}
              value={form[name]}
              onChange={handleChange}
              placeholder={placeholder}
              className={`w-full border rounded px-3 py-2 text-sm outline-none transition-colors ${
                errors[name]
                  ? 'border-red-400 focus:border-red-500'
                  : 'border-gray-300 focus:border-flipkart-blue'
              }`}
            />
            {errors[name] && (
              <p className="text-xs text-red-500 mt-0.5">{errors[name]}</p>
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full bg-flipkart-yellow text-white font-semibold py-3 rounded hover:bg-yellow-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Initiating Payment…' : 'Proceed to Pay'}
      </button>
    </form>
  );
}

// useState needs to be imported — include it at the top via a separate import statement
import { useState } from 'react';
