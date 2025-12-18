import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Ct from './Ct'
import Avatar from '@mui/material/Avatar';
import { deepOrange } from '@mui/material/colors';

const Nav = () => {
  let obj=useContext(Ct)
  return (
    <div className='nav'>
     { obj.state.token==""&& <Link to="/">Login</Link>}
      { obj.state.token==""&& <Link to="/addemp">Register</Link>}
       {obj.state.role=="admin"&&<Link to="/adminhome">Home</Link>}
       { obj.state.role=='admin'&& <Link to="/addtask">AddTask</Link>}
        {  obj.state.role=="emp"&& <Link to="/home">Home</Link>}
      
       {obj.state.token!=""&& <Link to="/logout">Logout</Link>}
       {obj.state.name!=""&& <Avatar sx={{ bgcolor: deepOrange[500], width: 24, height: 24 }}>{obj.state.name.charAt(0).toUpperCase()}</Avatar>}

    </div>
  )
}

export default Nav