import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Nav from './components/Nav'
import Login from './components/Login'
import AddEmp from './components/AddEmp'
import Addtask from './components/Addtask'
import Home from './components/Home'
import Adminhome from './components/Adminhome'
import Logout from './components/Logout'
import './App.css'
import { useState } from 'react'
import Ct from './components/Ct'
import Fpwd from './components/Fpwd'

const App = () => {
  let [state,setState]=useState({"token":"","name":"","role":"","_id":""})
  let stateUpd=(sobj)=>{
      setState({...state,...sobj})
  }
  let obj={"state":state,"stateUpd":stateUpd}
  return (
    <BrowserRouter>
    <Ct.Provider value={obj}>
    <Nav/>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/addemp' element={<AddEmp/>}/>
      <Route path='/addtask' element={<Addtask/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/adminhome' element={<Adminhome/>}/>
      <Route path='/logout' element={<Logout/>}/>
      <Route path='/fpwd' element={<Fpwd/>}/>
    </Routes>
    </Ct.Provider>
    </BrowserRouter>
  )
}

export default App