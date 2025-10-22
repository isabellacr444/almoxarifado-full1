import mongoose, { Schema, Document } from 'mongoose';
export interface IMovement extends Document { product:mongoose.Types.ObjectId; type:'in'|'out'; quantity:number; date:Date; operatorName:string; }
const MovementSchema = new Schema<IMovement>({ product:{type:Schema.Types.ObjectId,ref:'Product',required:true}, type:{type:String,enum:['in','out'],required:true}, quantity:{type:Number,required:true}, date:{type:Date,default:Date.now}, operatorName:{type:String,required:true} }, { timestamps:true });
export default mongoose.models.Movement || mongoose.model<IMovement>('Movement', MovementSchema);
