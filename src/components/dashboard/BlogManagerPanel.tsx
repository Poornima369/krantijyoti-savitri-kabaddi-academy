import React, { useEffect, useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import type { BlogPost } from '../../types/academy';
import { ImageUploadField } from './ImageUploadField';

interface BlogFormState {
  id?: string;
  titleEn: string;
  titleMr: string;
  summaryEn: string;
  summaryMr: string;
  bodyEn: string;
  bodyMr: string;
  featuredImage: string;
  categoryEn: string;
  categoryMr: string;
  status: 'published' | 'draft';
  featured: boolean;
}

const EMPTY_FORM: BlogFormState = {
  titleEn: '',
  titleMr: '',
  summaryEn: '',
  summaryMr: '',
  bodyEn: '',
  bodyMr: '',
  featuredImage: '',
  categoryEn: 'Academy News',
  categoryMr: 'अकॅडमी बातम्या',
  status: 'published',
  featured: false,
};

export function BlogManagerPanel() {
  const { apiFetch, refreshSiteData } = useAcademy();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<BlogFormState>(EMPTY_FORM);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/cms/blogs');
      if (res.ok) {
        const json = (await res.json()) as { blogs: BlogPost[] };
        setBlogs(json.blogs);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadBlogs();
  }, []);

  const handleEdit = (post: BlogPost) => {
    setForm({
      id: post.id,
      titleEn: post.title.en,
      titleMr: post.title.mr,
      summaryEn: post.summary.en,
      summaryMr: post.summary.mr,
      bodyEn: post.body.en,
      bodyMr: post.body.mr,
      featuredImage: post.featuredImage,
      categoryEn: post.category.en,
      categoryMr: post.category.mr,
      status: post.status,
      featured: Boolean(post.featured),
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
        summary: { en: form.summaryEn, mr: form.summaryMr },
        body: { en: form.bodyEn, mr: form.bodyMr },
        featuredImage: form.featuredImage,
        category: { en: form.categoryEn, mr: form.categoryMr },
        status: form.status,
        featured: form.featured,
      };
      const url = form.id ? `/api/cms/blogs/${form.id}` : '/api/cms/blogs';
      const method = form.id ? 'PUT' : 'POST';
      const res = await apiFetch(url, { method, body: JSON.stringify(payload) });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setFeedback({ type: 'err', msg: json.error || 'Failed to save article.' });
        return;
      }
      setFeedback({
        type: 'ok',
        msg:
          form.status === 'published'
            ? 'Article published directly to both English and Marathi listings.'
            : 'Article draft saved.',
      });
      setForm(EMPTY_FORM);
      setEditing(false);
      await loadBlogs();
      await refreshSiteData();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await apiFetch(`/api/cms/blogs/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await loadBlogs();
      await refreshSiteData();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#172B26]">
            Bilingual Blog & News Management
          </h2>
          <p className="text-sm text-[#242824]/75">
            Create, edit, update, and publish bilingual articles directly to English and Marathi pages immediately — no admin approval required.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_FORM);
            setEditing(!editing);
            setFeedback(null);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#172B26] text-[#F4EBDD] text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#C69B51]" />
          <span>{editing ? 'Close Editor' : 'New Article'}</span>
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
          className="p-6 rounded-xl bg-white border border-[#172B26]/15 space-y-5"
        >
          <h3 className="font-display text-xl font-semibold text-[#172B26]">
            {form.id ? 'Edit Bilingual Article' : 'Create Bilingual Article'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                1. English Title *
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
                2. Marathi Title (मराठी शीर्षक) *
              </label>
              <input
                type="text"
                required
                value={form.titleMr}
                onChange={(e) => setForm({ ...form, titleMr: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                3. English Subtitle / Summary *
              </label>
              <textarea
                rows={2}
                required
                value={form.summaryEn}
                onChange={(e) => setForm({ ...form, summaryEn: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                4. Marathi Subtitle / Summary (मराठी सारांश) *
              </label>
              <textarea
                rows={2}
                required
                value={form.summaryMr}
                onChange={(e) => setForm({ ...form, summaryMr: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                5. English Article Body *
              </label>
              <textarea
                rows={6}
                required
                value={form.bodyEn}
                onChange={(e) => setForm({ ...form, bodyEn: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                6. Marathi Article Body (मराठी मुख्य लेख) *
              </label>
              <textarea
                rows={6}
                required
                value={form.bodyMr}
                onChange={(e) => setForm({ ...form, bodyMr: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
          </div>

          {/* 7. Featured Image Upload */}
          <ImageUploadField
            label="7. Featured Image Upload"
            value={form.featuredImage}
            onChange={(url) => setForm({ ...form, featuredImage: url })}
          />

          {/* 8. Category & 9. Publication Status */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                8a. Category (English)
              </label>
              <input
                type="text"
                value={form.categoryEn}
                onChange={(e) => setForm({ ...form, categoryEn: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                8b. Category (Marathi)
              </label>
              <input
                type="text"
                value={form.categoryMr}
                onChange={(e) => setForm({ ...form, categoryMr: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                9. Publication Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value === 'draft' ? 'draft' : 'published' })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm bg-white"
              >
                <option value="published">Published (Live Immediately)</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-sm text-[#172B26] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="rounded border-[#172B26]/30"
                />
                <span>Set as Featured Story</span>
              </label>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold hover:bg-[#d6ad63] cursor-pointer"
            >
              {saving ? 'Saving...' : form.id ? 'Update Article' : 'Publish / Save Article'}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setForm(EMPTY_FORM);
              }}
              className="px-4 py-2.5 rounded-md border border-[#172B26]/20 text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Articles Table */}
      <div className="bg-white rounded-xl border border-[#172B26]/12 overflow-hidden">
        {loading ? (
          <p className="p-6 text-sm text-[#242824]/70">Loading articles...</p>
        ) : blogs.length === 0 ? (
          <p className="p-6 text-sm text-[#242824]/70">No articles created yet.</p>
        ) : (
          <div className="divide-y divide-[#172B26]/10">
            {blogs.map((post) => (
              <div
                key={post.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs text-[#879A8C] tabular-nums">
                    <span className="font-semibold text-[#A8492D]">
                      {post.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                    {' · '}
                    <span>{post.category.en}</span>
                    {' · '}
                    <span>{post.publishedAt}</span>
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#172B26]">
                    {post.title.en}
                  </h3>
                  <p className="text-xs text-[#242824]/75">{post.title.mr}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEdit(post)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#172B26]/20 text-xs font-medium text-[#172B26] hover:border-[#C69B51] cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(post.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#A8492D]/30 text-xs font-medium text-[#A8492D] hover:bg-[#A8492D]/10 cursor-pointer"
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
    </div>
  );
}
