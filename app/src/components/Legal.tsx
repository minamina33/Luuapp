import { useState } from 'react';
import { Sheet } from './ui';

type Page = 'terms' | 'privacy';
const TITLES: Record<Page, string> = { terms: '利用規約', privacy: 'プライバシーポリシー' };

/**
 * 利用規約・プライバシーポリシーを、アプリの上に重ねて見せる。
 * ホーム画面に追加したアプリ（とくに iPhone）では、ふつうのリンクだと同じ画面のまま移動してしまい、
 * もどったときにアプリが読みこみ直されて、はじめの画面の入力が消えてしまうため。
 * 中身は public/terms.html・privacy.html（ブラウザで直接ひらいても読める）。
 */
export function LegalLinks({ sep = '・' }: { sep?: string }) {
  const [page, setPage] = useState<Page | null>(null);
  return (
    <>
      <button type="button" className="link-btn" onClick={() => setPage('terms')}>
        利用規約
      </button>
      {sep}
      <button type="button" className="link-btn" onClick={() => setPage('privacy')}>
        プライバシーポリシー
      </button>
      {page && (
        // 見出しはページの中に出す（中で利用規約⇔プライバシーポリシーを行き来しても、見出しがずれないように）
        <Sheet onClose={() => setPage(null)} full>
          <iframe className="legal-frame" src={`./${page}.html`} title={TITLES[page]} />
        </Sheet>
      )}
    </>
  );
}
