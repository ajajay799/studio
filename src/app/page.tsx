'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

type GameState = 'loading' | 'menu' | 'playing' | 'paused' | 'gameover';

type Obstacle = { x: number; y: number; w: number; h: number; speed: number; passed?: boolean };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; size: number; hue: number };
type Coin = { x: number; y: number; r: number; vy: number; collected?: boolean };

type SaveData = {
  highScore: number;
  coins: number;
  level: number;
  xp: number;
  ownedSkins: number[];
  selectedSkin: number;
  dailyLastClaim: string;
  achievements: Record<string, boolean>;
  settings: { sound: boolean; music: boolean };
};

const SKINS = [
  { id: 0, name: 'Nova Core', color: '#60a5fa', price: 0, premium: false },
  { id: 1, name: 'Neon Pulse', color: '#22d3ee', price: 500, premium: false },
  { id: 2, name: 'Vortex Magenta', color: '#e879f9', price: 1500, premium: false },
  { id: 3, name: 'Solar Gold', color: '#fbbf24', price: 3000, premium: true },
];

const ACHIEVEMENTS = [
  { id: 'score_100', title: 'Rookie Reactor', desc: 'Reach 100 score', goal: 100 },
  { id: 'score_500', title: 'Neon Veteran', desc: 'Reach 500 score', goal: 500 },
  { id: 'combo_20', title: 'Combo Burst', desc: 'Reach 20x combo', goal: 20 },
];

const defaultSave: SaveData = {
  highScore: 0,
  coins: 0,
  level: 1,
  xp: 0,
  ownedSkins: [0],
  selectedSkin: 0,
  dailyLastClaim: '',
  achievements: {},
  settings: { sound: true, music: true },
};

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtx = useRef<AudioContext | null>(null);
  const [gameState, setGameState] = useState<GameState>('loading');
  const [save, setSave] = useState<SaveData>(defaultSave);
  const [score, setScore] = useState(0);
  const [coinsRun, setCoinsRun] = useState(0);
  const [combo, setCombo] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);

  const triggerBeep = useCallback((freq: number, duration = 0.08) => {
    if (!save.settings.sound) return;
    if (!audioCtx.current) audioCtx.current = new window.AudioContext();
    const ctx = audioCtx.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = freq;
    gain.gain.value = 0.05;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.stop(ctx.currentTime + duration);
  }, [save.settings.sound]);

  useEffect(() => {
    const raw = localStorage.getItem('neon-rush-save-v1');
    if (raw) setSave({ ...defaultSave, ...JSON.parse(raw) });
    const t = setTimeout(() => setGameState('menu'), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    localStorage.setItem('neon-rush-save-v1', JSON.stringify(save));
  }, [save]);

  useEffect(() => {
    if (gameState !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0;

    const player = { x: 0.2, y: 0.5, vy: 0, r: 16 };
    let obstacles: Obstacle[] = [];
    let particles: Particle[] = [];
    let coins: Coin[] = [];
    let lastSpawn = 0;
    let lastCoin = 0;
    let difficulty = 1;
    let localScore = 0;
    let localCombo = 1;
    let nearMissChain = 0;
    let shake = 0;
    let prev = performance.now();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const spawnParticles = (x: number, y: number, hue = 190, amount = 18) => {
      for (let i = 0; i < amount; i++) {
        particles.push({ x, y, vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.5) * 4, life: 0.8, maxLife: 0.8, size: Math.random() * 3 + 1, hue });
      }
    };

    const update = (now: number) => {
      const dt = Math.min((now - prev) / 16.666, 2);
      prev = now;
      difficulty += 0.0005 * dt;
      localScore += 0.7 * dt * localCombo;

      player.vy += 0.03 * dt;
      player.y += player.vy * dt;
      player.y = Math.max(0.05, Math.min(0.95, player.y));

      if (now - lastSpawn > Math.max(300, 1200 / difficulty)) {
        const gap = Math.max(120, 200 - difficulty * 8);
        const holeY = Math.random() * (canvas.height - gap - 100) + 50;
        obstacles.push({ x: canvas.width + 40, y: 0, w: 50, h: holeY, speed: 3 + difficulty * 0.7 });
        obstacles.push({ x: canvas.width + 40, y: holeY + gap, w: 50, h: canvas.height - holeY - gap, speed: 3 + difficulty * 0.7 });
        lastSpawn = now;
      }
      if (now - lastCoin > 1200) {
        coins.push({ x: canvas.width + 20, y: Math.random() * (canvas.height - 100) + 50, r: 8, vy: Math.random() * 1 - 0.5 });
        lastCoin = now;
      }

      obstacles.forEach((o) => {
        o.x -= o.speed * dt;
        const px = player.x * canvas.width;
        const py = player.y * canvas.height;
        const near = Math.abs(o.x - px) < 30 && (py < o.y + o.h + 20 && py > o.y - 20);
        if (near && !o.passed) {
          nearMissChain += 1;
          localCombo = Math.min(99, localCombo + 0.4);
          spawnParticles(px, py, 310, 10);
          triggerBeep(540 + nearMissChain * 15, 0.04);
          o.passed = true;
        }
        const hit = px + player.r > o.x && px - player.r < o.x + o.w && py + player.r > o.y && py - player.r < o.y + o.h;
        if (hit) {
          shake = 10;
          triggerBeep(110, 0.2);
          setGameState('gameover');
        }
      });
      obstacles = obstacles.filter((o) => o.x + o.w > -60);

      coins.forEach((c) => {
        c.x -= (3 + difficulty * 0.8) * dt;
        c.y += c.vy * dt;
        const dx = c.x - player.x * canvas.width;
        const dy = c.y - player.y * canvas.height;
        if (Math.hypot(dx, dy) < player.r + c.r + 6 && !c.collected) {
          c.collected = true;
          setCoinsRun((v) => v + 1);
          spawnParticles(c.x, c.y, 50, 12);
          triggerBeep(760, 0.06);
        }
      });
      coins = coins.filter((c) => c.x > -20 && !c.collected);

      particles.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= 0.02 * dt;
      });
      particles = particles.filter((p) => p.life > 0);

      setScore(Math.floor(localScore));
      setCombo(Number(localCombo.toFixed(1)));

      ctx.save();
      if (shake > 0) {
        ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
        shake *= 0.85;
      }
      const bg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      bg.addColorStop(0, '#06060d');
      bg.addColorStop(1, '#111129');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = `hsla(${220 + i * 2},100%,70%,0.03)`;
        ctx.fillRect((i * 200 + now * 0.05) % (canvas.width + 200), 0, 1, canvas.height);
      }

      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 20;
      const skin = SKINS.find((s) => s.id === save.selectedSkin)!;
      ctx.strokeStyle = skin.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(player.x * canvas.width - 20, player.y * canvas.height, player.r * 0.8, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = skin.color;
      ctx.beginPath();
      ctx.arc(player.x * canvas.width, player.y * canvas.height, player.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ff4d6d';
      obstacles.forEach((o) => {
        ctx.shadowColor = '#ff4d6d';
        ctx.shadowBlur = 12;
        ctx.fillRect(o.x, o.y, o.w, o.h);
      });

      coins.forEach((c) => {
        ctx.fillStyle = '#fbbf24';
        ctx.shadowColor = '#fbbf24';
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      });

      particles.forEach((p) => {
        ctx.fillStyle = `hsla(${p.hue},100%,60%,${p.life / p.maxLife})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      if (gameState === 'playing') raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);

    const jump = () => {
      player.vy = -0.7;
      triggerBeep(390, 0.05);
      spawnParticles(player.x * canvas.width, player.y * canvas.height, 190, 8);
    };
    const keyHandler = (e: KeyboardEvent) => {
      if (e.code === 'Space') jump();
      if (e.code === 'Escape') setGameState('paused');
    };
    const tapHandler = () => jump();
    window.addEventListener('keydown', keyHandler);
    canvas.addEventListener('pointerdown', tapHandler);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', keyHandler);
      canvas.removeEventListener('pointerdown', tapHandler);

      const gained = Math.floor(localScore / 10) + coinsRun;
      const newXp = save.xp + Math.floor(localScore / 5);
      const levelUp = Math.floor(newXp / 100);
      const xp = newXp % 100;
      const level = save.level + levelUp;
      const achievements = { ...save.achievements };
      if (localScore >= 100) achievements.score_100 = true;
      if (localScore >= 500) achievements.score_500 = true;
      if (localCombo >= 20) achievements.combo_20 = true;
      setSave((s) => ({ ...s, highScore: Math.max(s.highScore, Math.floor(localScore)), coins: s.coins + gained, xp, level, achievements }));
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState]);

  const claimDaily = () => {
    const today = new Date().toISOString().split('T')[0];
    if (save.dailyLastClaim === today) return;
    triggerBeep(980, 0.1);
    setSave((s) => ({ ...s, coins: s.coins + 300, dailyLastClaim: today }));
  };

  const buySkin = (id: number, price: number) => {
    if (save.ownedSkins.includes(id)) return setSave((s) => ({ ...s, selectedSkin: id }));
    if (save.coins < price) return;
    setSave((s) => ({ ...s, coins: s.coins - price, ownedSkins: [...s.ownedSkins, id], selectedSkin: id }));
    triggerBeep(860, 0.08);
  };

  const progressPct = useMemo(() => Math.min(100, (save.xp / 100) * 100), [save.xp]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#06060d] text-white">
      <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />

      {gameState === 'loading' && <div className="absolute inset-0 z-20 grid place-items-center bg-black/80 text-4xl font-black tracking-[0.2em]">NEON RUSH</div>}

      <div className="relative z-10 p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-xl">
          <div>Score: <b>{score}</b> | Combo: <b>{combo.toFixed(1)}x</b></div>
          <div>Coins: <b>{save.coins + coinsRun}</b></div>
        </div>

        {gameState === 'menu' && <section className="mx-auto max-w-xl rounded-3xl border border-cyan-300/20 bg-black/40 p-6 text-center shadow-2xl backdrop-blur-2xl">
          <h1 className="mb-2 text-5xl font-black text-cyan-300">NEON RUSH</h1>
          <p className="mb-4 text-sm text-cyan-100/80">Tap to boost. Dodge walls. Chain near-misses for insane combos.</p>
          <div className="mb-4 h-2 rounded bg-white/10"><div className="h-full rounded bg-gradient-to-r from-cyan-400 to-fuchsia-500" style={{ width: `${progressPct}%` }} /></div>
          <p className="mb-4 text-sm">Level {save.level} • XP {save.xp}/100 • High Score {save.highScore}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <button className="rounded-xl bg-cyan-400 px-4 py-3 font-bold text-black" onClick={() => { setScore(0); setCoinsRun(0); setCombo(1); setGameState('playing'); }}>Start Run</button>
            <button className="rounded-xl bg-fuchsia-500 px-4 py-3 font-bold" onClick={claimDaily}>Daily Reward +300</button>
            <button className="rounded-xl bg-white/15 px-4 py-3" onClick={() => setShowShop((v) => !v)}>Shop & Skins</button>
            <button className="rounded-xl bg-white/15 px-4 py-3" onClick={() => setShowAchievements((v) => !v)}>Achievements</button>
            <button className="rounded-xl bg-white/15 px-4 py-3" onClick={() => setShowSettings((v) => !v)}>Settings</button>
            <button className="rounded-xl bg-emerald-500/80 px-4 py-3" onClick={() => setSave((s) => ({ ...s, coins: s.coins + 200 }))}>Rewarded Ad (Placeholder)</button>
          </div>
        </section>}

        {gameState === 'paused' && <div className="mx-auto mt-20 max-w-sm rounded-3xl bg-black/70 p-6 text-center"><h2 className="mb-3 text-3xl">Paused</h2><button className="rounded bg-cyan-500 px-4 py-2" onClick={() => setGameState('playing')}>Resume</button></div>}
        {gameState === 'gameover' && <div className="mx-auto mt-20 max-w-sm rounded-3xl bg-black/70 p-6 text-center"><h2 className="mb-2 text-3xl font-bold text-rose-400">Run Over</h2><p>Score {score}</p><p className="mb-4">Best {save.highScore}</p><button className="mr-2 rounded bg-cyan-500 px-4 py-2" onClick={() => setGameState('playing')}>Quick Restart</button><button className="rounded bg-white/20 px-4 py-2" onClick={() => setGameState('menu')}>Menu</button></div>}

        {showSettings && <div className="mx-auto mt-4 max-w-xl rounded-2xl bg-black/70 p-4"><h3 className="mb-2 text-lg">Settings</h3><div className="flex gap-2"><button className="rounded bg-white/20 px-3 py-2" onClick={() => setSave((s) => ({ ...s, settings: { ...s.settings, sound: !s.settings.sound } }))}>Sound: {save.settings.sound ? 'ON' : 'OFF'}</button><button className="rounded bg-white/20 px-3 py-2" onClick={() => setSave((s) => ({ ...s, settings: { ...s.settings, music: !s.settings.music } }))}>Music: {save.settings.music ? 'ON' : 'OFF'}</button></div></div>}

        {showShop && <div className="mx-auto mt-4 max-w-xl rounded-2xl bg-black/70 p-4"><h3 className="mb-2 text-lg">Cosmetic Shop</h3><div className="grid gap-2 sm:grid-cols-2">{SKINS.map((s) => <button key={s.id} className="rounded-xl border border-white/10 p-3 text-left" onClick={() => buySkin(s.id, s.price)}><div className="font-bold" style={{ color: s.color }}>{s.name}{s.premium ? ' ★' : ''}</div><div className="text-sm">{save.ownedSkins.includes(s.id) ? 'Owned / Tap to equip' : `${s.price} coins`}</div></button>)}</div></div>}

        {showAchievements && <div className="mx-auto mt-4 max-w-xl rounded-2xl bg-black/70 p-4"><h3 className="mb-2 text-lg">Achievements</h3>{ACHIEVEMENTS.map((a) => <div key={a.id} className="mb-2 rounded border border-white/10 p-2"><div className="font-semibold">{a.title} {save.achievements[a.id] ? '✅' : '⬜'}</div><div className="text-sm text-white/70">{a.desc}</div></div>)}</div>}
      </div>
    </main>
  );
}
