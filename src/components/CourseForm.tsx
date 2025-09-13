import { useState } from "react";
import type { Course } from "../store/CourseStore";
import { useCourseStore } from "../store/CourseStore";

export default function CourseForm() {
  const addCourse = useCourseStore((state) => state.addCourse);

  const [form, setForm] = useState<Course>({
    code: "",
    nameTH: "",
    nameEN: "",
    teacher: "",
    credit: 0,
    grade: "A",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "credit" ? Number(value) : value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCourse(form);
    setForm({ code: "", nameTH: "", nameEN: "", teacher: "", credit: 0, grade: "A" });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label>
          รหัสวิชา
          <input
            name="code"
            value={form.code}
            onChange={handleChange}
            className="border p-1 w-full"
            required
          />
        </label>

        <label>
          ชื่อวิชา (ไทย)
          <input
            name="nameTH"
            value={form.nameTH}
            onChange={handleChange}
            className="border p-1 w-full"
            required
          />
        </label>

        <label>
          ชื่อวิชา (อังกฤษ)
          <input
            name="nameEN"
            value={form.nameEN}
            onChange={handleChange}
            className="border p-1 w-full"
            required
          />
        </label>

        <label>
          อาจารย์ผู้สอน
          <input
            name="teacher"
            value={form.teacher}
            onChange={handleChange}
            className="border p-1 w-full"
            required
          />
        </label>

        <label>
          หน่วยกิต
          <input
            name="credit"
            type="number"
            value={form.credit}
            onChange={handleChange}
            className="border p-1 w-full"
            min={1}
            required
          />
        </label>

        <label>
          เกรด
          <select
            name="grade"
            value={form.grade}
            onChange={handleChange}
            className="border p-1 w-full"
            required
          >
            <option value="A">A</option>
            <option value="B+">B+</option>
            <option value="B">B</option>
            <option value="C+">C+</option>
            <option value="C">C</option>
            <option value="D+">D+</option>
            <option value="D">D</option>
            <option value="F">F</option>
          </select>
        </label>
      </div>
      <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
        ลงทะเบียน
      </button>
    </form>
  );
}
