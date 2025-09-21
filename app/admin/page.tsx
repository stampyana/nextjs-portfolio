"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useStudentStore } from "@/store/studentStore";

export default function AdminListPage() {
  const { students, sortKey, sortAsc, setSort } = useStudentStore();

  const sorted = useMemo(() => {
    const copy = [...students];
    copy.sort((a, b) => {
      if (sortKey === "gpa") return sortAsc ? a.gpa - b.gpa : b.gpa - a.gpa;
      const an = `${a.firstName} ${a.lastName}`.toLowerCase();
      const bn = `${b.firstName} ${b.lastName}`.toLowerCase();
      return sortAsc ? an.localeCompare(bn) : bn.localeCompare(an);
    });
    return copy;
  }, [students, sortKey, sortAsc]);

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <h1>รายชื่อนักศึกษา (สำหรับอาจารย์)</h1>
      <p>คลิกหัวตารางเพื่อเรียงลำดับ ตามชื่อหรือ GPA</p>

      <table className="table" style={{ marginTop: 12 }}>
        <thead>
          <tr>
            <th onClick={() => setSort("name")}>
              ชื่อ — สกุล {sortKey === "name" ? (sortAsc ? "▲" : "▼") : ""}
            </th>
            <th>โรงเรียน</th>
            <th onClick={() => setSort("gpa")}>
              GPA {sortKey === "gpa" ? (sortAsc ? "▲" : "▼") : ""}
            </th>
            <th>รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((s) => (
            <tr key={s.id}>
              <td>
                {s.profileImage && (
                  <img
                    src={s.profileImage}
                    alt="pf"
                    style={{
                      width: 28,
                      height: 28,
                      objectFit: "cover",
                      borderRadius: 999,
                      marginRight: 8,
                      border: "1px solid #e5e7eb",
                      verticalAlign: "middle",
                    }}
                  />
                )}
                <span>{s.firstName} {s.lastName}</span>
              </td>
              <td>{s.school}</td>
              <td><span className="badge">{s.gpa.toFixed(2)}</span></td>
              <td><Link href={`/students/${s.id}`}>ดูรายละเอียด</Link></td>
            </tr>
          ))}
          {sorted.length === 0 && (
            <tr>
              <td colSpan={4}>ยังไม่มีข้อมูล โปรดเพิ่มที่หน้า “เพิ่ม Portfolio”</td>
            </tr>
          )}
        </tbody>
      </table>

      <div style={{ marginTop: 12 }}>
        <Link className="btn btn-secondary" href="/">+ เพิ่ม Portfolio</Link>
      </div>
    </div>
  );
}
