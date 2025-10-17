import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Post } from "../../types/postTypes";
import type { InitialState } from "../../types/postTypes";


const initialState: InitialState = {
  posts: [],
};

export const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setPost: (state, action: PayloadAction<Post[]>) => {
      state.posts = action.payload;
    },
    savePosts: (state, action: PayloadAction<Post>) => {
      state.posts = [...state.posts, action.payload];
    },
    editPosts: (state, action: PayloadAction<Post>) => {
      state.posts = state.posts.map((post)=> post.id === action.payload.id ? action.payload : post)
    },
  },
});


export const { savePosts, setPost, editPosts } = postsSlice.actions;

export default postsSlice.reducer;