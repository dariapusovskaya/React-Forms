// src/store/submissionsSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';


export interface Submission {
  id: string;
  name: string;
  age: number;
  email: string;
  gender: 'male' | 'female' | 'other';
  terms: boolean;
  password: string;
  confirmPassword: string;
  country: string;
  image: string;
  createdAt: string;
}

interface SubmissionsState {
  submissions: Submission[];
}

const initialState: SubmissionsState = {
  submissions: [],
};

const submissionsSlice = createSlice({
  name: 'submissions',
  initialState,
  reducers: {
    addSubmission: (state, action: PayloadAction<Omit<Submission, 'id' | 'createdAt'>>) => {
      const newSubmission: Submission = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      state.submissions.push(newSubmission);
    },
  },
});

export const { addSubmission } = submissionsSlice.actions;
export default submissionsSlice.reducer;