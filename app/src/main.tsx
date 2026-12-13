import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// フォントはアプリに同梱（Google などの外部サーバーと通信しないように）。
// 文字ごとに小分けされていて、画面に出る文字の分だけ読みこまれる。ライセンス：SIL Open Font License 1.1
// （fonts.css は scripts/make-fonts-css.mjs でつくる。woff2 だけを同梱する）
import './fonts.css';
import './styles.css';
import { sound } from './sound';
import { Capacitor } from '@capacitor/core';

// ブラウザの制約で、音は最初のタップのあとに使えるようになる
window.addEventListener('pointerdown', () => sound.unlock(), { capture: true });

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// ホーム画面アプリ用。使えない環境（プレビューなど）や、iPhone アプリの中では何もしない
if ('serviceWorker' in navigator && import.meta.env.PROD && !Capacitor.isNativePlatform()) {
  window.addEventListener('load', () => {
    try {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    } catch {
      /* ignore */
    }
  });
}

// ホーム画面から開いているときは、ブラウザに「記録を消さないで」とお願いする
// （ふつうのブラウザでは、はじめの画面の最後のボタンで一度だけお願いする：Onboarding.tsx）
try {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
  if (standalone) navigator.storage?.persist?.().catch(() => {});
} catch {
  /* ignore */
}

// 起動画面：かわいく見せるため最低1.6秒は表示してから、ふわっと消す
{
  const el = document.getElementById('splash');
  if (el) {
    const t0 = performance.now();
    const hide = () => {
      el.classList.add('hide');
      setTimeout(() => el.remove(), 700);
    };
    window.addEventListener('load', () => setTimeout(hide, Math.max(0, 1600 - (performance.now() - t0))));
    setTimeout(hide, 4000); // 読みこみが遅くても長く待たせない
  }
}
