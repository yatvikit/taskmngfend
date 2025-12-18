import React, { useContext, useEffect } from 'react'
import Ct from './Ct'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'

const Home = () => {
  let obj=useContext(Ct)
  let navigate=useNavigate()
  let [crtasks,setcrTasks]=useState([])
   let [pentasks,setpenTasks]=useState([])
    let [comtasks,setcomTasks]=useState([])
    let [f,setF]=useState(true)
  useEffect(()=>{
    if(obj.state.token=="")
    {
      navigate("/")
    }
    else{
      axios.get(`https://taskmngbkend.onrender.com/disp/${obj.state._id}`).then((res)=>{
        

if(res.data.length>0)
{
  setcrTasks(res.data.filter((obj)=>obj.status=="created"))
  setpenTasks(res.data.filter((obj)=>obj.status=="pending"))
  setcomTasks(res.data.filter((obj)=>obj.status=="completed"))

}
      })
    }

  },[f])
  let changeState=(tid,st)=>{
    axios.get(`https://taskmngbkend.onrender.com/updstatus/${tid}/${st}`).then(()=>{
setF(!f)
    })
  }
  return (
    <div>
    {crtasks.length>0&&<>  <h1>Tasks need to accept:</h1>
      <div className='con'>
        {
          crtasks.map((obj)=>{
           
            return(<div className='card'>
              <h1>{obj.title}</h1>
              <p>{obj.desc}</p>
              <button onClick={()=>changeState(obj._id,"pending")}>Accept</button>
              <button onClick={()=>changeState(obj._id,"rejected")}>Reject</button>
              </div>)
            
          })
        
        }

      </div></>}




{pentasks.length>0&&<><h1>Tasks in Pending:</h1>
      <div className='con'>
        {
          pentasks.map((obj)=>{
           
            return(<div className='card'>
              <h1>{obj.title}</h1>
              <p>{obj.desc}</p>
              <button onClick={()=>changeState(obj._id,"completed")}>completed</button>
              </div>)
            
          })
        
        }

      </div></>}


{comtasks.length>0&&<><h1>Tasks completed:</h1>
      <div className='con'>
        {
          comtasks.map((obj)=>{
            
            return(<div className='card'>
              <h1>{obj.title}</h1>
              <p>{obj.desc}</p>
            
              </div>)
           
          })
        
        }

      </div></>}

      {crtasks.length==0&&pentasks.length==0&&comtasks.length==0&&<h1>No Tasks To Display</h1>}


    </div>
  )
}

export default Home