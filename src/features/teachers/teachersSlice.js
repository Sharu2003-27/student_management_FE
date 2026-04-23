import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import BASE_URL from "../../config";

// Assuming teachers endpoint exists on the same base URL
const API_URL = `${BASE_URL}/teachers`;


export const fetchTeachers = createAsyncThunk("teachers/fetchTeachers", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const addTeacherAsync = createAsyncThunk("teachers/addTeacherAsync", async (newTeacher) => {
  const response = await axios.post(API_URL, newTeacher);
  return response.data;
});

export const updateTeacherAsync = createAsyncThunk("teachers/updateTeacherAsync", async ({ id, updatedTeacher }) => {
  const response = await axios.put(`${API_URL}/${id}`, updatedTeacher);
  return response.data;
});

export const deleteTeacherAsync = createAsyncThunk("teachers/deleteTeacherAsync", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const initialState = {
  teachers: [],
  status: "idle",
  error: null
};

export const teachersSlice = createSlice({
  name: "teachers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeachers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTeachers.fulfilled, (state, action) => {
        state.status = "success";
        state.teachers = action.payload;
      })
      .addCase(fetchTeachers.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message;
      })
      .addCase(addTeacherAsync.fulfilled, (state, action) => {
        state.teachers.push(action.payload);
      })
      .addCase(updateTeacherAsync.fulfilled, (state, action) => {
        const index = state.teachers.findIndex(t => t._id === action.payload._id);
        if (index !== -1) {
          state.teachers[index] = action.payload;
        }
      })
      .addCase(deleteTeacherAsync.fulfilled, (state, action) => {
        state.teachers = state.teachers.filter(t => t._id !== action.payload);
      });
  }
});

export default teachersSlice.reducer;
