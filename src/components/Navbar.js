"use client";
import { useState } from "react";

const links = [
  { href: "#home", label: "首页" },
  { href: "#services", label: "服务项目" },
  { href: "#about", label: "关于我们" },
  { href: "#pricing", label: "价格套餐" },
  { href: "#gallery", label: "可爱瞬间" },
  { href: "#contact", label: "联系我们" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav>
      <div className="nav-inner">
        <div className="logo"><span>🐾</span>萌爪洗护馆</div>
        <button className="menu-toggle" onClick={() => setOpen(!open)}>☰</button>
        <ul className={`nav-links${open ? " open" : ""}`}>
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="btn-nav">预约洗护</a>
      </div>
    </nav>
  );
}
