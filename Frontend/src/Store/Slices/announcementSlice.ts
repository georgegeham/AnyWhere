import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";

import { fetchAllAnnouncements } from "../../API/FetchData";

interface ICreator {
  name: string;
  imageURL?: string;
  id: string;
}

export interface ICourse {
  name: string;
  code: string;
  id: string;
}

export interface IAnnouncement {
  id: string;
  creator: ICreator;
  course: ICourse;
  content: string;
  createdAt: Date;
}

interface AnnouncementsState {
  announcements: IAnnouncement[];
  loading: boolean;
  error: string | null;
}

const initialState: AnnouncementsState = {
  announcements: [],
  loading: false,
  error: null,
};

export const fetchAnnouncements = createAsyncThunk(
  "announcements/fetchAnnouncements",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchAllAnnouncements();
      if (response?.status === 200) {
        return response.data;
      }
      throw new Error("Failed to fetch announcements");
    } catch (error) {
      console.log(error);
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }
);

const announcementsSlice = createSlice({
  name: "announcements",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setAnnouncements: (state, action: PayloadAction<IAnnouncement[]>) => {
      state.announcements = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnnouncements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnnouncements.fulfilled, (state, action) => {
        state.loading = false;
        state.announcements = action.payload;
      })
      .addCase(fetchAnnouncements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setLoading, setError, clearError, setAnnouncements } =
  announcementsSlice.actions;

export default announcementsSlice.reducer;
