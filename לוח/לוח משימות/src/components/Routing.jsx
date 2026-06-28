import { AddTask } from "./AddTask"
import { LogIn } from "./LogIn"
import { MainBar } from "./MainBar"
import { SignIn } from "./SignIn"
import { TaskList } from "./TaskList"
import { TasksAsDictionary } from "./TasksAsDictinary"
import { Routes, Route } from 'react-router-dom';
import { useSelector } from "react-redux";



export const Routing=()=>{
    let nameuser=useSelector(x=>x.u.cur)
    return <div>
        <nav>
       <Routes>
      <Route path='LogIn' element={<LogIn></LogIn>}> </Route>
        <Route path='SignIn' element={<SignIn></SignIn>}> </Route>
        <Route path='MainBar' element={<MainBar></MainBar>}> </Route>
        <Route path='AddTask' element={<AddTask></AddTask>}> </Route>
        <Route path='TaskList' element={<TaskList></TaskList>}> </Route>
        <Route path='TasksAsDictionary' element={<TasksAsDictionary></TasksAsDictionary>}> </Route>
      </Routes>
        </nav>
    </div>
}