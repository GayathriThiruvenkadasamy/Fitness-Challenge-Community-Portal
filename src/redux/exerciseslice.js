import { createSlice } from "@reduxjs/toolkit"

const initialState = {
   data : []
}

const exerciseslice = createSlice({
    name : "user",
    initialState, 
    reducers:{
        setclient:(state,action)=>{
            state.data = action.payload;
        },
        addUser:(state,action)=>{
            state.data.push(action.payload );   
        },
    },
});


export const {setclient, addUser} = exerciseslice.actions;
export default exerciseslice.reducer;