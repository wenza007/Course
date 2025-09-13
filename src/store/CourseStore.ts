import {create} from "zustand";

export interface Course {
  code: string;
  nameTH: string;
  nameEN: string;
  teacher: string;
  credit: number;
  grade: string;
}

interface CourseState {
  courses: Course[];
  droppedCourses: Course[];
  addCourse: (course: Course) => void;
  dropCourse: (index: number) => void;
  getGPA: () => number;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  droppedCourses: [],
  addCourse: (course) =>
    set((state) => ({ courses: [...state.courses, course] })),
  dropCourse: (index) =>
    set((state) => {
      const course = state.courses[index];
      return {
        courses: state.courses.filter((_, i) => i !== index),
        droppedCourses: [...state.droppedCourses, course],
      };
    }),
  getGPA: () => {
    const courses = get().courses;
    if (courses.length === 0) return 0;
    const gradeMap: Record<string, number> = {
      "A": 4,
      "B+": 3.5,
      "B": 3,
      "C+": 2.5,
      "C": 2,
      "D+": 1.5,
      "D": 1,
      "F": 0,
    };
    const totalPoints = courses.reduce(
      (sum, c) => sum + (gradeMap[c.grade] || 0) * c.credit,
      0
    );
    const totalCredit = courses.reduce((sum, c) => sum + c.credit, 0);
    return totalCredit ? totalPoints / totalCredit : 0;
  },
}));
