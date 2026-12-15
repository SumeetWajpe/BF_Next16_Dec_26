import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./store";
export type Course = {
  id: string;
  title: string;
  likes: number;
};
const API_URL = "http://localhost:3005";
type CourseState = {
  items: Course[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

const initialState: CourseState = {
  items: [],
  status: "idle",
  error: null,
};

// Think :1 loads all courses from the API

export const fetchCourses = createAsyncThunk(
  "courses/fetchCourses",
  async () => {
    const res = await fetch(`${API_URL}/courses`);
    if (!res.ok) {
      throw new Error("Could not load courses ");
    }
    return (await res.json()) as Course[];
  },
);

// THUNK 2 : add one like and save it to the API
export const incrementLikes = createAsyncThunk(
  "courses/incrementLikes",
  async (id: string, { getState }) => {
    const state = getState() as RootState;
    const course = state.courses.items.find(c => c.id === id);
    const res = await fetch(`${API_URL}/courses/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes: course?.likes }),
    });

    if (!res.ok) {
      throw new Error("Could not save likes ! ");
    }

    return (await res.json()) as Course;
  },
);

const courseSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    // incrementLikes(state, action: PayloadAction<string>) {
    //   // biz logic
    //   const course = state.items.find(c => c.id === action.payload);
    //   if (course) {
    //     course.likes++; // store is immutable but redux uses Immer
    //   }
    // },
    // addNewCourse
    // deleteCourse
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCourses.pending, state => {
        state.status = "loading";
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Something went wrong !";
      })
      .addCase(incrementLikes.pending, (state, action) => {
        // optimistic update
        const course = state.items.find(c => c.id === action.meta.arg);
        if (course) {
          course.likes++; // Immer
        }
      })
      .addCase(incrementLikes.rejected, (state, action) => {
        // saving failed - take the like back
        const course = state.items.find(c => c.id === action.meta.arg);
        if (course) {
          course.likes--;
        }
        state.error = action.error.message ?? "Something went wrong !";
      });
  },
});

// export const { incrementLikes } = courseSlice.actions;
export const selectCourses = (state: RootState) => state.courses.items;
export const selectCoursesStatus = (state: RootState) => state.courses.status;
export const selectCoursesError = (state: RootState) => state.courses.error;
export const selectTotalLikes = (state: RootState) =>
  state.courses.items.reduce((total, course) => total + course.likes, 0);

export default courseSlice.reducer;
