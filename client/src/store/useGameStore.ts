import { create } from 'zustand';
type State = { token: string | null; username: string; coins: number; online: number; set: (p: Partial<State>) => void };
export const useGameStore = create<State>((set) => ({ token: null, username: 'Guest', coins: 0, online: 0, set: (p) => set(p) }));
