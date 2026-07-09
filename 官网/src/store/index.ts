// 全局状态管理（简易版，可替换为 Zustand / Redux Toolkit）

interface AppState {
  user: { id: string; name: string } | null;
  theme: 'light' | 'dark';
  loading: boolean;
}

const state: AppState = {
  user: null,
  theme: 'light',
  loading: false,
};

const listeners: Set<() => void> = new Set();

export function getState(): Readonly<AppState> {
  return state;
}

export function setState(partial: Partial<AppState>) {
  Object.assign(state, partial);
  listeners.forEach((fn) => fn());
}

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
