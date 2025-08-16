import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { fetchAllQuizzes } from "../../API/FetchData";

export interface ICourse {
  name: string;
  code: string;
  id: string;
}

export interface IQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface IQuiz {
  id: string;
  title: string;
  course: ICourse;
  dueDate: Date;
  questions: IQuestion[];
  createdAt: Date;
  status?: "pending" | "completed" | "overdue";
  score?: number;
  maxScore?: number;
}

export interface QuizzesState {
  quizzes: IQuiz[];
  loading: boolean;
  error: string | null;
  currentQuiz: IQuiz | null;
}

const initialState: QuizzesState = {
  quizzes: [],
  loading: false,
  error: null,
  currentQuiz: null,
};

export const fetchQuizzes = createAsyncThunk(
  "quizzes/fetchQuizzes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchAllQuizzes();
      if (response?.status === 200) {
        return response.data;
      }
      throw new Error("Failed to fetch quizzes");
    } catch (error) {
      console.log(error);
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

const quizzesSlice = createSlice({
  name: "quizzes",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setQuizzes: (state, action: PayloadAction<IQuiz[]>) => {
      state.quizzes = action.payload;
    },
    setCurrentQuiz: (state, action: PayloadAction<IQuiz | null>) => {
      state.currentQuiz = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuizzes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuizzes.fulfilled, (state, action) => {
        state.loading = false;
        state.quizzes = action.payload;
      })
      .addCase(fetchQuizzes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setLoading, setError, setQuizzes, setCurrentQuiz, clearError } =
  quizzesSlice.actions;
export default quizzesSlice.reducer;
