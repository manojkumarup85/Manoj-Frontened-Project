import { createSlice } from '@reduxjs/toolkit'

const initialState ={
    value: []
}

export const wishlistSlice= createSlice({
    name:"wishlist",
    initialState,
    reducers:{
        addTowish(state,action){
            let hotelExists=state.value.find((el)=>el.id==action.payload.id);
            if(hotelExists){
                return state;
            }
            else{
            state.value.push(action.payload)
            }

        },
          removeFromwish(state,action){
            return state.filter((el)=>{return el.id!==action.payload})
        }
    }

})

// Action cretors are generated for each case reducer function
export const { addTowish,removeFromwish } = wishlistSlice.actions

export default wishlistSlice.reducer