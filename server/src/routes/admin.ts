import { Router } from 'express'; import { admin, auth } from '../middleware/auth.js';
const r=Router();
r.post('/broadcast',auth,admin,async(req,res)=>res.json({ok:true,message:req.body.message}));
r.post('/ban',auth,admin,async(req,res)=>res.json({ok:true,userId:req.body.userId}));
export default r;
