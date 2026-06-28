import {createSlice} from "@reduxjs/toolkit"
const initialState={
listUsers:
[{id:"329338792",name:"Margalit",code:"123"},
    {id:"329338333",name:"Hana",code:"666"},
    {id:"329334444",name:"Shira",code:"345"}
],cur: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : "not connect"
}

export const Sliceuser=createSlice(
    {
    name:'users'
    ,initialState, 
    reducers: {
       addUser:(state,action)=>{
        state.listUsers.push(action.payload)
       },
       changeuser:(state,action)=>{
         state.cur=action.payload
       }
    }}
   )
  export const {addUser,changeuser}=Sliceuser.actions
   export default Sliceuser.reducer