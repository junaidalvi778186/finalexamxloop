import bcrypt from 'bcryptjs';
import { dbConnect } from '@/app/lib/mongoose';
import User from '../../../models/User';

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    if (!name?.trim() || !email?.trim() || !password?.trim()) {
      return new Response(JSON.stringify({ error: 'All fields are required.' }), { status: 400 });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return new Response(JSON.stringify({ error: 'Invalid email format.' }), { status: 400 });
    }
    if (password.length < 6) {
      return new Response(JSON.stringify({ error: 'Password must be at least 6 characters.' }), { status: 400 });
    }

    await dbConnect();

    const exists = await User.findOne({ email: email.toLowerCase() }).lean();
    if (exists) {
      return new Response(JSON.stringify({ error: 'Email already registered.' }), { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await User.create({ name, email: email.toLowerCase(), passwordHash });

    return new Response(JSON.stringify({ message: 'Signup successful. Please log in.' }), { status: 201 });
  } catch (e) {
    if (e?.code === 11000) {
      return new Response(JSON.stringify({ error: 'Email already registered.' }), { status: 409 });
    }
    return new Response(JSON.stringify({ error: 'Something went wrong.' }), { status: 500 });
  }
}
