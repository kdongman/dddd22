import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserSettings } from "@/types/settings";

const initialState: UserSettings = {
  theme: "light",
  lang: "ko",
};

export const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
    setLanguage: (state, action: PayloadAction<UserSettings["lang"]>) => {
      state.lang = action.payload;
    },
  },
});

export const { toggleTheme, setLanguage } = settingsSlice.actions;
export default settingsSlice.reducer;
