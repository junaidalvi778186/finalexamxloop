import { dbConnect } from '@/app/lib/mongoose';
import Item from '@/app/models/Item';
import mongoose from 'mongoose';

export async function POST(req, { params }) {
  try {
    await dbConnect();
    const body = await req.json();
    const { author, text } = body;

    const p = await params;
    if (!author || !text)
      return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });

    const comment = {
      author,
      text,
      createdAt: new Date(),
    };

    const updated = await Item.findByIdAndUpdate(
      p.id,
      { $push: { comments: comment } },
      { new: true }
    );

    if (!updated)
      return new Response(JSON.stringify({ error: 'Item not found' }), { status: 404 });

    return new Response(JSON.stringify(comment), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}
