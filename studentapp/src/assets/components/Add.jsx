import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { useLocation, useNavigate, useNavigation } from 'react-router-dom'

const Add = () => {
  var Navigate=useNavigate()
  var location = useLocation()
  console.log(location.state)
  var[student,setStudent] = useState({
    Name:"",
    Age:"",
    Department:"",
    Mark:""
  })
  const submithandler = () => {
    console.log()
    if(location.state !== null){
      //update
      axios.put("http://localhost:3004/update/"+location.state.val._id,student).then((res)=>{
        console.log(res.data)
        alert(res.data)
        Navigate("/view")
      })}
  else {
    axios.post("http://localhost:3004/add",student).then((res)=>{
      console.log(res.data)
      alert(res.data)
      Navigate("/view")
    })
  }
  }
 
  const handleAdd = () => {
  axios.post("http://localhost:3004/add",student).then((res)=>{
    console.log(res.data)
    alert(res.data)
    Navigate("/view")
  })}
  const HandleInput = (e) => {
    console.log(student)  
    setStudent({...student,[e.target.name]:e.target.value})

  }
  if(location.state !== null){
    useEffect(()=>{
      setStudent({...student,Name:location.state.val.Name,Age:location.state.val.Age,
        Department:location.state.val.Department,
        Mark:location.state.val.Mark,
      })
    },[])
  }
  return (
    <div><br /><br />
        <TextField label="Name" variant="outlined" 
        name='Name' value={student.Name} onChange={HandleInput}/><br /><br />
        <TextField label="Age" variant="outlined" 
        name='Age' value={student.Age} onChange={HandleInput}/><br /><br />
        <TextField label="Department" variant="outlined" 
        name='Department' value={student.Department} onChange={HandleInput}/><br /><br />
        <TextField label="Mark" variant="outlined" 
        name='Mark' value={student.Mark} onChange={HandleInput}/><br /><br />
        <Button variant='contained' color='primary' onClick={submithandler}>Add</Button>
        
    </div>
  )
}

export default Add