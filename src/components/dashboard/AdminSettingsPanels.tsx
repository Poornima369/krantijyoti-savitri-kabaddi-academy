import React, { useEffect, useState } from 'react';
import { Download, KeyRound, Plus, Trash2, UserPlus } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import type {
  EnquirySubmission,
  FaqItem,
  PublicUser,
  ScheduleItem,
  SiteSettings,
} from '../../types/academy';
import { ImageUploadField } from './ImageUploadField';

export function AdminSettingsPanels({
  section,
}: {
  section:
    | 'pages'
    | 'director'
    | 'timings'
    | 'faqs'
    | 'contact-donate'
    | 'enquiries'
    | 'media'
    | 'seo'
    | 'users';
}) {
  const { siteData, apiFetch, refreshSiteData, setSession } = useAcademy();
  const [settings, setSettings] = useState<SiteSettings>(siteData.settings);
  const [schedules, setSchedules] = useState<ScheduleItem[]>(siteData.schedules);
  const [faqs, setFaqs] = useState<FaqItem[]>(siteData.faqs);
  const [enquiries, setEnquiries] = useState<EnquirySubmission[]>([]);
  const [mediaFiles, setMediaFiles] = useState<
    Array<{ filename: string; url: string; size: number; createdAt: string }>
  >([]);
  const [users, setUsers] = useState<PublicUser[]>([]);
  const [newUser, setNewUser] = useState({
    username: '',
    displayName: '',
    role: 'editor' as 'editor' | 'admin',
    password: '',
  });
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editUserForm, setEditUserForm] = useState({
    username: '',
    displayName: '',
    password: '',
  });
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSettings(siteData.settings);
    setSchedules(siteData.schedules);
    setFaqs(siteData.faqs);
    setStatusMsg(null);
  }, [section, siteData]);

  useEffect(() => {
    if (section === 'enquiries') {
      void apiFetch('/api/admin/enquiries')
        .then((r) => (r.ok ? r.json() : { enquiries: [] }))
        .then((d: { enquiries: EnquirySubmission[] }) => setEnquiries(d.enquiries || []));
    } else if (section === 'media') {
      void apiFetch('/api/admin/media')
        .then((r) => (r.ok ? r.json() : { files: [] }))
        .then((d: { files: Array<{ filename: string; url: string; size: number; createdAt: string }> }) =>
          setMediaFiles(d.files || [])
        );
    } else if (section === 'users') {
      void apiFetch('/api/admin/users')
        .then((r) => (r.ok ? r.json() : { users: [] }))
        .then((d: { users: PublicUser[] }) => setUsers(d.users || []));
    }
  }, [section, apiFetch]);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await apiFetch('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify(settings),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatusMsg({ type: 'err', text: json.error || 'Failed to save settings.' });
        return;
      }
      await refreshSiteData();
      setStatusMsg({ type: 'ok', text: 'Site settings saved and published.' });
    } finally {
      setSaving(false);
    }
  };

  const saveSchedules = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await apiFetch('/api/admin/schedules', {
        method: 'PUT',
        body: JSON.stringify({ schedules }),
      });
      if (!res.ok) {
        setStatusMsg({ type: 'err', text: 'Unable to update schedule.' });
        return;
      }
      await refreshSiteData();
      setStatusMsg({ type: 'ok', text: 'Daily ground routine updated.' });
    } finally {
      setSaving(false);
    }
  };

  const saveFaqs = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await apiFetch('/api/admin/faqs', {
        method: 'PUT',
        body: JSON.stringify({ faqs }),
      });
      if (!res.ok) {
        setStatusMsg({ type: 'err', text: 'Unable to save FAQs.' });
        return;
      }
      await refreshSiteData();
      setStatusMsg({ type: 'ok', text: 'FAQ entries updated.' });
    } finally {
      setSaving(false);
    }
  };

  const updateEnquiryStatus = async (id: string, status: EnquirySubmission['status']) => {
    const res = await apiFetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    }
  };

  const exportEnquiriesCsv = () => {
    const header = [
      'ID',
      'Date',
      'Name',
      'Age',
      'District',
      'Contact',
      'Education',
      'Language',
      'Status',
      'Message',
    ];
    const rows = enquiries.map((e) => [
      e.id,
      e.createdAt,
      e.name,
      e.age,
      e.district,
      e.contactNumber,
      e.educationDetails,
      e.preferredLanguage,
      e.status,
      e.message.replace(/\n/g, ' '),
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `academy-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const res = await apiFetch('/api/admin/users', {
      method: 'POST',
      body: JSON.stringify(newUser),
    });
    const json = (await res.json()) as { user?: PublicUser; error?: string };
    if (!res.ok || !json.user) {
      setStatusMsg({ type: 'err', text: json.error || 'Could not create user.' });
      return;
    }
    setUsers((prev) => [...prev, json.user!]);
    setNewUser({ username: '', displayName: '', role: 'editor', password: '' });
    setStatusMsg({
      type: 'ok',
      text: `${json.user.role === 'editor' ? 'Editor' : 'Admin'} account "${json.user.username}" created.`,
    });
  };

  const handleUpdateUser = async (e: React.FormEvent, id: string) => {
    e.preventDefault();
    setStatusMsg(null);
    const res = await apiFetch(`/api/admin/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(editUserForm),
    });
    const json = (await res.json()) as { user?: PublicUser; token?: string; error?: string };
    if (!res.ok || !json.user) {
      setStatusMsg({ type: 'err', text: json.error || 'Unable to update user credentials.' });
      return;
    }
    setUsers((prev) => prev.map((u) => (u.id === id ? json.user! : u)));
    if (json.token) {
      setSession(json.token, json.user);
    }
    setEditingUserId(null);
    setEditUserForm({ username: '', displayName: '', password: '' });
    setStatusMsg({
      type: 'ok',
      text: `Updated credentials for "${json.user.displayName}" (@${json.user.username}).`,
    });
  };

  const handleDeleteUser = async (id: string) => {
    const res = await apiFetch(`/api/admin/users/${id}`, { method: 'DELETE' });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) {
      setStatusMsg({ type: 'err', text: json.error || 'Unable to delete user.' });
      return;
    }
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const StatusBanner = () =>
    statusMsg ? (
      <div
        role="status"
        className={`p-3.5 rounded-md text-sm font-medium border ${
          statusMsg.type === 'ok'
            ? 'bg-[#172B26]/10 border-[#172B26]/30 text-[#172B26]'
            : 'bg-[#A8492D]/10 border-[#A8492D]/40 text-[#A8492D]'
        }`}
      >
        {statusMsg.text}
      </div>
    ) : null;

  if (section === 'pages') {
    return (
      <form onSubmit={saveSettings} className="space-y-6">
        <h2 className="font-display text-2xl font-semibold text-[#172B26]">
          Homepage & Core Bilingual Pages
        </h2>
        <StatusBanner />
        <div className="p-6 rounded-xl bg-white border border-[#172B26]/12 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Hero Headline (English)
              </label>
              <input
                type="text"
                value={settings.heroHeadline.en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroHeadline: { ...settings.heroHeadline, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Hero Headline (Marathi)
              </label>
              <input
                type="text"
                value={settings.heroHeadline.mr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroHeadline: { ...settings.heroHeadline, mr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Hero Supporting Line (English)
              </label>
              <textarea
                rows={2}
                value={settings.heroSubheadline.en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroSubheadline: { ...settings.heroSubheadline, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Hero Supporting Line (Marathi)
              </label>
              <textarea
                rows={2}
                value={settings.heroSubheadline.mr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    heroSubheadline: { ...settings.heroSubheadline, mr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Mission (English)
              </label>
              <textarea
                rows={3}
                value={settings.mission.en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    mission: { ...settings.mission, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Mission (Marathi)
              </label>
              <textarea
                rows={3}
                value={settings.mission.mr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    mission: { ...settings.mission, mr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Vision (English)
              </label>
              <textarea
                rows={3}
                value={settings.vision.en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    vision: { ...settings.vision, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Vision (Marathi)
              </label>
              <textarea
                rows={3}
                value={settings.vision.mr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    vision: { ...settings.vision, mr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save Homepage & Mission'}
          </button>
        </div>
      </form>
    );
  }

  if (section === 'director') {
    return (
      <form onSubmit={saveSettings} className="space-y-6">
        <h2 className="font-display text-2xl font-semibold text-[#172B26]">
          Director’s Profile — {settings.directorName.en}
        </h2>
        <StatusBanner />
        <div className="p-6 rounded-xl bg-white border border-[#172B26]/12 space-y-5">
          <ImageUploadField
            label="Authentic Director Photograph (Upload real portrait only)"
            value={settings.directorPhotoUrl}
            onChange={(url) => setSettings({ ...settings, directorPhotoUrl: url })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Profile Title (English)
              </label>
              <input
                type="text"
                value={settings.directorHeadline.en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    directorHeadline: { ...settings.directorHeadline, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Profile Title (Marathi)
              </label>
              <input
                type="text"
                value={settings.directorHeadline.mr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    directorHeadline: { ...settings.directorHeadline, mr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Guidance & Philosophy (English)
              </label>
              <textarea
                rows={4}
                value={settings.directorPhilosophy.en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    directorPhilosophy: { ...settings.directorPhilosophy, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#172B26] mb-1">
                Guidance & Philosophy (Marathi)
              </label>
              <textarea
                rows={4}
                value={settings.directorPhilosophy.mr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    directorPhilosophy: { ...settings.directorPhilosophy, mr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save Director Profile'}
          </button>
        </div>
      </form>
    );
  }

  if (section === 'timings') {
    return (
      <form onSubmit={saveSchedules} className="space-y-6">
        <h2 className="font-display text-2xl font-semibold text-[#172B26]">
          Daily Ground Routine & Timings Editor
        </h2>
        <StatusBanner />
        <div className="space-y-4">
          {schedules.map((slot, idx) => (
            <div
              key={slot.id}
              className="p-6 rounded-xl bg-white border border-[#172B26]/12 space-y-4"
            >
              <p className="text-xs uppercase tracking-widest text-[#A8492D] font-semibold">
                Slot 0{idx + 1} · {slot.slotKey}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Title (English)</label>
                  <input
                    type="text"
                    value={slot.title.en}
                    onChange={(e) => {
                      const next = [...schedules];
                      next[idx] = { ...slot, title: { ...slot.title, en: e.target.value } };
                      setSchedules(next);
                    }}
                    className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Title (Marathi)</label>
                  <input
                    type="text"
                    value={slot.title.mr}
                    onChange={(e) => {
                      const next = [...schedules];
                      next[idx] = { ...slot, title: { ...slot.title, mr: e.target.value } };
                      setSchedules(next);
                    }}
                    className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Time Label (English)</label>
                  <input
                    type="text"
                    value={slot.timeLabel.en}
                    onChange={(e) => {
                      const next = [...schedules];
                      next[idx] = {
                        ...slot,
                        timeLabel: { ...slot.timeLabel, en: e.target.value },
                      };
                      setSchedules(next);
                    }}
                    className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Time Label (Marathi)</label>
                  <input
                    type="text"
                    value={slot.timeLabel.mr}
                    onChange={(e) => {
                      const next = [...schedules];
                      next[idx] = {
                        ...slot,
                        timeLabel: { ...slot.timeLabel, mr: e.target.value },
                      };
                      setSchedules(next);
                    }}
                    className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Description (English)</label>
                  <textarea
                    rows={2}
                    value={slot.description.en}
                    onChange={(e) => {
                      const next = [...schedules];
                      next[idx] = {
                        ...slot,
                        description: { ...slot.description, en: e.target.value },
                      };
                      setSchedules(next);
                    }}
                    className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Description (Marathi)</label>
                  <textarea
                    rows={2}
                    value={slot.description.mr}
                    onChange={(e) => {
                      const next = [...schedules];
                      next[idx] = {
                        ...slot,
                        description: { ...slot.description, mr: e.target.value },
                      };
                      setSchedules(next);
                    }}
                    className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
        >
          {saving ? 'Saving...' : 'Save Daily Schedule'}
        </button>
      </form>
    );
  }

  if (section === 'faqs') {
    return (
      <form onSubmit={saveFaqs} className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-[#172B26]">FAQ Manager</h2>
          <button
            type="button"
            onClick={() =>
              setFaqs((prev) => [
                ...prev,
                {
                  id: `faq-${Date.now()}`,
                  category: 'about',
                  question: { en: '', mr: '' },
                  answer: { en: '', mr: '' },
                },
              ])
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#172B26] text-[#F4EBDD] text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#C69B51]" />
            <span>Add FAQ</span>
          </button>
        </div>
        <StatusBanner />
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={faq.id}
              className="p-5 rounded-xl bg-white border border-[#172B26]/12 space-y-3"
            >
              <div className="flex items-center justify-between">
                <select
                  value={faq.category}
                  onChange={(e) => {
                    const next = [...faqs];
                    next[idx] = { ...faq, category: e.target.value as FaqItem['category'] };
                    setFaqs(next);
                  }}
                  className="px-3 py-1.5 rounded-md border border-[#172B26]/20 text-xs bg-white"
                >
                  <option value="about">About</option>
                  <option value="training">Training</option>
                  <option value="education">Education</option>
                  <option value="trials">Open Trials</option>
                  <option value="facilities">Facilities</option>
                  <option value="contact">Contact</option>
                </select>
                <button
                  type="button"
                  onClick={() => setFaqs((prev) => prev.filter((f) => f.id !== faq.id))}
                  className="text-xs text-[#A8492D] hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Question (English)"
                  value={faq.question.en}
                  onChange={(e) => {
                    const next = [...faqs];
                    next[idx] = { ...faq, question: { ...faq.question, en: e.target.value } };
                    setFaqs(next);
                  }}
                  className="px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                />
                <input
                  type="text"
                  placeholder="Question (Marathi)"
                  value={faq.question.mr}
                  onChange={(e) => {
                    const next = [...faqs];
                    next[idx] = { ...faq, question: { ...faq.question, mr: e.target.value } };
                    setFaqs(next);
                  }}
                  className="px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Answer (English)"
                  value={faq.answer.en}
                  onChange={(e) => {
                    const next = [...faqs];
                    next[idx] = { ...faq, answer: { ...faq.answer, en: e.target.value } };
                    setFaqs(next);
                  }}
                  className="px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Answer (Marathi)"
                  value={faq.answer.mr}
                  onChange={(e) => {
                    const next = [...faqs];
                    next[idx] = { ...faq, answer: { ...faq.answer, mr: e.target.value } };
                    setFaqs(next);
                  }}
                  className="px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
                />
              </div>
            </div>
          ))}
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
        >
          {saving ? 'Saving...' : 'Save FAQ Entries'}
        </button>
      </form>
    );
  }

  if (section === 'contact-donate') {
    return (
      <form onSubmit={saveSettings} className="space-y-6">
        <h2 className="font-display text-2xl font-semibold text-[#172B26]">
          Contact Details, Donations & Navigation Menus
        </h2>
        <StatusBanner />
        <div className="p-6 rounded-xl bg-white border border-[#172B26]/12 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Address (English)</label>
              <textarea
                rows={2}
                value={settings.address.en}
                onChange={(e) =>
                  setSettings({ ...settings, address: { ...settings.address, en: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Address (Marathi)</label>
              <textarea
                rows={2}
                value={settings.address.mr}
                onChange={(e) =>
                  setSettings({ ...settings, address: { ...settings.address, mr: e.target.value } })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Phone Numbers (comma-separated)
              </label>
              <input
                type="text"
                value={settings.phones.join(', ')}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    phones: e.target.value
                      .split(',')
                      .map((p) => p.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Instagram URL</label>
              <input
                type="url"
                value={settings.instagramUrl}
                onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Enquiry Notification Email
              </label>
              <input
                type="email"
                value={settings.enquiryEmail}
                onChange={(e) => setSettings({ ...settings, enquiryEmail: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Donation Account Name
              </label>
              <input
                type="text"
                value={settings.donationDetails.accountName}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    donationDetails: { ...settings.donationDetails, accountName: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Bank Name</label>
              <input
                type="text"
                value={settings.donationDetails.bankName}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    donationDetails: { ...settings.donationDetails, bankName: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Account Number</label>
              <input
                type="text"
                value={settings.donationDetails.accountNumber}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    donationDetails: { ...settings.donationDetails, accountNumber: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">IFSC Code</label>
              <input
                type="text"
                value={settings.donationDetails.ifscCode}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    donationDetails: { ...settings.donationDetails, ifscCode: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">UPI ID</label>
              <input
                type="text"
                value={settings.donationDetails.upiId}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    donationDetails: { ...settings.donationDetails, upiId: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                WhatsApp Number (with country code, e.g. 918421458383)
              </label>
              <input
                type="text"
                value={settings.donationDetails.whatsappNumber}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    donationDetails: { ...settings.donationDetails, whatsappNumber: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <ImageUploadField
                label="Trust UPI QR Code Image"
                value={settings.donationDetails.qrImageUrl}
                onChange={(url) =>
                  setSettings({
                    ...settings,
                    donationDetails: { ...settings.donationDetails, qrImageUrl: url },
                  })
                }
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Donation Instructions (English)
              </label>
              <textarea
                rows={3}
                value={settings.donationInstructions.en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    donationInstructions: { ...settings.donationInstructions, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Donation Instructions (Marathi)
              </label>
              <textarea
                rows={3}
                value={settings.donationInstructions.mr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    donationInstructions: { ...settings.donationInstructions, mr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#172B26]/10 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#172B26]">
              Navigation Menu Visibility
            </p>
            <div className="flex flex-wrap gap-4">
              {(Object.keys(settings.menuVisibility) as Array<keyof SiteSettings['menuVisibility']>).map(
                (key) => (
                  <label key={key} className="inline-flex items-center gap-2 text-xs capitalize">
                    <input
                      type="checkbox"
                      checked={settings.menuVisibility[key]}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          menuVisibility: {
                            ...settings.menuVisibility,
                            [key]: e.target.checked,
                          },
                        })
                      }
                    />
                    <span>{key}</span>
                  </label>
                )
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save Contact, Donations & Menus'}
          </button>
        </div>
      </form>
    );
  }

  if (section === 'enquiries') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#172B26]">
              Selection Trials & Contact Enquiries
            </h2>
            <p className="text-sm text-[#242824]/75">
              Review athlete trial enquiries submitted from the bilingual Contact page.
            </p>
          </div>
          {enquiries.length > 0 && (
            <button
              type="button"
              onClick={exportEnquiriesCsv}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#172B26] text-[#F4EBDD] text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#C69B51]" />
              <span>Export CSV</span>
            </button>
          )}
        </div>

        <div className="bg-white rounded-xl border border-[#172B26]/12 divide-y divide-[#172B26]/10">
          {enquiries.length === 0 ? (
            <p className="p-8 text-sm text-[#242824]/70 text-center">
              No selection trial enquiries have been submitted yet.
            </p>
          ) : (
            enquiries.map((enq) => (
              <div key={enq.id} className="p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#172B26]">
                      {enq.name}
                    </h3>
                      <p className="text-xs text-[#879A8C] tabular-nums">
                        Age {enq.age} · {enq.district} · {enq.contactNumber} · Lang:{' '}
                        {enq.preferredLanguage.toUpperCase()} ·{' '}
                        {new Date(enq.createdAt).toLocaleString()}
                      </p>
                      <p className="text-xs text-[#A8492D]">
                        Target: {enq.emailRecipient || settings.enquiryEmail} · Status:{' '}
                        {enq.emailDeliveryStatus === 'sent'
                          ? 'Delivered via Mail Relay'
                          : enq.emailDeliveryStatus === 'failed'
                            ? 'Saved in Dashboard (mail retry skipped)'
                            : 'Saved in Dashboard (direct email button offered)'}
                      </p>
                    </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={enq.status}
                      onChange={(e) =>
                        void updateEnquiryStatus(
                          enq.id,
                          e.target.value as EnquirySubmission['status']
                        )
                      }
                      className="px-2.5 py-1.5 rounded-md border border-[#172B26]/20 text-xs bg-white"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="contacted">Contacted</option>
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await apiFetch(`/api/admin/enquiries/${enq.id}`, {
                          method: 'DELETE',
                        });
                        if (res.ok) {
                          setEnquiries((prev) => prev.filter((x) => x.id !== enq.id));
                        }
                      }}
                      className="p-1.5 text-[#A8492D] hover:bg-[#A8492D]/10 rounded cursor-pointer"
                      aria-label="Delete enquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs font-medium text-[#172B26]">
                  Education: {enq.educationDetails}
                </p>
                <p className="text-sm text-[#242824]/85">{enq.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (section === 'media') {
    return (
      <div className="space-y-6">
        <h2 className="font-display text-2xl font-semibold text-[#172B26]">Media Library</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {mediaFiles.length === 0 ? (
            <p className="col-span-full p-6 rounded-xl bg-white border border-[#172B26]/12 text-sm text-[#242824]/70">
              No uploaded files in `/uploads/` yet.
            </p>
          ) : (
            mediaFiles.map((file) => (
              <div
                key={file.filename}
                className="bg-white rounded-xl border border-[#172B26]/12 overflow-hidden"
              >
                <div className="aspect-square bg-[#172B26]">
                  <img src={file.url} alt={file.filename} className="w-full h-full object-cover" />
                </div>
                <div className="p-3 flex items-center justify-between gap-2 text-xs">
                  <span className="truncate text-[#242824]/75 tabular-nums">
                    {Math.round(file.size / 1024)} KB
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await apiFetch(`/api/admin/media/${file.filename}`, {
                        method: 'DELETE',
                      });
                      if (res.ok) {
                        setMediaFiles((prev) => prev.filter((f) => f.filename !== file.filename));
                      }
                    }}
                    className="text-[#A8492D] hover:underline cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (section === 'seo') {
    return (
      <form onSubmit={saveSettings} className="space-y-6">
        <h2 className="font-display text-2xl font-semibold text-[#172B26]">
          Bilingual SEO & Search Engine Visibility
        </h2>
        <StatusBanner />
        <div className="p-6 rounded-xl bg-white border border-[#172B26]/12 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">SEO Page Title (English)</label>
              <input
                type="text"
                value={settings.seoTitle.en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seoTitle: { ...settings.seoTitle, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">SEO Page Title (Marathi)</label>
              <input
                type="text"
                value={settings.seoTitle.mr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seoTitle: { ...settings.seoTitle, mr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Meta Description (English)</label>
              <textarea
                rows={3}
                value={settings.seoDescription.en}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seoDescription: { ...settings.seoDescription, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Meta Description (Marathi)</label>
              <textarea
                rows={3}
                value={settings.seoDescription.mr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seoDescription: { ...settings.seoDescription, mr: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">
                Google Search Console Verification Code (meta tag content token, optional)
              </label>
              <input
                type="text"
                placeholder="Paste verification token from Google Search Console HTML tag method"
                value={settings.googleSiteVerification || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    googleSiteVerification: e.target.value,
                  })
                }
                className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
              />
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#FAF5EC] border border-[#C69B51]/40 text-xs text-[#242824]/85 space-y-2">
            <p className="font-semibold text-[#172B26]">
              Live Search Engine Endpoints & Checklist (Google / Bing)
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A8492D] font-semibold underline"
              >
                Open XML Sitemap (/sitemap.xml)
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A8492D] font-semibold underline"
              >
                Open Crawler Rules (/robots.txt)
              </a>
            </div>
            <p className="leading-relaxed">
              Every bilingual English & Marathi page includes Schema.org structured data, hreflang tags, and canonical URLs. After deploying on Vercel, submit <code>/sitemap.xml</code> in Google Search Console & Bing Webmaster Tools and verify your Google Business Profile at Manjri Budruk, Pune.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save SEO Metadata'}
          </button>
        </div>
      </form>
    );
  }

  // Users & Roles
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#172B26]">
          User & Role Management
        </h2>
        <p className="text-sm text-[#242824]/75">
          Create separate Editor accounts restricted strictly to Blog and Gallery updates (live immediately with no approval required), or additional Administrator accounts.
        </p>
      </div>
      <div className="p-4 rounded-xl bg-[#FAF5EC] border border-[#C69B51]/45 text-xs text-[#242824]/85 flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>Dedicated Editor Login URL:</strong>{' '}
          <code className="px-1.5 py-0.5 rounded bg-[#172B26]/10 text-[#172B26]">/editor-portal/</code>
        </span>
        <span className="text-[#A8492D] font-medium">
          Editors cannot view or modify pages, timings, enquiries, donations, or user settings.
        </span>
      </div>
      <StatusBanner />

      <form
        onSubmit={handleCreateUser}
        className="p-6 rounded-xl bg-white border border-[#172B26]/12 space-y-4"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-[#172B26]">
          <UserPlus className="w-4 h-4 text-[#A8492D]" />
          <span>Add New User Account</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            required
            placeholder="Username (e.g. priya.editor)"
            value={newUser.username}
            onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
            className="px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Display Name"
            value={newUser.displayName}
            onChange={(e) => setNewUser({ ...newUser, displayName: e.target.value })}
            className="px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
          />
          <select
            value={newUser.role}
            onChange={(e) =>
              setNewUser({ ...newUser, role: e.target.value === 'admin' ? 'admin' : 'editor' })
            }
            className="px-3 py-2 rounded-md border border-[#172B26]/20 text-sm bg-white"
          >
            <option value="editor">Editor (Blog & Gallery Only)</option>
            <option value="admin">Administrator (Full Access)</option>
          </select>
          <input
            type="password"
            required
            minLength={8}
            placeholder="Password (min 8 chars)"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            className="px-3 py-2 rounded-md border border-[#172B26]/20 text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-md bg-[#172B26] text-[#F4EBDD] text-xs font-semibold cursor-pointer"
        >
          Create Account
        </button>
      </form>

      <div className="bg-white rounded-xl border border-[#172B26]/12 divide-y divide-[#172B26]/10">
        {users.map((u) => {
          const isEditing = editingUserId === u.id;
          return (
            <div key={u.id} className="p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#172B26]">
                    {u.displayName}{' '}
                    <span className="text-xs font-normal text-[#879A8C]">(@{u.username})</span>
                  </p>
                  <p className="text-xs text-[#A8492D] font-medium uppercase tracking-wider">
                    {u.role === 'editor' ? 'Editor — Blogs & Gallery Only' : 'Administrator'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (isEditing) {
                        setEditingUserId(null);
                      } else {
                        setEditingUserId(u.id);
                        setEditUserForm({
                          username: u.username,
                          displayName: u.displayName,
                          password: '',
                        });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172B26] hover:text-[#C69B51] cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>{isEditing ? 'Cancel Edit' : 'Set Username / Password'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteUser(u.id)}
                    className="text-xs text-[#A8492D] hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {isEditing && (
                <form
                  onSubmit={(e) => void handleUpdateUser(e, u.id)}
                  className="pt-3 border-t border-[#172B26]/10 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
                >
                  <div>
                    <label className="block text-[11px] font-semibold text-[#172B26] mb-1">
                      New Username
                    </label>
                    <input
                      type="text"
                      required
                      value={editUserForm.username}
                      onChange={(e) =>
                        setEditUserForm({ ...editUserForm, username: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#172B26] mb-1">
                      Display Name
                    </label>
                    <input
                      type="text"
                      required
                      value={editUserForm.displayName}
                      onChange={(e) =>
                        setEditUserForm({ ...editUserForm, displayName: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#172B26] mb-1">
                      New Password (min 8 chars, optional)
                    </label>
                    <input
                      type="password"
                      minLength={8}
                      placeholder="Leave blank to keep existing"
                      value={editUserForm.password}
                      onChange={(e) =>
                        setEditUserForm({ ...editUserForm, password: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-md border border-[#172B26]/20 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-3 flex gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold cursor-pointer"
                    >
                      Save New Credentials
                    </button>
                  </div>
                </form>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
