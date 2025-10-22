import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/mongoose';
import User from '../../../../models/User';
import bcrypt from 'bcryptjs';
export async function POST(req: Request) {
  await dbConnect();
  const body = await req.json();
  const { name, email, password, role } = body;
  if (!name || !email || !password) return NextResponse.json({ error: 'Campos obrigatórios' }, { status:400 });
  const exists = await User.findOne({ email });
  if (exists) return NextResponse.json({ error: 'Email já cadastrado' }, { status:400 });
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed, role: role || 'operator' });
  return NextResponse.json({ ok:true });
}
