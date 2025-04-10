import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Category, Topic, Post } from '../../types';

interface ForumState {
  categories: Category[];
  topics: Topic[];
  posts: Post[];
  loading: boolean;
  error: string | null;
}

const initialState: ForumState = {
  categories: [],
  topics: [],
  posts: [],
  loading: false,
  error: null,
};

const forumSlice = createSlice({
  name: 'forum',
  initialState,
  reducers: {
    fetchCategoriesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCategoriesSuccess: (state, action: PayloadAction<Category[]>) => {
      state.loading = false;
      state.categories = action.payload;
      state.error = null;
    },
    fetchCategoriesFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchTopicsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchTopicsSuccess: (state, action: PayloadAction<Topic[]>) => {
      state.loading = false;
      state.topics = action.payload;
      state.error = null;
    },
    fetchTopicsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchPostsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchPostsSuccess: (state, action: PayloadAction<Post[]>) => {
      state.loading = false;
      state.posts = action.payload;
      state.error = null;
    },
    fetchPostsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    addPost: (state, action: PayloadAction<Post>) => {
      state.posts.push(action.payload);
    },
    addTopic: (state, action: PayloadAction<Topic>) => {
      state.topics.push(action.payload);
    },
  },
});

export const {
  fetchCategoriesStart,
  fetchCategoriesSuccess,
  fetchCategoriesFailure,
  fetchTopicsStart,
  fetchTopicsSuccess,
  fetchTopicsFailure,
  fetchPostsStart,
  fetchPostsSuccess,
  fetchPostsFailure,
  addPost,
  addTopic,
} = forumSlice.actions;

export default forumSlice.reducer; 