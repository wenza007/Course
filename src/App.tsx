import CourseForm from "./components/CourseForm";
import CourseList from "./components/CourseList";
import CourseDrop from "./components/CourseDrop";
import { useCourseStore } from "./store/CourseStore";

export default function App() {
  const gpa = useCourseStore((state) => state.getGPA());

  return (
    <div className="p-4 space-y-4 ">
      <h1 className="text-xl font-bold">ระบบลงทะเบียนเรียน</h1>
      <CourseForm />
      <CourseList />
      <p className="font-bold">GPA ปัจจุบัน: {gpa.toFixed(2)}</p>
      <CourseDrop />
    </div>
  );
}
