import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { NeonArenaScene } from '../game/NeonArenaScene';
export default function GameCanvas(){ const el = useRef<HTMLDivElement>(null); useEffect(()=>{ if(!el.current) return; const game = new Phaser.Game({ type: Phaser.AUTO, width: window.innerWidth, height: window.innerHeight-120, parent: el.current, scene: [NeonArenaScene], physics: { default: 'arcade' }, backgroundColor: '#04070f' }); return ()=>game.destroy(true); },[]); return <div className='w-full h-full rounded-xl overflow-hidden' ref={el}/>; }
