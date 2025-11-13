import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './counterSlice'
import atmReducer from './atmSlice'

export default configureStore({
    reducer: {
        counter: counterReducer,
        atm: atmReducer
    }
})