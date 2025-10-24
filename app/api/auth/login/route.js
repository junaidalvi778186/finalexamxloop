import bcrypt from 'bcryptjs';
import { dbConnect } from '../../../lib/mongoose';
import User from '../../../models/User';
import { signToken, setAuthCookie } from '../../../lib/auth';

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    if (!email?.trim() || !password?.trim()) {
      return new Response(JSON.stringify({ error: 'Email and password are required.' }), { status: 400 });
    }

    await dbConnect();

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return new Response(JSON.stringify({ error: 'Invalid email or password.' }), { status: 401 });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return new Response(JSON.stringify({ error: 'Invalid email or password.' }), { status: 401 });

    const token = signToken({ uid: user._id.toString(), name: user.name, email: user.email });
    const headers = setAuthCookie(token);
    return new Response(JSON.stringify({ message: 'Login successful.' }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ error: 'Something went wrong.' }), { status: 500 });
  }
}
