import { useState } from 'react';
import { HOTLINES, SUPPORT_LINK } from '../data/content';
import { OnTop } from './ui';

type Hotline = (typeof HOTLINES)[number];

/** 相談先の一覧（相談先の画面とロック画面の両方で使う） */
export function Hotlines() {
  // スクロール中にふれただけで電話につながらないよう、かける前に一度だけ確かめる
  const [call, setCall] = useState<Hotline | null>(null);
  return (
    <>
      <p className="small">
        いますぐ誰かと話したいときは、ここに電話できます。名前を言わなくても大丈夫です。
      </p>
      <div className="hotlines">
        {HOTLINES.map((h) => (
          <button key={h.tel} type="button" className="hotline" onClick={() => setCall(h)}>
            <span className="hl-name">{h.name}</span>
            <span className="hl-tel">📞 {h.tel}</span>
            <span className="muted tiny">{h.note}</span>
          </button>
        ))}
      </div>
      <div className="card">
        <b>電話がにがてなときは</b>
        <p className="small">LINEやチャットで相談できる窓口もあります。</p>
        <a href={SUPPORT_LINK.url} target="_blank" rel="noreferrer">
          {SUPPORT_LINK.label}
        </a>
      </div>
      <p className="small">身近な人に「ちょっと話を聞いて」と送るだけでも大丈夫。命の危険を感じるときは、迷わず 119 に電話してください。</p>
      {call && (
        <OnTop>
          <div className="sheet-backdrop center call-confirm" onClick={() => setCall(null)}>
            <div className="dialog" role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
              <div className="dialog-text">
                <b>{call.name}</b>に電話をかけますか？
                <div className="hl-tel">📞 {call.tel}</div>
                <div className="muted small">{call.fee}</div>
              </div>
              {/* 「電話する」は大きく、先に目に入るように。本物の電話リンクなので、どの端末でも確実にかけられる */}
              <a className="btn primary big block center" href={`tel:${call.tel.replace(/-/g, '')}`} onClick={() => setCall(null)}>
                電話する
              </a>
              <button type="button" className="btn ghost block" onClick={() => setCall(null)}>
                やめる
              </button>
            </div>
          </div>
        </OnTop>
      )}
    </>
  );
}
