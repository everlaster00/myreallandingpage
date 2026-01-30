import { create } from 'zustand';

interface CommentState {
  nickname: string;
  password: string;
  rememberMe: boolean;
  showTooltip: boolean;

  // Actions
  setNickname: (nickname: string) => void;
  setPassword: (password: string) => void;
  setRememberMe: (rememberMe: boolean) => void;
  setShowTooltip: (showTooltip: boolean) => void;

  // Storage Utils
  syncWithStorage: () => void;
  resetNonRemembered: () => void;
}

export const useCommentStore = create<CommentState>((set, get) => ({
  nickname: 'Lurker',
  password: '',
  rememberMe: false,
  showTooltip: false,

  setNickname: (nickname) => set({ nickname }),
  setPassword: (password) => set({ password }),
  setRememberMe: (rememberMe) => {
    set({ rememberMe });
    localStorage.setItem('signal_remember', rememberMe ? 'true' : 'false');

    // 체크 시 데이터 복원 로직 통합 (Store의 힘!)
    if (rememberMe) {
      const savedNick = localStorage.getItem('signal_nickname');
      const savedPw = localStorage.getItem('signal_password');
      if (savedNick) set({ nickname: savedNick });
      if (savedPw) set({ password: savedPw });
    }
  },
  setShowTooltip: (showTooltip) => set({ showTooltip }),

  syncWithStorage: () => {
    if (typeof window === 'undefined') return;
    const savedNick = localStorage.getItem('signal_nickname');
    const savedPw = localStorage.getItem('signal_password');
    const savedRemember = localStorage.getItem('signal_remember') === 'true';

    set({ rememberMe: savedRemember });
    if (savedRemember) {
      if (savedNick) set({ nickname: savedNick });
      if (savedPw) set({ password: savedPw });
    }
  },

  resetNonRemembered: () => {
    const { rememberMe } = get();
    if (!rememberMe) {
      set({ nickname: 'Lurker', password: '' });
    }
  }
}));
