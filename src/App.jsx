
import { useRef, useState } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Great+Vibes&display=swap');
.xc{min-height:100vh;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:32px;padding:16px;color:#e9cf9a;font-family:'Cormorant Garamond',Georgia,serif}
.xc-stage{width:min(94vw,760px);aspect-ratio:10/7;perspective:1800px;container-type:inline-size}
.xc-card{position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:translateX(-25%);transition:transform 1.6s ease}
.xc-card.open{transform:none}
.xc-page,.xc-cover{position:absolute;top:0;left:50%;width:50%;height:100%}
.xc-face{position:absolute;inset:0;box-sizing:border-box;padding:3cqw;background:linear-gradient(135deg,#7a1626,#520b17);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.xc-face::after{content:'';position:absolute;inset:1.6cqw;border:1px solid #c9a45c99;pointer-events:none}
.xc-cover{transform-style:preserve-3d;transform-origin:left;transform:translateZ(2px);transition:transform 1.6s cubic-bezier(.45,.05,.25,1);cursor:pointer;border:0;padding:0;background:none;color:inherit;font:inherit}
.open .xc-cover{transform:translateZ(2px) rotateY(-180deg)}
.xc-cover:focus-visible{outline:2px solid #e9cf9a;outline-offset:4px}
.xc-back{transform:rotateY(180deg)}
.xc-script{font-family:'Great Vibes',cursive;font-size:7cqw;line-height:1.25;margin:0}
.xc-text{font-size:max(12px,2.3cqw);line-height:1.5;margin:2cqw 2cqw;white-space:pre-line;color:#f6e9d2}
.xc-small{font-size:max(12px,2.2cqw);font-style:italic}
.xc-photo{width:100%;height:100%;object-fit:cover}
.xc-snow{position:fixed;top:-10px;width:6px;height:6px;border-radius:50%;background:#fff;pointer-events:none;animation:xc-fall linear infinite}
@keyframes xc-fall{to{transform:translate(40px,105vh)}}
.open .xc-page .xc-face>*{animation:xc-rise .8s .8s both}
.open .xc-page .xc-face>:nth-child(2){animation-delay:1.1s}
.open .xc-page .xc-face>:nth-child(3){animation-delay:1.4s}
@keyframes xc-rise{from{opacity:0;transform:translateY(16px)}}
@media (prefers-reduced-motion:reduce){.xc-snow{display:none}.open .xc-page .xc-face>*{animation:none}}
@media (prefers-reduced-motion:reduce){}
`;

export default function App({
  photo = import.meta.env.BASE_URL + "/IMG_2021.jpeg",
  music = import.meta.env.BASE_URL + "/download.mp3",
  greeting = "Merry Christmas",
  message = "merry christmas pretty!! who would have thought i’d be celebrating christmas with you this year\ngrabe, what a december plot twist HAHAHA\n i hope your christmas is filled with light, warmth, and happiness\nwishing you nothing but good things this christmas and always",
  from = "i miss you from japan",
}) {
  const [open, setOpen] = useState(false);
  const audio = useRef(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) audio.current?.play().catch(() => {});
    else audio.current?.pause();
  };

  const pick = (set) => (e) => {
    const file = e.target.files[0];
    if (file) set(URL.createObjectURL(file));
  };

  return (
    <div className="xc">
      <style>{css}</style>
      <div className="xc-stage">
        <div className={`xc-card ${open ? "open" : ""}`}>
          {/* right page: message */}
          <div className="xc-page" aria-hidden={!open}>
            <div className="xc-face">
              <h2 className="xc-script">{greeting}</h2>
              <p className="xc-text">{message}</p>
              <span className="xc-small">{from}</span>
            </div>
          </div>

          {/* cover: front is the greeting, inside is the photo */}
          <div className="xc-cover" role="button" tabIndex={0} onClick={toggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }} aria-label={open ? "Close card" : "Open card"}>
            <span className="xc-face">
              <svg viewBox="0 0 100 130" width="42%" fill="none" stroke="#e9cf9a" strokeWidth="1.5" aria-hidden="true">
                <path d="M50 18 32 48h10L24 78h12L14 108h72L64 78h12L58 48h10Z M44 108v14h12v-14" />
                <path d="m50 4 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#e9cf9a" />
              </svg>
              <span className="xc-script">{greeting}</span>
              <span className="xc-small">Click to open</span>
            </span>
            <span className="xc-face xc-back">
              {photo ? <img className="xc-photo" src={photo} alt="Card photo" /> : <span className="xc-small">Your photo</span>}
            </span>
          </div>
        </div>
      </div>

      {open && Array.from({ length: 40 }, (_, i) => (
        <span key={i} className="xc-snow" aria-hidden="true" style={{ left: `${(i * 37) % 100}%`, opacity: 0.4 + (i % 5) / 10, animationDuration: `${5 + (i % 6)}s`, animationDelay: `${(i % 10) * 0.35}s` }} />
      ))}

      <audio ref={audio} src={music || undefined} loop />
    </div>
  );
}
