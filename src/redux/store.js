
import { configureStore } from "@reduxjs/toolkit";
import { postsApi } from "../redux/posts/postApi";

export const store = configureStore({
  reducer: {
    [postsApi.reducerPath]: postsApi.reducer,
  },
  middleware: (getDefault) => getDefault().concat(postsApi.middleware),
});
