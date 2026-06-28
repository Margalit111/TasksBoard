import {configureStore} from "@reduxjs/toolkit"
import tasks from "./tasks.js"
import typesTasks from "./typesTasks.js"
import users from "./users.js"




export const store = configureStore({
  reducer: {
    t:tasks,
   ty:typesTasks,
   u:users
  }
})
