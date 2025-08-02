import { createSlice } from "@reduxjs/toolkit";


const initialState = () => {
    // amount: 523
    const stored = localStorage.getItem("bankAmount");
    return {
        amount: stored ? Number(stored) : ""
    };
};

const bankSlice = createSlice({
    name: 'bank',
    initialState,
    reducers: {
        deposit: (state, action) => {
            console.log(state.amount)
            state.amount = state.amount + action.payload;
            localStorage.setItem("bankAmount", state.amount);
        },
        withdraw: (state, action) => {
            console.log(action.payload)
            if (state.amount >= action.payload) {
                state.amount = state.amount - action.payload;
                localStorage.setItem("bankAmount", state.amount);
            } else {
                alert('insufficient balance')
            }
        },
    }
})

console.log(bankSlice)

export const { deposit, withdraw } = bankSlice.actions;

export default bankSlice.reducer;