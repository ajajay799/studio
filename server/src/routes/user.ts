import { Router } from 'express'; import { auth } from '../middleware/auth.js'; import { User } from '../models/User.js';
const router = Router();
router.get('/me', auth, async (req:any,res)=>res.json(await User.findById(req.user.sub)));
router.patch('/profile', auth, async (req:any,res)=>res.json(await User.findByIdAndUpdate(req.user.sub, req.body,{new:true})));
export default router;
