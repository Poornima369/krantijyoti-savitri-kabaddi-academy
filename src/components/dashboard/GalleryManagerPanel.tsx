import React, { useEffect, useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import type { GalleryCategory, GalleryItem } from '../../types/academy';
import { ImageUploadField } from './ImageUploadField';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Training',
  'Matches',
  'Awards',
  'Events',
  'Education',
];

interface GalleryFormState {
  id?: string;
  titleEn: string;
  titleMr: string;
  descEn: string;
  descMr: string;
  category: GalleryCategory;
  imageUrl: string;
}

const EMPTY_GALLERY: GalleryFormState = {
  titleEn: '',
  titleMr: '',
  descEn: '',
  descMr: '',
  category: 'Training',
  imageUrl: '',
};

export function GalleryManagerPanel() {
  const { apiFetch, refreshSiteData } = useAcademy();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<GalleryFormState>(EMPTY_GALLERY);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const loadGallery = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/cms/gallery');
      if (res.ok) {
        const json = (await res.json()) as { gallery: GalleryItem[] };
        setItems(json.gallery);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadGallery();
  }, []);

  const handleEdit = (item: GalleryItem) => {
    setForm({
      id: item.id,
      titleEn: item.title.en,
      titleMr: item.title.mr,
      descEn: item.description.en,
      descMr: item.description.mr,
      category: item.category,
      imageUrl: item.imageUrl,
    });
    setEditing(true);
    setFeedback(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const payload = {
        title: { en: form.titleEn, mr: form.titleMr },
        description: { en: form.descEn, mr: form.descMr },
        category: form.category,
        imageUrl: form.imageUrl,
        isPlaceholder: false,
      };
      const url = form.id ? `/api/cms/gallery/${form.id}` : '/api/cms/gallery';
      const method = form.id ? 'PUT' : 'POST';
      const res = await apiFetch(url, { method, body: JSON.stringify(payload) });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setFeedback({ type: 'err', msg: json.error || 'Unable to save gallery item.' });
        return;
      }
      setFeedback({
        type: 'ok',
        msg: 'Gallery photograph published live in English and Marathi — no approval needed.',
      });
      setForm(EMPTY_GALLERY);
      setEditing(false);
      await loadGallery();
      await refreshSiteData();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await apiFetch(`/api/cms/gallery/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await loadGallery();
      await refreshSiteData();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#172B26]">
            Bilingual Gallery Management
          </h2>
          <p className="text-sm text-[#242824]/75">
            Upload, edit, and update genuine academy photographs immediately across English and Marathi gallery pages — no admin approval required.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_GALLERY);
            setEditing(!editing);
            setFeedback(null);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#172B26] text-[#F4EBDD] text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#C69B51]" />
          <span>{editing ? 'Close Form' : 'Upload Gallery Photo'}</span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`p-3.5 rounded-md text-sm font-medium border ${
            feedback.type === 'ok'
              ? 'bg-[#172B26]/10 border-[#172B26]/30 text-[#172B26]'
              : 'bg-[#A8492D]/10 border-[#A8492D]/40 text-[#A8492D]'
          }`}
        >
          {feedback.msg}
        </div>
      )}

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="p-6 rounded-xl bg-white border border-[#172B26]/15 space-y-4"
        >
          <h3 className="font-display text-xl font-semibold text-[#172B26]">
            {form.id ? 'Edit Gallery Photograph' : 'Add Gallery Photograph'}
          </h3>

          <ImageUploadField
            label="Photograph Upload (PNG / JPEG / WebP)"
            value={form.imageUrl}
            onChange={(url) => setForm({ ...form, imageUrl: url })}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as GalleryCategory })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm bg-white"
              >
                {GALLERY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                English Title *
              </label>
              <input
                type="text"
                required
                value={form.titleEn}
                onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Marathi Title (मराठी शीर्षक) *
              </label>
              <input
                type="text"
                required
                value={form.titleMr}
                onChange={(e) => setForm({ ...form, titleMr: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                English Description
              </label>
              <textarea
                rows={2}
                value={form.descEn}
                onChange={(e) => setForm({ ...form, descEn: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Marathi Description (मराठी वर्णन)
              </label>
              <textarea
                rows={2}
                value={form.descMr}
                onChange={(e) => setForm({ ...form, descMr: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save Gallery Entry'}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setForm(EMPTY_GALLERY);
              }}
              className="px-4 py-2.5 rounded-md border border-[#172B26]/20 text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-[#242824]/70">Loading gallery...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-[#172B26]/12 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-[#172B26]">
                  <img
                    src={item.imageUrl}
                    alt={item.title.en}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs text-[#A8492D] font-medium">
                    {item.category}
                    {item.isPlaceholder ? ' · Placeholder Slot' : ''}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#172B26]">
                    {item.title.en}
                  </h3>
                  <p className="text-xs text-[#242824]/75">{item.title.mr}</p>
                </div>
              </div>
              <div className="px-4 pb-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#172B26]/20 text-xs font-medium cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(item.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#A8492D]/30 text-xs font-medium text-[#A8492D] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
