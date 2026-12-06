'use client';

import { FormEvent, useEffect, useState } from 'react';

type Item = { id: string; headline: string | null; caption: string | null; status: string; scheduled_at: string | null; created_at: string };
const field = { display: 'block', width: '100%', padding: 11, margin: '7px 0 15px', background: '#101014', color: 'white', border: '1px solid #333', borderRadius: 8 } as const;
function localDateTime(value: Date) {
  return new Date(value.getTime() - value.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

export default function Content() {
  const [items, setItems] = useState<Item[]>([]);
  const [message, setMessage] = useState('Loading your content…');
  const [headline, setHeadline] = useState('');
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [scheduledAt, setScheduledAt] = useState(() => localDateTime(new Date(Date.now() + 24 * 60 * 60 * 1000)));
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const response = await fetch('/api/content', { cache: 'no-store' });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || 'Could not load content.');
      setItems(body.items || []);
      setMessage('');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not load content.');
    }
  }

  useEffect(() => { void load(); }, []);

  async function createAndSchedule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) { setMessage('Choose a JPEG poster. You can export one from Creative Studio.'); return; }
    if (new Date(scheduledAt).getTime() <= Date.now()) { setMessage('Choose a future date and time.'); return; }
    setBusy(true);
    setMessage('Saving draft and uploading the poster…');
    try {
      const createResponse = await fetch('/api/content', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'post', status: 'needs_approval', headline, caption }),
      });
      const created = await createResponse.json();
      if (!createResponse.ok) throw new Error(created.error || 'Could not save the draft.');

      const media = new FormData();
      media.set('file', file);
      media.set('contentId', created.item.id);
      const uploadResponse = await fetch('/api/media/upload', { method: 'POST', body: media });
      const uploaded = await uploadResponse.json();
      if (!uploadResponse.ok) throw new Error(uploaded.error || 'Could not upload the poster. The draft was saved.');

      const scheduleResponse = await fetch('/api/schedule', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contentId: created.item.id, scheduledAt: new Date(scheduledAt).toISOString(), timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata' }),
      });
      const scheduled = await scheduleResponse.json();
      if (!scheduleResponse.ok) throw new Error(scheduled.error || 'Poster uploaded, but scheduling failed.');

      setHeadline(''); setCaption(''); setFile(null);
      const input = document.getElementById('post-image') as HTMLInputElement | null;
      if (input) input.value = '';
      setMessage('Draft scheduled for review. Approve it below to add it to the publishing queue.');
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not create the scheduled draft.');
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function approve(id: string) {
    setMessage('Adding the approved post to the publishing queue…');
    const response = await fetch(`/api/content/${id}/approve`, { method: 'POST' });
    const body = await response.json();
    setMessage(response.ok ? 'Approved. It will publish at its scheduled time, subject to your automation settings.' : body.error || 'Approval failed.');
    await load();
  }

  return (
    <main>
      <header className="top"><a href="/" className="nav">← Dashboard</a><a className="btn secondary" href="/studio">Open Creative Studio</a></header>
      <div className="content">
        <div className="eyebrow">Content workspace</div>
        <h1 className="title">Create and schedule</h1>
        <p className="muted">Add a caption and JPEG poster, choose a time, then approve the post before it enters the publishing queue.</p>
        {message && <p role="status" className="muted" style={{ lineHeight: 1.6 }}>{message}</p>}

        <form className="card section" onSubmit={createAndSchedule}>
          <label className="muted">Post headline<input required maxLength={180} value={headline} onChange={(event) => setHeadline(event.target.value)} style={field} /></label>
          <label className="muted">Instagram caption<textarea required maxLength={2200} value={caption} onChange={(event) => setCaption(event.target.value)} rows={5} style={{ ...field, resize: 'vertical' }} /></label>
          <label className="muted">JPEG poster (up to 4 MB)<input id="post-image" required type="file" accept="image/jpeg,.jpg,.jpeg" onChange={(event) => setFile(event.target.files?.[0] || null)} style={field} /></label>
          <label className="muted">Publish date and time<input required type="datetime-local" min={localDateTime(new Date())} value={scheduledAt} onChange={(event) => setScheduledAt(event.target.value)} style={field} /></label>
          <button className="btn" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save and schedule for review'}</button>
        </form>

        <section className="section">
          <h2>Scheduled content</h2>
          {items.length === 0 ? <p className="muted">No saved content yet.</p> : <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
            {items.map((item) => (
              <article className="card" key={item.id}>
                <div className="row"><span className="badge">{item.status.replaceAll('_', ' ')}</span><span className="muted" style={{ fontSize: 11 }}>{item.scheduled_at ? new Date(item.scheduled_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : 'Not scheduled'}</span></div>
                <h3>{item.headline || 'Untitled post'}</h3>
                <p className="muted" style={{ fontSize: 13, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{item.caption}</p>
                {item.status === 'needs_approval' && item.scheduled_at && <button className="btn" onClick={() => void approve(item.id)}>Approve and queue</button>}
              </article>
            ))}
          </div>}
        </section>
      </div>
    </main>
  );
}
