import axios from 'axios'
import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'

const Fpwd = () => {
    let [f,setF]=useState(0)
    let [msg,setMsg]=useState("")
    let navigate=useNavigate()
    let [data,setData]=useState({"_id":"","pwd":"","otp":""})
       let fun=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
    }
    let snedotp=()=>{
        axios.get(`https://taskmngbkend.onrender.com/sendotp/${data._id}`).then((res)=>{
            setMsg(res.data.msg)
            if(res.data.msg=="otp sent")
            {
                setF(1)
            }
        })

    }
    let veryfyotp=()=>{
      axios.get(`https://taskmngbkend.onrender.com/votp/${data._id}/${data.otp}`).then((res)=>{
        if(res.data.msg=="otpvalid")
        {
          setF(2)
          setMsg("")
        }
        else{
          setMsg(res.data.msg)
        }
      })

    }
    let updpwd=()=>{
      axios.put("https://taskmngbkend.onrender.com/pwdreset",data).then((res)=>{
        if(res.data.msg=="pwd reset done")
        {
          navigate("/")
        }
        else{
          setMsg(res.data.msg)
        }
      })

    }
  return (
    <div className='form'>
        <div style={{"color":"orangered"}}>{msg}</div>
      {f==0&&  <>
        <input type='text' placeholder='Enter Email' onChange={fun} name='_id' />
    <button onClick={snedotp}>sned Otp</button>
        </>}

          {f==1&&  <>
        <input type='text' placeholder='Enter OTP' onChange={fun} name='otp' />
    <button onClick={veryfyotp}>Verify Otp</button>
        </>}

          {f==2&&  <>
        <input type='password' placeholder='Enter new password' onChange={fun} name='pwd' />
    <button onClick={updpwd}>Updatepassword</button>
        </>}
    </div>
  )
}

export default Fpwd