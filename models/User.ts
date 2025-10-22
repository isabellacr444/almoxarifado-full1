import mongoose, { Schema, Document } from 'mongoose';
export interface IUser extends Document { name: string; email: string; password: string; role: 'admin'|'operator'; }
const UserSchema = new Schema<IUser>({ name:{type:String,required:true}, email:{type:String,required:true,unique:true}, password:{type:String,required:true}, role:{type:String,enum:['admin','operator'],default:'operator'} }, { timestamps:true });
export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
