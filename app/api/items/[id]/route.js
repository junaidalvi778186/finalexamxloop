import { getUserFromRequest } from '@/app/lib/auth';
import { dbConnect } from '@/app/lib/mongoose';
import Item from '@/app/models/Item';
import mongoose from 'mongoose';

export async function GET(req, { params }) {
  try {
    const p = await params;
    console.log("📦 params:", p.id);
    if (!p || !p.id) {
      return new Response(JSON.stringify({ error: 'Missing item id' }), { status: 400 });
    }

    const user = getUserFromRequest(req);
    if (!user)
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

    const itemId = p.id;
    if (!mongoose.Types.ObjectId.isValid(itemId)) {
      return new Response(JSON.stringify({ error: 'Invalid item id' }), { status: 400 });
    }

    await dbConnect();

    const filter = { _id: new mongoose.Types.ObjectId(itemId) };
    if (mongoose.Types.ObjectId.isValid(user.uid)) {
      filter.userId = new mongoose.Types.ObjectId(user.uid);
    } else {
      filter.userId = user.uid;
    }

    console.log('🔍 Filter:', filter);

    const doc = await Item.findOne(filter)
      .select({ title: 1, description: 1, createdAt: 1, comments: 1 })
      .lean();

    if (!doc) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 });

    return new Response(
      JSON.stringify({
        item: {
          id: doc._id.toString(),
          title: doc.title,
          description: doc.description,
          createdAt: doc.createdAt,
          comments: doc.comments || []
        },
      }),
      { status: 200 }
    );
  } catch (err) {
    console.error('💥 Error in GET /api/items/[id]:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;
    await dbConnect();

    const deleted = await Item.findByIdAndDelete(id);
    if (!deleted)
      return new Response(JSON.stringify({ error: 'Item not found' }), { status: 404 });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error('Error deleting item:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}

