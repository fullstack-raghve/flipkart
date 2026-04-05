import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import client from '../api/client';
import { ImageUploader } from '../components/ImageUploader';

export function ProductFormPage() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm({
    defaultValues: { title: '', description: '', price: '', discountPercentage: '', stock: '', brand: '', categorySlug: '', thumbnail: '', images: '' },
  });

  const thumbnail = watch('thumbnail');

  // Load existing product when editing
  const { data: product } = useQuery({
    queryKey: ['admin-product', id],
    queryFn: () => client.get(`/products/${id}`).then((r) => r.data),
    enabled: isEdit,
  });

  useEffect(() => {
    if (product) {
      reset({
        title: product.title,
        description: product.description,
        price: product.price,
        discountPercentage: product.discountPercentage,
        stock: product.stock,
        brand: product.brand ?? '',
        categorySlug: product.category,
        thumbnail: product.thumbnail,
        images: (product.images ?? []).join('\n'),
      });
    }
  }, [product, reset]);

  // Load categories for dropdown
  const { data: categories = [] } = useQuery({
    queryKey: ['admin-categories-list'],
    queryFn: () => client.get('/categories').then((r) => r.data),
  });

  const mutation = useMutation({
    mutationFn: (data) =>
      isEdit
        ? client.put(`/products/${id}`, data)
        : client.post('/products', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-products'] });
      if (isEdit) qc.invalidateQueries({ queryKey: ['admin-product', id] });
      toast.success(isEdit ? 'Product updated' : 'Product created');
      navigate('/products');
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Save failed'),
  });

  const onSubmit = (values) => {
    mutation.mutate({
      ...values,
      price: Number(values.price),
      discountPercentage: Number(values.discountPercentage) || 0,
      stock: Number(values.stock) || 0,
      images: values.images ? values.images.split('\n').map((s) => s.trim()).filter(Boolean) : [],
    });
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEdit ? 'Edit Product' : 'Add Product'}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow p-6 space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input
            {...register('title', { required: 'Title is required' })}
            className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            {...register('description')}
            rows={3}
            className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Price row */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price ($) *</label>
            <input
              type="number"
              step="0.01"
              {...register('price', { required: 'Price is required', min: { value: 0, message: 'Must be ≥ 0' } })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Discount %</label>
            <input
              type="number"
              step="0.1"
              {...register('discountPercentage', { min: 0, max: 100 })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
            <input
              type="number"
              {...register('stock', { min: 0 })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Brand + Category */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
            <input
              {...register('brand')}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select
              {...register('categorySlug', { required: 'Category is required' })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
            {errors.categorySlug && <p className="text-red-500 text-xs mt-1">{errors.categorySlug.message}</p>}
          </div>
        </div>

        {/* Thumbnail */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Thumbnail URL</label>
          <input
            {...register('thumbnail')}
            className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
            placeholder="https://..."
          />
          <ImageUploader value={thumbnail} onChange={(url) => setValue('thumbnail', url)} />
        </div>

        {/* Images */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Additional Images <span className="text-gray-400 font-normal">(one URL per line)</span>
          </label>
          <textarea
            {...register('images')}
            rows={3}
            placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
            className="w-full border rounded px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={mutation.isPending}
            className="bg-blue-600 text-white px-6 py-2 rounded text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {mutation.isPending ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="px-6 py-2 border rounded text-sm text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
