import { loginGoogle, loginGuest } from './services/firebase';
import GameCanvas from './components/GameCanvas';
import { useGameStore } from './store/useGameStore';

export default function App(){
  const { username, online } = useGameStore();
  return <main className='p-4 md:p-8 space-y-4'>
    <header className='neon-card p-4 flex flex-wrap gap-3 items-center justify-between'>
      <h1 className='text-2xl font-bold text-cyan-300'>NeonWorm Arena</h1>
      <div className='flex gap-2'>
        <button className='px-4 py-2 rounded bg-cyan-500/30 hover:bg-cyan-500/50' onClick={()=>loginGoogle()}>Google Login</button>
        <button className='px-4 py-2 rounded bg-purple-500/30 hover:bg-purple-500/50' onClick={()=>loginGuest()}>Guest Login</button>
      </div>
      <div className='text-sm opacity-80'>Player: {username} · Online: {online}</div>
    </header>
    <section className='neon-card p-2 h-[70vh]'><GameCanvas/></section>
  </main>
}
