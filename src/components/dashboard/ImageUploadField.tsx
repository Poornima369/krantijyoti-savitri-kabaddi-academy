import React, { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
}

export function ImageUploadField({ label, value, onChange }: ImageUploadFieldProps) {
  const { apiFetch } = useAcademy();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError(null);

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setError('Only PNG, JPEG, or WebP images are allowed.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be under 5 MB.');
      return;
    }

    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });

      const res = await apiFetch('/api/upload', {
        method: 'POST',
        body: JSON.stringify({
          filename: file.name,
          mimeType: file.type,
          dataBase64: dataUrl,
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        setError(json.error || 'Upload failed.');
        return;
      }
      onChange(json.url);
    } catch {
      setError('Upload failed due to a network error.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B26]">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... or upload an image file"
          className="flex-1 w-full px-3 py-2 rounded-md border border-[#172B26]/20 bg-white text-sm text-[#242824]"
        />
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#172B26] text-[#F4EBDD] text-xs font-semibold hover:bg-[#243d36] disabled:opacity-60 cursor-pointer whitespace-nowrap"
        >
          <Upload className="w-3.5 h-3.5 text-[#C69B51]" />
          <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
        </button>
      </div>
      {error && <p className="text-xs text-[#A8492D] font-medium">{error}</p>}
      {value && (
        <div className="w-40 h-24 rounded-md overflow-hidden border border-[#172B26]/15 bg-[#172B26]">
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
        </div>
      )}
    </div>
  );
}
