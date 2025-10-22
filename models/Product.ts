import mongoose, { Schema, Document } from 'mongoose';
export interface IProduct extends Document { name:string; sku:string; minQty:number; qty:number; price?:number; }
const ProductSchema = new Schema<IProduct>({ name:{type:String,required:true}, sku:{type:String,required:true,unique:true}, minQty:{type:Number,required:true,default:0}, qty:{type:Number,required:true,default:0}, price:{type:Number,default:0} }, { timestamps:true });
export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
