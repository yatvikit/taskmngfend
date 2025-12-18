import axios from 'axios'
import {useState} from 'react'

const AddEmp = () => {
   let [data,setData]=useState({"_id":"","pwd":"","name":"","dept":""})
  let [msg,setMsg]=useState("")
   let fun=(e)=>{
 setData({...data,[e.target.name]:e.target.value})
  }
  let add=()=>{
    axios.post("https://taskmngbkend.onrender.com/reg",data).then((res)=>{
      setMsg(res.data.msg)
      if(res.data.msg=="emp record added")
      {
 setData({"_id":"","pwd":"","name":"","dept":""})
      }
     
    })

  }
  return (
     <div className='form'>
        <h1 style={{"color":"red"}}>{msg}</h1>
        <input type='text' placeholder='Enter E-mail' onChange={fun} value={data._id} name="_id"/>
        <input type='password' placeholder='Enter password' onChange={fun} value={data.pwd} name="pwd"/>
        <input type='text' placeholder='Enter name' name='name' onChange={fun} value={data.name}/>
        <select value={data.dept} name='dept' onChange={fun}>
          <option value="" disabled>---select---</option>
          <option value="IT">IT</option>
           <option value="HR">HR</option>
            <option value="AC">Ac</option>
            <option value="ST">Testing</option>
        </select>
        <button onClick={add}>Addemp</button>

    </div>
  )
}

export default AddEmp