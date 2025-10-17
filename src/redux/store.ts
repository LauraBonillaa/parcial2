import { configureStore } from "@reduxjs/toolkit";
import  postsSlice  from "./slices/postsSlice";
import  {postApi } from "../services/postFetch";

export const store = configureStore({
  reducer: {
     [postApi.reducerPath]: postApi.reducer,
    posts: postsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(postApi.middleware),

});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;