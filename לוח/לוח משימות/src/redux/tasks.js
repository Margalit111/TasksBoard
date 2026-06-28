import {configureStore} from "@reduxjs/toolkit"
import {createSlice} from "@reduxjs/toolkit"
const initialState={
    tasks:
    [{code:1,adj:"shopping",kindCode:"333",color:"aqua",id:"329338792",date:"18/02/26"},
        {code:2,adj:"washing dishes",kindCode:"666",color:"lightblue",id:"329334444",date:"19/02/26"},
        {code:3,adj:"sleep",kindCode:"333",color:"aqua",id:"329338792",date:"22/02/26"},
        {code:4,adj:"project",kindCode:"999",color:"turquoise",id:"329338333",date:"28/02/26"}
    ]
}
export const Sliceuser=createSlice(
    {
    name:'tasks'
    ,initialState, 
    reducers: {
       addTask:(state,action)=>{
        state.tasks.push(action.payload)
       }
    }}
   )
  export const {addTask}=Sliceuser.actions
   export default Sliceuser.reducer
   