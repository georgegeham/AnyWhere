import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authSlice from "./Slices/authSlice";
import announcementsSlice from "./Slices/announcementSlice";
import quizzesSlice from "./Slices/quizSlice";

export const rootReducer = combineReducers({
  auth: authSlice,
  announcements: announcementsSlice,
  quizzes: quizzesSlice,
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
