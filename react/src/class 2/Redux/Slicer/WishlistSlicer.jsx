import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: []
}

export const WishlistSlice = createSlice({
  name:"wishlist",
  initialState,
  reducers:{
     addToWish(state,action){
      let hotelExists=state.value.find((el)=>el.id===action.payload.id);
      if(hotelExists){
        return state;
      }
      else{
      state.value.push(action.payload)
      }

     },
     removeFromWish(state,action){
      return state.filter((el)=>{return el.id!==action.payload})
     }
    }
})
  

// Action creators are generated for each case reducer function
export const { addToWish,removeFromWish} = WishlistSlice.actions

export default WishlistSlice.reducer