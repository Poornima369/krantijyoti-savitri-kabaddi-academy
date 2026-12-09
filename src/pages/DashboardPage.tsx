import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CalendarClock,
  CheckCircle2,
  FileText,
  Globe,
  HelpCircle,
  Image,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Package,
  Phone,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { GENUINE_CREST_IMAGE } from '../data/seedData';
import { AdminSettingsPanels } from '../components/dashboard/AdminSettingsPanels';
import { BlogManagerPanel } from '../components/dashboard/BlogManagerPanel';
import { GalleryManagerPanel } from '../components/dashboard/GalleryManagerPanel';

type DashboardTab =
  | 'blogs'
  | 'gallery'
  | 'editor-credentials'
  | 'pages'
  | 'director'
  | 'timings'
  | 'faqs'
  | 'contact-donate'
  | 'enquiries'
  | 'media'
  | 'seo'
  | 'users'
  | 'wordpress';

export function DashboardPage({ portalMode = 'admin' }: { portalMode?: 'admin' | 'editor' }) {
  const { authUser, setSession, apiFetch, navigate } = useAcademy();
  const [bootstrapStatus, setBootstrapStatus] = useState<{
    needsFirstAdminSetup: boolean;
    needsFirstEditorSetup: boolean;
    envAdminPasscodeActive: boolean;
    hasEditorAccount: boolean;
  } | null>(null);

  const [loginRoleTab, setLoginRoleTab] = useState<'admin' | 'editor'>(portalMode);
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<DashboardTab>('blogs');

  // Editor self-service credential update state
  const [credCurrentPassword, setCredCurrentPassword] = useState('');
  const [credUsername, setCredUsername] = useState('');
  const [credDisplayName, setCredDisplayName] = useState('');
  const [credNewPassword, setCredNewPassword] = useState('');
  const [credStatus, setCredStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [credSaving, setCredSaving] = useState(false);

  useEffect(() => {
    setLoginRoleTab(portalMode);
    setAuthError(null);
  }, [portalMode]);

  useEffect(() => {
    if (authUser) {
      setCredUsername(authUser.username);
      setCredDisplayName(authUser.displayName);
      setCredCurrentPassword('');
      setCredNewPassword('');
      setCredStatus(null);
    }
  }, [authUser]);

  const loadBootstrapStatus = () => {
    void fetch('/api/auth/bootstrap-status')
      .then((r) => r.json())
      .then((d) => setBootstrapStatus(d))
      .catch(() =>
        setBootstrapStatus({
          needsFirstAdminSetup: false,
          needsFirstEditorSetup: false,
          envAdminPasscodeActive: false,
          hasEditorAccount: false,
        })
      );
  };

  useEffect(() => {
    if (!authUser) {
      loadBootstrapStatus();
    }
  }, [authUser]);

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSubmitting(true);
    try {
      const endpoint =
        loginRoleTab === 'editor' ? '/api/auth/bootstrap-editor' : '/api/auth/bootstrap';
      const res = await apiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify({ username, displayName, password }),
      });
      const json = (await res.json()) as { token?: string; user?: any; error?: string };
      if (!res.ok || !json.token || !json.user) {
        setAuthError(json.error || 'Could not initialize account.');
        return;
      }
      setSession(json.token, json.user);
      loadBootstrapStatus();
      setPassword('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSubmitting(true);
    try {
      const res = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      const json = (await res.json()) as { token?: string; user?: any; error?: string };
      if (!res.ok || !json.token || !json.user) {
        setAuthError(json.error || 'Invalid credentials.');
        return;
      }
      if (loginRoleTab === 'admin' && json.user.role === 'editor') {
        setAuthError(
          'Editor accounts have separate access. Please use the Editor Login tab or open /editor-portal/.'
        );
        return;
      }
      if (loginRoleTab === 'editor' && json.user.role === 'admin') {
        setAuthError(
          'Administrator accounts sign in via the Administrator tab at /academy-dashboard/.'
        );
        return;
      }
      setSession(json.token, json.user);
      setPassword('');
      setActiveTab('blogs');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditorCredentialUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredStatus(null);
    setCredSaving(true);
    try {
      const res = await apiFetch('/api/cms/account', {
        method: 'PATCH',
        body: JSON.stringify({
          currentPassword: credCurrentPassword,
          username: credUsername,
          displayName: credDisplayName,
          newPassword: credNewPassword,
        }),
      });
      const json = (await res.json()) as { token?: string; user?: any; error?: string };
      if (!res.ok || !json.token || !json.user) {
        setCredStatus({ type: 'err', text: json.error || 'Unable to update credentials.' });
        return;
      }
      setSession(json.token, json.user);
      setCredCurrentPassword('');
      setCredNewPassword('');
      setCredStatus({
        type: 'ok',
        text: `Editor credentials updated. Username is now "@${json.user.username}".`,
      });
    } finally {
      setCredSaving(false);
    }
  };

  if (!authUser) {
    const isAdminSetup =
      Boolean(bootstrapStatus?.needsFirstAdminSetup) && loginRoleTab === 'admin';
    const isEditorSetup =
      Boolean(bootstrapStatus?.needsFirstEditorSetup) && loginRoleTab === 'editor';
    const isSetup = isAdminSetup || isEditorSetup;
    const missingEditorWithAdminPresent =
      loginRoleTab === 'editor' &&
      bootstrapStatus !== null &&
      !bootstrapStatus.hasEditorAccount &&
      !bootstrapStatus.needsFirstEditorSetup;

    return (
      <section className="py-16 lg:py-24 bg-[#F4EBDD] min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-[#FAF5EC] border border-[#C69B51]/45 rounded-xl p-8 space-y-6">
          <div className="text-center space-y-3">
            <img
              src={GENUINE_CREST_IMAGE}
              alt="Academy Crest"
              className="w-16 h-16 mx-auto rounded-full object-cover border border-[#C69B51]/70"
            />
            <p className="text-xs uppercase tracking-[0.2em] text-[#A8492D] font-semibold">
              {loginRoleTab === 'editor' ? '/editor-portal/' : '/academy-dashboard/'}
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#172B26]">
              {isAdminSetup
                ? 'Initial Administrator Setup'
                : isEditorSetup
                  ? 'Set Editor Username & Password'
                  : loginRoleTab === 'editor'
                    ? 'Editor Portal Sign In'
                    : 'Administrator Sign In'}
            </h1>
            <p className="text-xs text-[#242824]/75 leading-relaxed">
              {isAdminSetup
                ? 'Claim the primary Administrator account for KrantiJyoti Savitri Women’s Kabaddi Academy. Afterwards, you can create or update separate Editor credentials.'
                : isEditorSetup
                  ? 'Set the Editor username and password for Blog and Gallery updates (live immediately, no approval required).'
                  : loginRoleTab === 'editor'
                    ? 'Dedicated Editor portal strictly for Blog and Gallery updates. All updates publish live immediately with no approval required.'
                    : 'Administrator sign-in for full website, timings, enquiries, donations, SEO, and Editor user management.'}
            </p>
          </div>

          {/* Separate Role Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select portal access role"
            className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#F4EBDD] border border-[#172B26]/12"
          >
            <button
              type="button"
              role="tab"
              aria-selected={loginRoleTab === 'admin'}
              onClick={() => {
                setLoginRoleTab('admin');
                setAuthError(null);
              }}
              className={`py-2 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                loginRoleTab === 'admin'
                  ? 'bg-[#172B26] text-[#F4EBDD]'
                  : 'text-[#172B26]/75 hover:text-[#172B26]'
              }`}
            >
              Administrator
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={loginRoleTab === 'editor'}
              onClick={() => {
                setLoginRoleTab('editor');
                setAuthError(null);
              }}
              className={`py-2 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                loginRoleTab === 'editor'
                  ? 'bg-[#C69B51] text-[#172B26]'
                  : 'text-[#172B26]/75 hover:text-[#172B26]'
              }`}
            >
              Editor (Blog & Gallery)
            </button>
          </div>

          {missingEditorWithAdminPresent && (
            <div className="p-3 rounded-md bg-[#C69B51]/15 border border-[#C69B51]/45 text-xs text-[#172B26] leading-relaxed">
              No Editor account has been set up yet. Sign in under <strong>Administrator</strong> and open{' '}
              <strong>Users & Roles</strong> to set a new Editor username and password.
            </div>
          )}

          {authError && (
            <div
              role="alert"
              className="p-3 rounded-md bg-[#A8492D]/10 border border-[#A8492D]/35 text-xs font-medium text-[#A8492D]"
            >
              {authError}
            </div>
          )}

          {isSetup ? (
            <form onSubmit={handleBootstrap} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B26] mb-1">
                  {isEditorSetup ? 'New Editor Username' : 'Administrator Username'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isEditorSetup ? 'e.g. priya.editor' : 'e.g. academy.admin'}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B26] mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  placeholder={isEditorSetup ? 'e.g. Academy Editor' : 'e.g. Mrs. Vrushali Zhagade'}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B26] mb-1">
                  {isEditorSetup
                    ? 'New Editor Password (min 8 characters)'
                    : 'Administrator Password (min 8 characters)'}
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-white text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-3 rounded-md text-sm font-semibold cursor-pointer transition-colors ${
                  isEditorSetup
                    ? 'bg-[#C69B51] text-[#172B26] hover:bg-[#d6ad63]'
                    : 'bg-[#172B26] text-[#F4EBDD] hover:bg-[#243d36]'
                }`}
              >
                {submitting
                  ? 'Saving Account...'
                  : isEditorSetup
                    ? 'Set Editor Credentials & Enter'
                    : 'Create Administrator & Enter'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B26] mb-1">
                  {loginRoleTab === 'editor' ? 'Editor Username' : 'Administrator Username'}
                </label>
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172B26] mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 bg-white text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-3 rounded-md text-sm font-semibold cursor-pointer flex items-center justify-center gap-2 transition-colors ${
                  loginRoleTab === 'editor'
                    ? 'bg-[#C69B51] text-[#172B26] hover:bg-[#d6ad63]'
                    : 'bg-[#172B26] text-[#F4EBDD] hover:bg-[#243d36]'
                }`}
              >
                <Lock className="w-4 h-4" />
                <span>
                  {submitting
                    ? 'Signing In...'
                    : loginRoleTab === 'editor'
                      ? 'Enter Editor Workspace'
                      : 'Enter Administrator Dashboard'}
                </span>
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  const isAdmin = authUser.role === 'admin';

  // Completely Separate Dedicated Workspace for Academy Editors (Gallery & Blog updates only, zero approval needed)
  if (!isAdmin) {
    const editorTab =
      activeTab === 'gallery'
        ? 'gallery'
        : activeTab === 'editor-credentials'
          ? 'editor-credentials'
          : 'blogs';

    return (
      <div className="bg-[#F4EBDD] min-h-[82vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <div className="bg-[#172B26] text-[#F4EBDD] rounded-xl p-6 sm:p-7 border border-[#C69B51]/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-[#C69B51] font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Dedicated Editor Workspace</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#F4EBDD]/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C69B51]" />
                  Direct Live Publish (No Approval Required)
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4EBDD]">
                Welcome, {authUser.displayName}
              </h1>
              <p className="text-xs sm:text-sm text-[#F4EBDD]/75">
                Signed in as <code className="text-[#C69B51]">@{authUser.username}</code> · Access restricted strictly to Blog updates and Gallery updates. Changes go live immediately across English and Marathi pages.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('blogs')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                  editorTab === 'blogs'
                    ? 'bg-[#C69B51] text-[#172B26]'
                    : 'border border-[#C69B51]/40 text-[#F4EBDD] hover:bg-[#C69B51]/15'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Blog Updates</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('gallery')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                  editorTab === 'gallery'
                    ? 'bg-[#C69B51] text-[#172B26]'
                    : 'border border-[#C69B51]/40 text-[#F4EBDD] hover:bg-[#C69B51]/15'
                }`}
              >
                <Image className="w-4 h-4" />
                <span>Gallery Updates</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('editor-credentials')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                  editorTab === 'editor-credentials'
                    ? 'bg-[#C69B51] text-[#172B26]'
                    : 'border border-[#C69B51]/40 text-[#F4EBDD] hover:bg-[#C69B51]/15'
                }`}
              >
                <KeyRound className="w-4 h-4" />
                <span>Username & Password</span>
              </button>
              <button
                type="button"
                onClick={() => setSession(null, null)}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-md border border-[#F4EBDD]/25 text-xs font-medium text-[#F4EBDD]/90 hover:border-[#C69B51] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-[#C69B51]" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          <div>
            {editorTab === 'blogs' && <BlogManagerPanel />}
            {editorTab === 'gallery' && <GalleryManagerPanel />}
            {editorTab === 'editor-credentials' && (
              <form
                onSubmit={handleEditorCredentialUpdate}
                className="max-w-xl p-6 sm:p-8 rounded-xl bg-white border border-[#172B26]/12 space-y-5"
              >
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#172B26]">
                    Update Editor Username & Password
                  </h2>
                  <p className="text-xs text-[#242824]/75 mt-1">
                    Set a new login username, display name, or password for your Editor account. Leave the new password blank if you only wish to change your username.
                  </p>
                </div>

                {credStatus && (
                  <div
                    role="status"
                    className={`p-3.5 rounded-md text-sm font-medium border ${
                      credStatus.type === 'ok'
                        ? 'bg-[#172B26]/10 border-[#172B26]/30 text-[#172B26]'
                        : 'bg-[#A8492D]/10 border-[#A8492D]/40 text-[#A8492D]'
                    }`}
                  >
                    {credStatus.text}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B26] mb-1">
                      Current Password (required to verify changes)
                    </label>
                    <input
                      type="password"
                      required
                      autoComplete="current-password"
                      value={credCurrentPassword}
                      onChange={(e) => setCredCurrentPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172B26] mb-1">
                      New Editor Username
                    </label>
                    <input
                      type="text"
                      required
                      value={credUsername}
                      onChange={(e) => setCredUsername(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172B26] mb-1">
                      Display Name
                    </label>
                    <input
                      type="text"
                      required
                      value={credDisplayName}
                      onChange={(e) => setCredDisplayName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172B26] mb-1">
                      New Password (min 8 chars, optional)
                    </label>
                    <input
                      type="password"
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Leave blank to keep current password"
                      value={credNewPassword}
                      onChange={(e) => setCredNewPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#172B26]/20 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={credSaving}
                  className="px-6 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold hover:bg-[#d6ad63] cursor-pointer"
                >
                  {credSaving ? 'Updating...' : 'Save New Username & Password'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Full Administrator Dashboard (server enforces 403 on every /api/admin/* route for Editors)
  const navItems: Array<{
    id: DashboardTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'blogs', label: 'Blog Management', icon: BookOpen },
    { id: 'gallery', label: 'Gallery Management', icon: Image },
    { id: 'pages', label: 'Homepage & Pages', icon: LayoutDashboard },
    { id: 'director', label: "Director's Profile", icon: UserCheck },
    { id: 'timings', label: 'Daily Timings', icon: CalendarClock },
    { id: 'faqs', label: 'FAQ Manager', icon: HelpCircle },
    { id: 'contact-donate', label: 'Contact, Donations & Menus', icon: Phone },
    { id: 'enquiries', label: 'Selection Enquiries', icon: Inbox },
    { id: 'media', label: 'Media Library', icon: FileText },
    { id: 'seo', label: 'SEO Settings', icon: Globe },
    { id: 'users', label: 'Users & Roles', icon: Users },
    { id: 'wordpress', label: 'WordPress Package', icon: Package },
  ];

  return (
    <div className="bg-[#F4EBDD] min-h-[82vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-[#172B26] text-[#F4EBDD] rounded-xl p-5 space-y-5 border border-[#C69B51]/30">
            <div className="pb-4 border-b border-[#C69B51]/25 space-y-1">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C69B51] font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Administrator</span>
              </div>
              <p className="font-display text-xl font-semibold text-[#F4EBDD]">
                {authUser.displayName}
              </p>
              <p className="text-xs text-[#F4EBDD]/70">
                Full site, pages, timings, enquiries & role control
              </p>
            </div>

            <nav aria-label="Dashboard navigation" className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C69B51] text-[#172B26] font-semibold'
                        : 'text-[#F4EBDD]/85 hover:bg-[#F4EBDD]/10'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[#C69B51]/25">
              <button
                type="button"
                onClick={() => setSession(null, null)}
                className="w-full flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#C69B51]/40 text-xs font-medium text-[#F4EBDD] hover:bg-[#C69B51]/15 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-[#C69B51]" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>

          {/* Main Dashboard Viewport */}
          <div className="lg:col-span-9">
            {activeTab === 'blogs' && <BlogManagerPanel />}
            {activeTab === 'gallery' && <GalleryManagerPanel />}
            {(activeTab === 'pages' ||
              activeTab === 'director' ||
              activeTab === 'timings' ||
              activeTab === 'faqs' ||
              activeTab === 'contact-donate' ||
              activeTab === 'enquiries' ||
              activeTab === 'media' ||
              activeTab === 'seo' ||
              activeTab === 'users') && <AdminSettingsPanels section={activeTab} />}
            {activeTab === 'wordpress' && (
              <div className="p-8 rounded-xl bg-white border border-[#172B26]/12 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#172B26]">
                  WordPress Theme & Plugin Deliverables
                </h2>
                <p className="text-sm text-[#242824]/80 leading-relaxed">
                  Download the separated installable WordPress Theme ZIP and Academy Manager Plugin ZIP, along with Elementor, Polylang, and rollback setup documentation.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/api/wordpress/download/theme"
                    className="px-4 py-2.5 rounded-md bg-[#172B26] text-[#F4EBDD] text-xs font-semibold"
                  >
                    Download Theme ZIP
                  </a>
                  <a
                    href="/api/wordpress/download/plugin"
                    className="px-4 py-2.5 rounded-md bg-[#C69B51] text-[#172B26] text-xs font-semibold"
                  >
                    Download Plugin ZIP
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate('/wordpress-guide')}
                    className="px-4 py-2.5 rounded-md border border-[#172B26]/20 text-xs font-semibold cursor-pointer"
                  >
                    Open Full Architecture & Rollback Guide
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
