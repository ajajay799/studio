import express from 'express'; import cors from 'cors'; import helmet from 'helmet'; import rateLimit from 'express-rate-limit'; import mongoose from 'mongoose'; import { createServer } from 'http'; import { Server } from 'socket.io';
import { env } from './config/env.js'; import authRoutes from './routes/auth.js'; import userRoutes from './routes/user.js'; import adminRoutes from './routes/admin.js';
const app = express(); app.use(cors({origin:env.CLIENT_ORIGIN})); app.use(helmet()); app.use(express.json()); app.use(rateLimit({windowMs:60_000,max:200}));
app.use('/api/auth',authRoutes); app.use('/api/user',userRoutes); app.use('/api/admin',adminRoutes); app.get('/health',(_q,r)=>r.json({ok:true}));
const httpServer=createServer(app); const io = new Server(httpServer,{cors:{origin:env.CLIENT_ORIGIN}});
const players = new Map<string,{x:number,y:number,score:number,name:string}>();
io.on('connection',(s)=>{ players.set(s.id,{x:2000,y:2000,score:0,name:'worm'}); io.emit('state',Object.fromEntries(players)); s.on('input',(d)=>{ const p=players.get(s.id); if(!p) return; p.x=Math.max(0,Math.min(4000,p.x+(d.dx||0))); p.y=Math.max(0,Math.min(4000,p.y+(d.dy||0))); io.emit('state',Object.fromEntries(players)); }); s.on('disconnect',()=>{ players.delete(s.id); io.emit('state',Object.fromEntries(players));});});
mongoose.connect(env.MONGO_URI).then(()=>httpServer.listen(env.PORT,()=>console.log(`Server on ${env.PORT}`)));
