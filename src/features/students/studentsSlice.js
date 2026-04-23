import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import BASE_URL from "../../config";

const API_URL = `${BASE_URL}/students`;


export const fetchStudents = createAsyncThunk("students/fetchStudents", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

export const addStudentAsync = createAsyncThunk("students/addStudentAsync", async (newStudent) => {
  const response = await axios.post(API_URL, newStudent);
  return response.data;
});

export const updateStudentAsync = createAsyncThunk("students/updateStudentAsync", async ({ id, updatedStudent }) => {
  const response = await axios.put(`${API_URL}/${id}`, updatedStudent);
  return response.data;
});

export const deleteStudentAsync = createAsyncThunk("students/deleteStudentAsync", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const initialState = {
  students: [],
  status: "idle",
  error: null,
  filter: "All",
  sortBy: "name"
};

export const studentsSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = "success";
        state.students = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message;
      })
      .addCase(addStudentAsync.fulfilled, (state, action) => {
        state.students.push(action.payload);
      })
      .addCase(updateStudentAsync.fulfilled, (state, action) => {
        const index = state.students.findIndex(s => s._id === action.payload._id);
        if (index !== -1) {
          state.students[index] = action.payload;
        }
      })
      .addCase(deleteStudentAsync.fulfilled, (state, action) => {
        state.students = state.students.filter(s => s._id !== action.payload);
      });
  }
});

export const { setFilter, setSortBy } = studentsSlice.actions;

export default studentsSlice.reducer;
