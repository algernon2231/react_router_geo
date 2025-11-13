import { createSlice } from "@reduxjs/toolkit";
export const counterSlice = createSlice({
     name: 'counter',
     initialState: {
        value: 0
     },
     reducers: {
        inc: state => { state.value +=1 },
        dec: state => { state.value -=1 },
        incByAmount : (state, action) => {
            state.value += action.payload
        }

     }
})


export const { inc, dec ,incByAmount }  = counterSlice.actions
export default counterSlice.reducer 
