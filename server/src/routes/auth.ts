import { Router } from 'express'; import jwt from 'jsonwebtoken'; import { z } from 'zod'; import { env } from '../config/env.js'; import { User } from '../models/User.js';
const router = Router();
router.post('/guest', async (req,res)=>{ const b=z.object({username:z.string().min(3).max(20)}).parse(req.body); const user=await User.create({username:b.username,authType:'guest'}); const token=jwt.sign({sub:user.id,role:'user'},env.JWT_SECRET,{expiresIn:'30d'}); res.json({token,user}); });
router.post('/google', async (req,res)=>{ const b=z.object({email:z.string().email(),username:z.string().min(3).max(20)}).parse(req.body); const user=await User.findOneAndUpdate({email:b.email},{username:b.username,email:b.email,authType:'google'},{upsert:true,new:true}); const token=jwt.sign({sub:user.id,role:'user'},env.JWT_SECRET,{expiresIn:'30d'}); res.json({token,user}); });
export default router;
