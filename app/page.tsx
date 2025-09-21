"use client";

import React, { useState } from "react";
import { useForm, type Resolver, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useStudentStore } from "@/store/studentStore";
import { v4 as uuidv4 } from "uuid";
import { fileToDataUrl, formatPhone } from "@/lib/utils";
import { Student } from "@/lib/types";
import Link from "next/link";

/** ---------- สร้าง schema + ชนิดของฟอร์ม ---------- */
const schema = z.object({
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  address: z.string().min(1, "กรุณากรอกที่อยู่"),
  phone: z
    .string()
    .min(9, "เบอร์โทรอย่างน้อย 9 ตัว")
    .max(15, "เบอร์โทรยาวเกินไป")
    .regex(/^\+?\d{9,15}$/, "รูปแบบเบอร์ไม่ถูกต้อง"),
  school: z.string().min(1, "กรุณากรอกโรงเรียน"),
  // ใช้ coerce แปลงเป็น number อัตโนมัติ กัน type error
  gpa: z.coerce.number().min(0, { message: "GPA อย่างน้อย 0.00" }).max(4, { message: "GPA สูงสุด 4.00" }),
  skills: z.string().optional(),
  motivation: z.string().optional(),
  major: z.string().optional(),
  university: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export default function AddPortfolioPage() {
  const addStudent = useStudentStore((s) => s.addStudent);
  const [profilePreview, setProfilePreview] = useState<string | undefined>();
  const [galleryPreview, setGalleryPreview] = useState<string[]>([]);

  // ✅ แก้ชนิด resolver ให้ตรงกับ useForm โดย cast เป็น Resolver<FormValues>
  const resolver = zodResolver(schema) as unknown as Resolver<FormValues>;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver,
    defaultValues: {
      firstName: "",
      lastName: "",
      address: "",
      phone: "",
      school: "",
      gpa: 0,
      skills: "",
      motivation: "",
      major: "",
      university: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    const student: Student = {
      id: uuidv4(),
      ...values,
      phone: formatPhone(values.phone),
      profileImage: profilePreview,
      gallery: galleryPreview,
      createdAt: new Date().toISOString(),
    };
    addStudent(student);
    alert("บันทึกข้อมูลสำเร็จ!");
    window.location.href = "/admin";
  };

  async function handleProfileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await fileToDataUrl(file);
    setProfilePreview(url);
  }

  async function handleGalleryChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    const urls = await Promise.all(files.map(fileToDataUrl));
    setGalleryPreview((prev) => [...prev, ...urls]);
  }

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <h1>เพิ่ม Portfolio สำหรับสมัคร TCAS69</h1>
      <p>
        หลังบันทึกแล้วไปดูรายชื่อที่ <Link href="/admin">หน้าสำหรับอาจารย์</Link>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: 16 }}>
        <div className="row">
          <div className="field">
            <label>ชื่อ *</label>
            <input type="text" {...register("firstName")} />
            {errors.firstName && <span className="error">{errors.firstName.message}</span>}
          </div>
          <div className="field">
            <label>นามสกุล *</label>
            <input type="text" {...register("lastName")} />
            {errors.lastName && <span className="error">{errors.lastName.message}</span>}
          </div>
        </div>

        <div className="field" style={{ marginTop: 12 }}>
          <label>ที่อยู่ *</label>
          <textarea {...register("address")} />
          {errors.address && <span className="error">{errors.address.message}</span>}
        </div>

        <div className="row" style={{ marginTop: 12 }}>
          <div className="field">
            <label>หมายเลขโทรศัพท์ *</label>
            <input
              type="text"
              placeholder="เช่น 0801234567 หรือ +66801234567"
              {...register("phone", {
                onChange: (e) => {
                  const cleaned = e.target.value.replace(/[^\d+]/g, "");
                  setValue("phone", cleaned);
                },
              })}
            />
            {errors.phone && <span className="error">{errors.phone.message}</span>}
          </div>

          <div className="field">
            <label>โรงเรียน *</label>
            <input type="text" {...register("school")} />
            {errors.school && <span className="error">{errors.school.message}</span>}
          </div>
        </div>

        <div className="row" style={{ marginTop: 12 }}>
          <div className="field">
            <label>GPA *</label>
            <input type="number" step="0.01" min={0} max={4} {...register("gpa")} />
            {errors.gpa && <span className="error">{errors.gpa.message}</span>}
          </div>
          <div className="field">
            <label>ความสามารถพิเศษ</label>
            <input type="text" {...register("skills")} />
          </div>
        </div>

        <div className="field" style={{ marginTop: 12 }}>
          <label>เหตุผลในการสมัครเข้าเรียน</label>
          <textarea {...register("motivation")} />
        </div>

        <div className="row" style={{ marginTop: 12, alignItems: "flex-start" }}>
          <div className="field">
            <label>รูปโปรไฟล์ (1 รูป)</label>
            <input type="file" accept="image/*" onChange={handleProfileChange} />
            {profilePreview && <img src={profilePreview} alt="profile" className="avatar" />}
          </div>

          <div className="field">
            <label>แกลเลอรีกิจกรรม/รางวัล/ผลงาน (หลายรูปได้)</label>
            <input type="file" accept="image/*" multiple onChange={handleGalleryChange} />
            {galleryPreview.length > 0 && (
              <div className="gallery" style={{ marginTop: 8 }}>
                {galleryPreview.map((g, i) => (
                  <img key={i} src={g} alt={`gallery-${i}`} />
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
          <button className="btn" type="submit" disabled={isSubmitting}>บันทึก Portfolio</button>
          <Link className="btn btn-secondary" href="/admin">ไปหน้าสำหรับอาจารย์</Link>
        </div>
      </form>
    </div>
  );
}
