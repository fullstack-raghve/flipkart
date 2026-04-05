import { useRef, useState } from 'react';
import client from '../api/client';

export function ImageUploader({ value, onChange }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file) => {
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const { data } = await client.post('/upload/image', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const fullUrl = `${import.meta.env.VITE_ADMIN_API_URL || 'http://localhost:3001'}${data.url}`;
      onChange(fullUrl);
    } catch (e) {
      setError(e.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-400 transition-colors"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
      >
        {value ? (
          <img src={value} alt="preview" className="mx-auto max-h-32 object-contain rounded" />
        ) : (
          <div className="text-gray-400 text-sm">
            {uploading ? 'Uploading...' : 'Click or drag an image here'}
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />
      {error && <p className="text-red-500 text-xs">{error}</p>}
      <p className="text-xs text-gray-400">Or enter a URL manually in the field above</p>
    </div>
  );
}
