import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const View = () => {
    const navigate=useNavigate()
  var [data,setData] =useState([])
  axios.get("http://localhost:3004/view").then((res)=>{
    
    setData(res.data)
    console.log(res.data)
  })
  const handleDelete = (id) => {
    console.log(id)
    axios.delete(`http://localhost:3004/delete/`+id).then((res)=>{
        alert(res.data)
    })}
    const handleupdate = (val) => {
        console.log("data",val)
        navigate("/adder", {state:{val}})
    }
        
  
  return (
      <div>
        <TableContainer>
            <Table border="1">
                <TableHead>
                    
                    <TableRow>
                        <TableCell><strong>NAME</strong></TableCell>
                        <TableCell><strong>AGE</strong></TableCell>
                        <TableCell><strong>DEPARTMENT</strong></TableCell>
                        <TableCell><strong>MARK</strong></TableCell>
                    </TableRow>
                    {data.map((val) => {
                        return (
                            <TableRow>
                                <TableCell>{val.Name}</TableCell>
                                <TableCell>{val.Age}</TableCell>
                                <TableCell>{val.Department}</TableCell>
                                <TableCell>{val.Mark}</TableCell>
                                <Button variant='contained' color='error' onClick={()=>{handleDelete(val._id)}}>Delete</Button>
                                <Button variant='contained' color='primary' onClick={()=>{handleupdate(val)}}>Update</Button>
                    </TableRow>
                        )})}
                </TableHead>
            </Table>
        </TableContainer>
    </div>
  )
}

export default View
