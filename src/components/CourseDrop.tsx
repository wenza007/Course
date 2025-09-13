import { useCourseStore } from "../store/CourseStore";

export default function CourseDrop() {
  const droppedCourses = useCourseStore((state) => state.droppedCourses);
  return (
    <div className="border p-4 rounded">
      <h2 className="font-bold mb-2">รายวิชาที่ถอนแล้ว</h2>
      {droppedCourses.length === 0 ? (
        <p className="text-gray-500">ยังไม่มีรายวิชา</p>
      ) : (
        <ul className="list-disc pl-5">
          {droppedCourses.map((c, i) => (
            <li key={i}>
              {c.code} - {c.nameTH} ({c.credit} หน่วยกิต)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
