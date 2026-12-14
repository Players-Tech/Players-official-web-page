import React, { useCallback, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient.js';
import { ArrowLeft, CheckCircle2, Clock3, Inbox, LogOut, Search, FolderKanban } from 'lucide-react';
import { apiUrl } from '../lib/api.js';

const statusOptions = ['new', 'pending', 'in_progress', 'completed', 'archived'];

function formatStatus(status) {
  return status.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function AdminLoginPage({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    if (!supabase) {
      setError('Supabase frontend configuration is missing.');
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }

    onNavigate('admin');
    setLoading(false);
  };

  if (!supabase) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 bg-[#050507]">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111115] p-6 text-center">
          <h1 className="text-xl font-semibold text-white">Admin login unavailable</h1>
          <p className="mt-2 text-sm text-zinc-400">Supabase frontend configuration is missing.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-[#050507]">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="fixed left-4 top-4 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" /> Back to website
      </button>
      <form onSubmit={handleLogin} className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111115] p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-indigo-400">PLAYERS Administration</p>
          <h1 className="mt-2 text-2xl font-semibold text-white">Secure sign in</h1>
        </div>
        <label className="block text-sm text-zinc-300">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#09090D] px-3.5 py-3 text-white outline-none focus:border-indigo-500"
          />
        </label>
        <label className="block text-sm text-zinc-300">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#09090D] px-3.5 py-3 text-white outline-none focus:border-indigo-500"
          />
        </label>
        {error && <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}

export function AdminDashboardPage() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [enquiries, setEnquiries] = useState([]);
  const [counts, setCounts] = useState({ total: 0, new: 0, pending: 0, in_progress: 0, completed: 0 });
  const [selected, setSelected] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return undefined;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const loadEnquiries = useCallback(async () => {
    if (!session?.access_token) return;
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ page: '1', pageSize: '50', status: statusFilter, search });
      const response = await fetch(apiUrl(`/api/admin/enquiries?${params}`), {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result?.error?.message || 'Could not load enquiries');
      setEnquiries(result.data);
      setCounts(result.counts);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load enquiries');
    } finally {
      setLoading(false);
    }
  }, [session, statusFilter, search]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  const loadProjects = useCallback(async () => {
    if (!session?.access_token) return;
    setProjectsLoading(true);
    try {
      const response = await fetch(apiUrl('/api/admin/projects'), {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result?.error?.message || 'Could not load projects');
      setProjects(result.data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load projects');
    } finally {
      setProjectsLoading(false);
    }
  }, [session]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const updateStatus = async (id, status) => {
    if (!session?.access_token) return;
    const response = await fetch(apiUrl(`/api/admin/enquiries/${id}/status`), {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ status }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result?.error?.message || 'Could not update status');
    setSelected(result.data);
    await loadEnquiries();
  };

  if (authLoading) {
    return <main className="min-h-screen flex items-center justify-center bg-[#050507] text-zinc-400">Loading...</main>;
  }
  if (!session) return <Navigate to="/admin/login" replace />;

  const cards = [
    { label: 'Total', value: counts.total, icon: Inbox },
    { label: 'New', value: counts.new, icon: Clock3 },
    { label: 'Pending', value: counts.pending, icon: Clock3 },
    { label: 'Completed', value: counts.completed, icon: CheckCircle2 },
  ];

  return (
    <main className="min-h-screen bg-[#050507] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-indigo-400">PLAYERS Administration</p>
            <h1 className="mt-1 text-2xl font-semibold text-white">Enquiry Dashboard</h1>
          </div>
          <button
            type="button"
            onClick={() => supabase?.auth.signOut()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-sm text-zinc-300 hover:text-white"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </header>

        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {cards.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl border border-white/10 bg-[#111115] p-4">
              <Icon className="h-5 w-5 text-indigo-400" />
              <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
              <p className="text-xs text-zinc-500">{label} enquiries</p>
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-white/10 bg-[#111115] p-5">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <FolderKanban className="h-5 w-5 text-indigo-400" />
              <h2 className="font-semibold text-white">Portfolio Projects</h2>
            </div>
            <p className="text-xs text-zinc-500">{projects.length} configured</p>
          </div>
          {projectsLoading ? (
            <p className="py-5 text-sm text-zinc-400">Loading projects...</p>
          ) : projects.length === 0 ? (
            <p className="py-5 text-sm text-zinc-400">No managed projects found. Run the projects migration and seed real or demonstration records.</p>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {projects.map((project) => (
                <div key={project.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-medium text-white">{project.title}</p>
                    <p className="mt-1 text-xs text-zinc-400">{project.category} · {project.status}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    {project.isFeatured && <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-1 text-indigo-300">Featured</span>}
                    <span className={`rounded-full border px-2 py-1 ${project.isPublished ? 'border-emerald-500/30 text-emerald-300' : 'border-white/10 text-zinc-400'}`}>
                      {project.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="rounded-xl border border-white/10 bg-[#111115] overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-white/10 p-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search enquiries..."
                  className="w-full rounded-lg border border-white/10 bg-[#09090D] py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-lg border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white"
              >
                <option value="all">All statuses</option>
                {statusOptions.map((status) => <option key={status} value={status}>{formatStatus(status)}</option>)}
              </select>
            </div>

            {error && <p role="alert" className="m-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p>}

            <div className="divide-y divide-white/[0.06]">
              {loading ? (
                <p className="p-6 text-sm text-zinc-400">Loading enquiries...</p>
              ) : enquiries.length === 0 ? (
                <p className="p-6 text-sm text-zinc-400">No enquiries match this view.</p>
              ) : enquiries.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={async () => {
                    const response = await fetch(apiUrl(`/api/admin/enquiries/${item.id}`), { headers: { Authorization: `Bearer ${session.access_token}` } });
                    const result = await response.json();
                    if (response.ok) setSelected(result.data);
                  }}
                  className="w-full px-4 py-4 text-left transition-colors hover:bg-white/[0.03]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="mt-1 text-xs text-zinc-400">{item.email} · {item.project_type}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 px-2 py-1 text-[11px] text-zinc-300">{formatStatus(item.status)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <aside className="rounded-xl border border-white/10 bg-[#111115] p-5">
            {selected ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-indigo-400">Enquiry details</p>
                  <h2 className="mt-2 text-lg font-semibold text-white">{selected.name}</h2>
                </div>
                <dl className="space-y-3 text-sm">
                  <div><dt className="text-xs text-zinc-500">Email</dt><dd className="text-zinc-200">{selected.email}</dd></div>
                  <div><dt className="text-xs text-zinc-500">Company</dt><dd className="text-zinc-200">{selected.company || 'Not specified'}</dd></div>
                  <div><dt className="text-xs text-zinc-500">Project</dt><dd className="text-zinc-200">{selected.project_type}</dd></div>
                  <div><dt className="text-xs text-zinc-500">Description</dt><dd className="whitespace-pre-wrap text-zinc-300">{selected.description}</dd></div>
                </dl>
                <label className="block text-xs text-zinc-500">
                  Status
                  <select
                    value={selected.status}
                    onChange={(event) => updateStatus(selected.id, event.target.value).catch((updateError) => setError(updateError.message))}
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#09090D] px-3 py-2.5 text-sm text-white"
                  >
                    {statusOptions.map((status) => <option key={status} value={status}>{formatStatus(status)}</option>)}
                  </select>
                </label>
              </div>
            ) : (
              <p className="text-sm text-zinc-500">Select an enquiry to view details.</p>
            )}
          </aside>
        </section>
      </div>
    </main>
  );
}
