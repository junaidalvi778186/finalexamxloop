import { dbConnect } from '@/app/lib/mongoose';
import Item from '@/app/models/Item';

export async function DELETE(req, { params }) {
  try {
    await dbConnect();
    const { id, commentId } = await params;

    const item = await Item.findById(id);
    if (!item) return new Response(JSON.stringify({ error: 'Item not found' }), { status: 404 });

    // Filter out the comment
    item.comments = item.comments.filter(c => c._id.toString() !== commentId);
    await item.save();

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error('Error deleting comment:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}
