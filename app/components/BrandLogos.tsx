"use client";

import React from "react";

const SKILLS = [
  "PHP",
  "CodeIgniter",
  "PostgreSQL",
  "REST API",
  "HTML",
  "CSS",
  "JavaScript",
  "Postman",
  "Git",
];

const styles = `
.marq{padding:46px 0;overflow:hidden;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);
  mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.marq small{display:block;text-align:center;font-size:14px;color:var(--mute);margin-bottom:26px}
.marq .track{display:flex;width:max-content;animation:mq 40s linear infinite}
.marq:hover .track{animation-play-state:paused}
.marq .logo{display:flex;align-items:center;padding:0 48px;color:#b9b9b4;white-space:nowrap;transition:color .3s}
.marq .logo b{font-family:'Inter Tight','Manrope',sans-serif;font-size:32px;font-weight:700;letter-spacing:-.04em;line-height:1}
.marq .logo:hover{color:var(--ink)}
@keyframes mq{to{transform:translateX(-50%)}}
@media (max-width:640px){
  .marq{padding:34px 0}
  .marq .logo{padding:0 28px}
  .marq .logo b{font-size:24px}
}
@media (prefers-reduced-motion:reduce){.marq .track{animation:none}}
`;

function SkillName({ name, hidden }: { name: string; hidden?: boolean }) {
  return (
    <span className="logo" aria-hidden={hidden || undefined}>
      <b>{name}</b>
    </span>
  );
}

export default function TechMarquee() {
  return (
    <div className="marq">
      <style>{styles}</style>
      <small>Tools &amp; teknologi yang saya pakai</small>
      <div className="track">
        {SKILLS.map((name) => <SkillName key={`a-${name}`} name={name} />)}
        {SKILLS.map((name) => <SkillName key={`b-${name}`} name={name} hidden />)}
      </div>
    </div>
  );
}
