import { combineReducers, configureStore } from "@reduxjs/toolkit";
import coursesReducer from "@/src/redux/courseSlice";
const rootReducer = combineReducers({
  courses: coursesReducer,
});

export function makeStore() {
  return configureStore({
    reducer: rootReducer,
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = AppStore["dispatch"];
