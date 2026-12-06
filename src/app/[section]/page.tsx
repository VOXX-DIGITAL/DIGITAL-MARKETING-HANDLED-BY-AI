import { createClient } from '@/lib/supabase/server';

const content: Record<string, { title: string; desc: string; rows: string[] }> = {
  content: { title: 'Content library', desc: 'Drafts, approvals and published posts.', rows: ['Drafts', 'Awaiting approval', 'Scheduled', 'Published'] },
  studio: { title: 'Creative studio', desc: 'Design branded social graphics from approved brand content.', rows: ['Square post · 1080 × 1080', 'Portrait post · 1080 × 1350', 'Story / Reel cover · 1080 × 1920', 'Carousel canvas'] },
  reels: { title: 'Reels studio', desc: 'Prepare vertical video concepts and production assets.', rows: ['Script drafts', 'Video rendering requires FFmpeg worker', 'Licensed audio only', 'MP4 export pending'] },
  calendar: { title: 'Content calendar', desc: 'Plan posts in Asia/Kolkata timezone.', rows: ['Monday · Website development', 'Tuesday · Educational technology', 'Wednesday · AI automation', 'Thursday · Portfolio showcase', 'Friday · Business promotion', 'Saturday · Reel', 'Sunday · Weekly highlights'] },
  campaigns: { title: 'Campaigns', desc: 'Manage organic marketing campaigns.', rows: ['No connected campaign records', 'Create campaigns after Supabase setup'] },
  automation: { title: 'Automation', desc: 'Approval mode is the safe default. Autopilot is paused.', rows: ['Manual · Generate only on request', 'Approval · Queue drafts for review', 'Autopilot · Requires explicit activation and live integrations', 'Emergency pause: enabled'] },
  analytics: { title: 'Analytics', desc: 'Only connected, permitted metrics will appear here.', rows: ['Instagram insights not connected', 'No live metrics are shown', 'Connect Meta account after OAuth token exchange is implemented'] },
  brand: { title: 'Brand profile', desc: 'VOXX DIGITAL · Beyond Code. Beyond Ordinary.', rows: ['Business identity', 'Colors and typography', 'Target audience', 'Approved claims', 'Preferred hashtags'] },
  services: { title: 'Service catalog', desc: 'Add services and pricing; do not invent offer details.', rows: ['Full-stack and business websites', 'Portfolio and e-commerce', 'Custom web apps and AI integrations', 'Automation, APIs and dashboards'] },
  integrations: { title: 'Integrations', desc: 'External credentials are configured on the server only.', rows: ['Groq · Configure GROQ_API_KEY', 'Supabase · Configure project URL and anon key', 'Instagram · Connected account status'] },
  media: { title: 'Media library', desc: 'Storage uploads require configured Supabase policies.', rows: ['No media assets loaded'] },
  activity: { title: 'Activity log', desc: 'Owner audit activity appears when database integration is enabled.', rows: ['No activity records loaded'] },
  settings: { title: 'Settings', desc: 'Manage account, limits, timezone and safety controls.', rows: ['Timezone · Asia/Kolkata', 'Daily AI limit · 20 (configurable)', 'Daily publish limit · 1', 'Automation pause · enabled'] },
  'content-create': { title: 'Create content', desc: 'Generate drafts with Groq after configuring a server API key.', rows: ['Set a content brief', 'Select service, tone and language', 'Review generated result before use'] },
};

async function IntegrationsPage() {
  let username: string | null = null;
  let loadError = false;
  let signedIn = false;

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    signedIn = Boolean(user);
    if (user) {
      const { data, error } = await supabase
        .from('instagram_accounts')
        .select('username, connected_at')
        .eq('owner_id', user.id)
        .order('connected_at', { ascending: false });
      if (error) loadError = true;
      else username = data?.[0]?.username ?? null;
    }
  } catch {
    loadError = true;
  }

  return (
    <main>
      <header className="top">
        <a href="/" className="nav">← Dashboard</a>
        <span className="badge">Meta Instagram</span>
      </header>
      <div className="content">
        <div className="eyebrow">Connections</div>
        <h1 className="title">Integrations</h1>
        <p className="muted">Manage the social accounts connected to VOXX AI.</p>

        <section className="card section">
          <div className="row" style={{ flexWrap: 'wrap' }}>
            <div>
              <h2 style={{ margin: '0 0 8px' }}>Instagram Business</h2>
              <p className="muted" style={{ margin: 0 }}>Official Instagram API connection through Meta Unified Login.</p>
            </div>
            {username ? <span className="badge">✓ Connected</span> : null}
          </div>

          {username ? (
            <div className="card section" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18 }}>@{username}</div>
                <div className="muted" style={{ fontSize: 12, marginTop: 5 }}>Instagram professional account connected to this workspace.</div>
              </div>
              <a className="btn secondary" href="/api/instagram/connect">Reconnect account</a>
            </div>
          ) : (
            <div className="section">
              <p className="muted">
                {loadError
                  ? 'Could not load the saved account. Check your Supabase connection and sign in again.'
                  : signedIn
                    ? 'No Instagram account is connected to this signed-in owner yet.'
                    : 'Sign in to the VOXX owner account to view or connect Instagram.'}
              </p>
              <a className="btn" href="/api/instagram/connect">Connect Instagram</a>
            </div>
          )}
        </section>

        <section className="card section">
          <h2 style={{ marginTop: 0 }}>Vercel settings</h2>
          <p className="muted">Meta App ID and Secret, Unified Login configuration ID, callback URL, token encryption key, and Supabase server credentials must be configured in Vercel.</p>
          <div className="section">
            <div className="muted" style={{ fontSize: 11, marginBottom: 8 }}>Callback URL</div>
            <code style={{ overflowWrap: 'anywhere' }}>{process.env.INSTAGRAM_REDIRECT_URI || 'Set INSTAGRAM_REDIRECT_URI in Vercel'}</code>
          </div>
        </section>
      </div>
    </main>
  );
}

export default async function Section({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (section === 'integrations') return <IntegrationsPage />;
  if (section === 'carousel') return <main><header className="top"><a href="/" className="nav">← Dashboard</a></header><div className="content"><a className="btn" href="/carousel">Open carousel builder</a></div></main>;

  const page = content[section] || content.content;
  return (
    <main>
      <header className="top"><a href="/" className="nav">← Dashboard</a><span className="badge">Demo mode</span></header>
      <div className="content">
        <div className="eyebrow">VOXX DIGITAL · WORKSPACE</div>
        <h1 className="title">{page.title}</h1>
        <p className="muted">{page.desc}</p>
        <div className="grid section">
          {page.rows.map((row, index) => (
            <article className="card" key={row}>
              <div className="row"><strong>{row}</strong><span className="muted">{String(index + 1).padStart(2, '0')}</span></div>
              <p className="muted" style={{ fontSize: 12, lineHeight: 1.6 }}>Configuration and live records become available when the relevant service is connected.</p>
            </article>
          ))}
        </div>
        <div className="card section"><b>Integration state</b><p className="muted" style={{ fontSize: 12 }}>This page does not display fabricated results. Configure server credentials and finish the integration flow to enable live functionality.</p></div>
      </div>
    </main>
  );
}
