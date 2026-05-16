import jwt from 'jsonwebtoken'; import { env } from '../config/env.js';
export const auth = (req:any,res:any,next:any)=>{ const t = req.headers.authorization?.replace('Bearer ',''); if(!t) return res.status(401).json({error:'No token'}); try{ req.user=jwt.verify(t,env.JWT_SECRET); next(); } catch { res.status(401).json({error:'Invalid token'});} };
export const admin = (req:any,res:any,next:any)=> req.user?.role==='admin'?next():res.status(403).json({error:'Forbidden'});
