import { configureStore } from "@reduxjs/toolkit";

import bankReducer from './slice/bankSlice'

const store = configureStore({
    reducer: {
        mybank: bankReducer
    }
})


export default store;