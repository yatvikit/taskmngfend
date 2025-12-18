import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { useContext } from 'react'
import Ct from './Ct'
import { useNavigate } from 'react-router-dom'

const Addtask = () => {
  let [data,setData]=useState({"title":"","desc":"","dept":"","eid":""})
  let [emp,setEmp]=useState([])
  let [msg,setMsg]=useState("")
  let obj=useContext(Ct)
    let navigate=useNavigate()
    useEffect(()=>{
      if(obj.state.token=="")
      {
        navigate("/")
      }
  
    },[])
  let fun=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }
  let getemp=(e)=>{
   
    setData({...data,"dept":e.target.value,"eid":""})
    axios.get(`https://taskmngbkend.onrender.com/getemp/${e.target.value}`).then((res)=>{
      setEmp(res.data)
    })
  }
  let addtask=()=>{
    axios.post("https://taskmngbkend.onrender.com/addtask",data).then((res)=>{
      setMsg(res.data.msg)
      setData({"title":"","desc":"","dept":"","eid":""})
    })
  }
  return (
    <div className='form'>
      <div style={{"color":"blue"}}>{msg}</div>
      <input type='text' placeholder='Enter title' name="title" onChange={fun} value={data.title}/>
      <textarea rows={5} cols={6} value={data.desc} onChange={fun} name="desc"></textarea>
    <select onChange={getemp} name="dept" value={data.dept}>
      <option value="" disabled>---select dept---</option>
      <option value="IT">IT</option>
      <option value="HR">HR</option>
      <option value="AC">Accounts</option>
      <option value="ST">Testing</option>
    </select>
    <select value={data.eid} name="eid" onChange={fun}>
  <option value="" disabled>---select dept---</option>
  {
    emp.map((obj)=><option value={obj._id}>{obj._id}-{obj.name} </option>)
  }
    </select>
    <button onClick={addtask}>Addtask</button>


    </div>
  )
}

export default Addtask