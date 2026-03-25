import { configureStore } from "@reduxjs/toolkit";
import exerciseReducer from "./exerciseslice";

export const store = configureStore({

    reducer:{
        user:exerciseReducer,

    },
     devTools: true,
    
});