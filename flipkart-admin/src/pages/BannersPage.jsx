import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import client from '../api/client';
import { ImageUploader } from '../components/ImageUploader';

const EMPTY_FORM = {
  title: '',
  subtitle: '',
  image: '',
  ctaText: '',
  ctaLink: '',
  isActive: true,
  sortOrder: 0,
};

export function BannersPage() {
  const qc = useQueryClient();
  const [editingId, setEditingId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({ defaultValues: EMPTY_FORM });

  const image = watch('image');

  const { data: banners = [], isLoading } = useQuery({
    queryKey: ['admin-hero-banners'],
    queryFn: () => client.get('/banners/hero/all').then((r) => r.data),
  });

  useEffect(() => {
    if (!editingId) {
      reset(EMPTY_FORM);
      return;
    }

    const banner = banners.find((item) => item.id === editingId);
    if (!banner) return;

    reset({
      title: banner.title,
      subtitle: banner.subtitle ?? '',
      image: banner.image ?? '',
      ctaText: banner.ctaText ?? '',
      ctaLink: banner.ctaLink ?? '',
      isActive: banner.isActive,
      sortOrder: banner.sortOrder ?? 0,
    });
  }, [editingId, banners, reset]);

  const saveMutation = useMutation({
    mutationFn: (payload) =>
      editingId
        ? client.put(`/banners/hero/${editingId}`, payload)
        : client.post('/banners/hero', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-hero-banners'] });
      toast.success(editingId ? 'Banner updated' : 'Banner created');
      setEditingId(null);
      reset(EMPTY_FORM);
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Save failed'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => client.delete(`/banners/hero/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-hero-banners'] });
      toast.success('Banner deleted');
      if (editingId) {
        setEditingId(null);
        reset(EMPTY_FORM);
      }
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Delete failed'),
  });

  const onSubmit = (values) => {
    saveMutation.mutate({
      title: values.title.trim(),
      subtitle: values.subtitle.trim(),
      image: values.image.trim(),
      ctaText: values.ctaText.trim() || null,
      ctaLink: values.ctaLink.trim() || null,
      isActive: !!values.isActive,
      sortOrder: Number(values.sortOrder) || 0,
    });
  };

  const handleEdit = (banner) => {
    setEditingId(banner.id);
  };

  const handleCancel = () => {
    setEditingId(null);
    reset(EMPTY_FORM);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Hero Banners</h1>
        {editingId && (
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2 border rounded text-sm text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="font-semibold text-gray-700 mb-4">
          {editingId ? 'Edit Hero Banner' : 'Add Hero Banner'}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              {...register('title', { required: 'Title is required' })}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
            <textarea
              {...register('subtitle')}
              rows={3}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Banner Image *</label>
            <input
              {...register('image', { required: 'Image is required' })}
              placeholder="https://... or /uploads/..."
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
            />
            <ImageUploader value={image} onChange={(url) => setValue('image', url, { shouldValidate: true })} />
            {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CTA Text</label>
              <input
                {...register('ctaText')}
                placeholder="Shop Now"
                className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CTA Link</label>
              <input
                {...register('ctaLink')}
                placeholder="/products"
                className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
              <input
                type="number"
                {...register('sortOrder', { valueAsNumber: true })}
                className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <label className="flex items-center gap-2 pt-8 text-sm text-gray-700">
              <input
                type="checkbox"
                {...register('isActive')}
                className="accent-blue-600 w-4 h-4"
              />
              Active on storefront
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saveMutation.isPending}
              className="bg-blue-600 text-white px-6 py-2 rounded text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {saveMutation.isPending ? 'Saving...' : editingId ? 'Update Banner' : 'Create Banner'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 border rounded text-sm text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left w-20">Preview</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">CTA</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-right">Sort</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">Loading...</td></tr>
            ) : banners.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No hero banners yet.</td></tr>
            ) : banners.map((banner) => (
              <tr key={banner.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <img src={banner.image} alt={banner.title} className="w-16 h-10 object-cover rounded" />
                </td>
                <td className="px-4 py-3 max-w-sm">
                  <p className="font-medium text-gray-800">{banner.title}</p>
                  {banner.subtitle && <p className="text-xs text-gray-400 line-clamp-2">{banner.subtitle}</p>}
                </td>
                <td className="px-4 py-3 text-gray-500">
                  {banner.ctaText ? (
                    <div>
                      <p>{banner.ctaText}</p>
                      {banner.ctaLink && <p className="text-xs text-gray-400">{banner.ctaLink}</p>}
                    </div>
                  ) : (
                    <span className="text-gray-300">-</span>
                  )}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${banner.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {banner.isActive ? 'Active' : 'Hidden'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-medium">{banner.sortOrder}</td>
                <td className="px-4 py-3 text-right space-x-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(banner)}
                    className="text-blue-500 hover:text-blue-700 text-xs font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Delete banner "${banner.title}"?`)) {
                        deleteMutation.mutate(banner.id);
                      }
                    }}
                    className="text-red-500 hover:text-red-700 text-xs font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
