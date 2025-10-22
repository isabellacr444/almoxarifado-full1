import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/mongoose';
import User from '../../../../models/User';
import bcrypt from 'bcryptjs';
import { signToken } from '../../../../utils/auth';
export async function POST(req: Request) {
  await dbConnect();
  const { email, password } = await req.json();
  if (!email || !password) return NextResponse.json({ error: 'email e password obrigatórios' }, { status:400 });
  const user = await User.findOne({ email });
  if (!user) return NextResponse.json({ error: 'Usuário não encontrado' }, { status:401 });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return NextResponse.json({ error: 'Senha inválida' }, { status:401 });
  const token = signToken({ id: user._id, role: user.role, name: user.name, email: user.email });
  return NextResponse.json({ token, user:{ name:user.name, email:user.email, role:user.role } });
}
