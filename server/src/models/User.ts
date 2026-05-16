import { Schema, model } from 'mongoose';
const UserSchema = new Schema({ username:String, email:String, authType:{type:String,enum:['google','guest']}, coins:{type:Number,default:0}, xp:{type:Number,default:0}, level:{type:Number,default:1}, selectedSkin:{type:String,default:'neon-base'}, unlockedSkins:{type:[String],default:['neon-base']}, stats:{ kills:{type:Number,default:0}, deaths:{type:Number,default:0}, bestScore:{type:Number,default:0}, totalPlaytime:{type:Number,default:0} } }, {timestamps:true});
export const User = model('User', UserSchema);
