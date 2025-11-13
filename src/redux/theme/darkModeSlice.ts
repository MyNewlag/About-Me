import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

type themeType = "dark" | "light"

type initialTheme ={theme:themeType}

const initialState :initialTheme  ={ theme:localStorage.getItem("theme")as themeType}

export const darkModeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
          setTheme:(state:initialTheme,action:PayloadAction<themeType>)=>{
            state.theme=action.payload
            localStorage.setItem("theme" , state.theme)
        }
  }
})

const darkModeReducer= darkModeSlice.reducer
export default darkModeReducer
export const {setTheme}=darkModeSlice.actions
