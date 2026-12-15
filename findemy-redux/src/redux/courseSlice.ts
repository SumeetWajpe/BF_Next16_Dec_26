import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./store";
export type Course = {
  id: string;
  title: string;
  likes: number;
};

type CourseState = {
  items: Course[];
};

const initialState: CourseState = {
  items: [
    { id: "1", title: "NextJS", likes: 100 },
    { id: "2", title: "React", likes: 300 },
    { id: "3", title: "Redux", likes: 500 },
  ],
};

const courseSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    incrementLikes(state, action: PayloadAction<string>) {
      // biz logic
      const course = state.items.find(c => c.id === action.payload);
      if (course) {
        course.likes++; // store is immutable but redux uses Immer
      }
    },
    // addNewCourse
    // deleteCourse
  },
});

export const { incrementLikes } = courseSlice.actions;
export const selectCourses = (state: RootState) => state.courses.items;
export const selectTotalLikes = (state: RootState) =>
  state.courses.items.reduce((total, course) => total + course.likes, 0);

export default courseSlice.reducer;
