import { getUserFromRequest } from '@/app/lib/auth';
import { dbConnect } from '@/app/lib/mongoose';
import Item from '@/app/models/Item';

export async function GET(req) {
  const user = getUserFromRequest(req);
  if (!user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

  await dbConnect();
  const docs = await Item.find({ userId: user.uid })
    .sort({ createdAt: -1 })
    .select({ title: 1, description: 1, createdAt: 1 })
    .lean();

  const items = docs.map(i => ({
    id: i._id.toString(),
    title: i.title,
    description: i.description,
    createdAt: i.createdAt,
  }));

  return new Response(JSON.stringify({ items }), { status: 200 });
}

export async function POST(req) {
  try {
    const user = getUserFromRequest(req);
    if (!user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

    const body = await req.json().catch(() => ({}));
    const { title, description } = body;
    if (!title?.trim() || !description?.trim()) {
      return new Response(JSON.stringify({ error: 'Missing title or description' }), { status: 400 });
    }

    await dbConnect();
    const doc = await Item.create({ title, description, userId: user.uid });
    return new Response(JSON.stringify({ id: doc._id.toString(), message: 'Item created.' }), { status: 201 });
  } catch (err) {
    console.error('💥 POST /api/items error:', err);
    return new Response(JSON.stringify({ error: 'Server error', details: err.message }), { status: 500 });
  }
}
