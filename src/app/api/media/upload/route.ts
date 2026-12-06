import { randomUUID } from 'node:crypto';
import { createClient as createAdmin } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';

const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(req: Request) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return Response.json({ error: 'Supabase server storage is not configured.' }, { status: 503 });
  }

  const session = await createClient();
  const { data: { user } } = await session.auth.getUser();
  if (!user || (process.env.OWNER_USER_ID && user.id !== process.env.OWNER_USER_ID)) {
    return Response.json({ error: 'Owner sign-in required.' }, { status: 401 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get('file');
  const contentId = form?.get('contentId');
  if (!(file instanceof File) || typeof contentId !== 'string' || !/^[0-9a-f-]{36}$/i.test(contentId)) {
    return Response.json({ error: 'Choose a JPEG image and a saved content item.' }, { status: 400 });
  }
  if (file.type !== 'image/jpeg' || file.size < 4 || file.size > MAX_BYTES) {
    return Response.json({ error: 'Upload a JPEG image up to 4 MB.' }, { status: 400 });
  }
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
    return Response.json({ error: 'The selected file is not a valid JPEG.' }, { status: 400 });
  }

  const admin = createAdmin(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
  const { data: item, error: itemError } = await admin.from('content_items').select('id').eq('id', contentId).eq('owner_id', user.id).maybeSingle();
  if (itemError || !item) return Response.json({ error: 'Content item not found for this owner.' }, { status: 404 });

  const bucket = process.env.SUPABASE_MEDIA_BUCKET || 'media';
  const { data: buckets, error: bucketListError } = await admin.storage.listBuckets();
  if (bucketListError) return Response.json({ error: 'Could not check Supabase Storage configuration.' }, { status: 502 });
  if (!buckets.some((entry) => entry.name === bucket)) {
    const { error } = await admin.storage.createBucket(bucket, { public: false, fileSizeLimit: MAX_BYTES, allowedMimeTypes: ['image/jpeg'] });
    if (error && !/already exists/i.test(error.message)) return Response.json({ error: 'Could not create the private media bucket. Check Supabase service key permissions.' }, { status: 502 });
  }

  const path = `${user.id}/${contentId}/${randomUUID()}.jpg`;
  const { error: uploadError } = await admin.storage.from(bucket).upload(path, bytes, { contentType: 'image/jpeg', upsert: false });
  if (uploadError) return Response.json({ error: 'Could not upload the JPEG to Supabase Storage.' }, { status: 502 });

  const { data: asset, error: assetError } = await admin.from('media_assets').insert({ owner_id: user.id, content_id: contentId, storage_path: path, mime_type: 'image/jpeg' }).select('id').single();
  if (assetError) {
    await admin.storage.from(bucket).remove([path]);
    return Response.json({ error: 'Image uploaded, but its content record could not be saved.' }, { status: 500 });
  }
  return Response.json({ assetId: asset.id }, { status: 201 });
}
