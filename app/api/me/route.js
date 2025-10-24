import { getUserFromRequest } from '@/app/lib/auth';
import { dbConnect } from '@/app/lib/mongoose';
import User from '@/app/models/User';

export async function GET(req) {
  try {
    const u = getUserFromRequest(req);
    if (!u) return new Response(JSON.stringify({}), { status: 200 });

    await dbConnect();
    // ✅ Now returning both name & email
    const user = await User.findById(u.uid).select({ name: 1, email: 1 }).lean();

    if (!user)
      return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });

    return new Response(JSON.stringify({ name: user.name, email: user.email }), {
      status: 200,
    });
  } catch (err) {
    console.error('💥 Error fetching user profile:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}

export async function PUT(req) {
  try {
    await dbConnect();
    const user = getUserFromRequest(req);
    if (!user)
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

    const body = await req.json();

    const updatedUser = await User.findOneAndUpdate(
      { _id: user.uid },
      { name: body.name, email: body.email },
      { new: true }
    ).select('name email');

    if (!updatedUser)
      return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });

    return new Response(JSON.stringify(updatedUser), { status: 200 });
  } catch (err) {
    console.error('💥 Error updating profile:', err);
    return new Response(JSON.stringify({ error: err.message || 'Internal server error' }), {
      status: 500,
    });
  }
}
