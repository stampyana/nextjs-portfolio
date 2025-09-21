"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const links = [
    { name: "เพิ่ม Portfolio", path: "/" },
    { name: "สำหรับอาจารย์", path: "/admin" },
  ];

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="brand">TCAS69 Portfolio</div>
        <div className="links">
          {links.map((l) => (
            <Link
              key={l.path}
              href={l.path}
              className={`link ${pathname === l.path ? "active" : ""}`}
            >
              {l.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
