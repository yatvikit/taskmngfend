import React, { useContext, useEffect, useState } from 'react'
import Ct from './Ct'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Adminhome = () => {
  let [data,setData]=useState([])
  let [f,setF]=useState(true)
  let obj=useContext(Ct)
  let navigate=useNavigate()
  useEffect(()=>{
    if(obj.state.token=="")
      {
        navigate("/")
      }
  else{
    axios.get("https://taskmngbkend.onrender.com/disp").then((res)=>{
  setData(res.data)
})

  }


  },[f])
  let del=(tid)=>{
    axios.delete(`https://taskmngbkend.onrender.com/del/${tid}`).then((res)=>{
      setF(!f)
    })
  }
  return (
    <div>
      {
        data.length>0&&<table border={1}>
          <tr>
            <th>SNO</th><th>Title</th>
            <th>Desc</th><th>Eid</th><th>Status</th>
          </tr>
          {
            data.map((obj,ind)=>{
              return(<tr>
                <td>{ind+1}</td>
                <td>{obj.title}</td>
                <td>{obj.desc}</td>
                <td>{obj.eid}</td>
                <td>{obj.status}</td>
                {obj.status=="rejected"&&<td><button onClick={()=>del(obj._id)}>Delete</button></td>}
              </tr>)
            })
          }

        </table>
      }
    </div>
  )
}

export default Adminhome