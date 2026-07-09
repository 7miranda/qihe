import { useState, useCallback } from 'react';

interface AuthState {
  isLoggedIn: boolean;
  user: { id: string; name: string } | null;
  token: string | null;
}

export default function useAuth() {
  const [auth, setAuth] = useState<AuthState>({
    isLoggedIn: false,
    user: null,
    token: null,
  });

  const login = useCallback(async (username: string, password: string) => {
    // TODO: 对接后端登录 API
    console.log('login:', username, password);
    setAuth({
      isLoggedIn: true,
      user: { id: '1', name: username },
      token: 'mock-token',
    });
  }, []);

  const logout = useCallback(() => {
    setAuth({ isLoggedIn: false, user: null, token: null });
  }, []);

  return { ...auth, login, logout };
}
