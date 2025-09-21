"use client";

import { useParams, useRouter } from "next/navigation";
import { useStudentStore } from "@/store/studentStore";

export default function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const getById = useStudentStore((s) => s.getById);
  const s = getById(id);

  if (!s) {
    return (
      <div className="card" style={{ marginTop: 12 }}>
        <h1>ไม่พบข้อมูลนักศึกษา</h1>
        <button className="btn btn-secondary" onClick={() => router.push("/admin")}>
          ย้อนกลับ
        </button>
      </div>
    );
  }

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <h1>รายละเอียด: {s.firstName} {s.lastName}</h1>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginTop: 8 }}>
        {s.profileImage && <img src={s.profileImage} alt="profile" className="avatar" />}
        <div>
          <p><b>โรงเรียน:</b> {s.school}</p>
          <p><b>GPA:</b> {s.gpa.toFixed(2)}</p>
          <p><b>โทร:</b> {s.phone}</p>
          <p><b>ที่อยู่:</b> {s.address}</p>
          {s.major && <p><b>สาขาที่เลือก:</b> {s.major}</p>}
          {s.university && <p><b>มหาวิทยาลัย:</b> {s.university}</p>}
          {s.skills && <p><b>ความสามารถพิเศษ:</b> {s.skills}</p>}
          {s.motivation && <p><b>เหตุผลในการสมัคร:</b> {s.motivation}</p>}
          <p><b>เพิ่มเมื่อ:</b> {new Date(s.createdAt).toLocaleString("th-TH")}</p>
        </div>
      </div>

      {s.gallery && s.gallery.length > 0 && (
        <>
          <h3 style={{ marginTop: 16 }}>รูปกิจกรรม/รางวัล/ผลงาน</h3>
          <div className="gallery" style={{ marginTop: 8 }}>
            {s.gallery.map((g, i) => (<img key={i} src={g} alt={`gallery-${i}`} />))}
          </div>
        </>
      )}

      <div style={{ marginTop: 16 }}>
        <button className="btn btn-secondary" onClick={() => history.back()}>
          ย้อนกลับ
        </button>
      </div>
    </div>
  );
}
