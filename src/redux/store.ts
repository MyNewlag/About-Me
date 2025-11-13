import { configureStore } from "@reduxjs/toolkit";
import darkModeReducer from "./theme/darkModeSlice";


const store =configureStore({
    reducer:{
        darkMode:darkModeReducer
    }
    
})

export default store

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
