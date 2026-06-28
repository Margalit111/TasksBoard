import {createSlice} from "@reduxjs/toolkit"
const initialState={
typesTasks:
[{kindCode:333,kindType:"Urgent",color:"aqua"},
    {kindCode:666,kindType:"Home",color:"lightblue"},
    {kindCode:999,kindType:"Job",color:"turquoise"}
]
}
export const SliceTypes=createSlice(
    {
    name:'typesTasks'
    ,initialState, 
    reducers: {
       addTypesTask:(state,action)=>{
        state.typesTasks.push(action.payload)
       }
    }}
   )
  export const {addTypesTask}=SliceTypes.actions
   export default SliceTypes.reducer