import DropButton from "./DropButton";
import { useCourseStore } from "../store/CourseStore";

export default function CourseList() {
  const courses = useCourseStore((state) => state.courses);
  const dropCourse = useCourseStore((state) => state.dropCourse);

  return (
    <div className="border p-4 rounded">
      <h2 className="font-bold mb-2">รายวิชาที่ลงทะเบียนแล้ว</h2>
      {courses.length === 0 ? (
        <p className="text-gray-500">ยังไม่มีรายวิชา</p>
      ) : (
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100 border">
              <th className="border px-2">รหัส</th>
              <th className="border px-2">ชื่อวิชา (ไทย)</th>
              <th className="border px-2">หน่วยกิต</th>
              <th className="border px-2">เกรด</th>
              <th className="border px-2">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c, i) => (
              <tr key={i} className="border-t">
                <td className="border px-2">{c.code}</td>
                <td className="border px-2">{c.nameTH}</td>
                <td className="border px-2">{c.credit}</td>
                <td className="border px-2">{c.grade}</td>
                <td className="border px-2">
                  <DropButton index={i} onDrop={dropCourse} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
