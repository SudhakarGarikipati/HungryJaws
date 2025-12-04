import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
    name:"cart",
    initialState:{
        items:[]
    },
    reducers:{
        addItem: (state, action) =>{
            state.items.push(action.payload);
        },
        removeItem:(state, action) =>{
            var name = action.payload.name;
            state.items.removeItem(t=>t.name === name)
        },
        clearItems: (state) => {
            state.items.length = 0;
        }
    }
});

// Action creators are generated for each case reducer function
export const { addItem, removeItem, clearItems } = cartSlice.actions

export default cartSlice.reducer