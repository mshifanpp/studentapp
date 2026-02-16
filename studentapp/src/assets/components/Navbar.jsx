import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <AppBar position='static' color='primary'>
        <Toolbar>
          <h1>Test</h1>
          <Link to="/adder">
          <Button color='inherit'>Add</Button>
          </Link>
          <Link to="/view">
          <Button color='inherit'>View</Button>
          </Link>
        </Toolbar>
      </AppBar>
      
    </div>
  )
}

export default Navbar
