import mongoose from 'mongoose';
const MONGO_URI = process.env.MONGODB_URI || '';
if (!MONGO_URI) throw new Error('MONGODB_URI não definido em .env');
let cached = (global as any).__mongo;
if (!cached) cached = (global as any).__mongo = { conn: null, promise: null };
export default async function dbConnect() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) cached.promise = mongoose.connect(MONGO_URI).then(m => m);
  cached.conn = await cached.promise;
  return cached.conn;
}
