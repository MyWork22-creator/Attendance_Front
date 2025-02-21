import React from 'react'
import DashboardNavbar from '../../examples/Navbars/DashboardNavbar'
import DashboardLayout from '../../examples/LayoutContainers/DashboardLayout'
import ChardAep from './components/ChardAep'
import { NavLink } from 'react-router-dom';
import { Box,Typography } from '@mui/material'
import ListAttendance from './components/ListAttendance';
const MainDashord = () => {
  return (
    <DashboardLayout>
      <DashboardNavbar/>
      <Box sx={{p:2 , color:"Black" }}>
        <Typography component={NavLink} variant='h6' sx={{ fontWeight: "bold" }} to={"/dashboard"}>
          Dashboard
        </Typography>
        <Box marginTop={2}>
          <ChardAep/>
        </Box>
        <Box marginTop={3}>
          <ListAttendance/>
        </Box>
      </Box>
    </DashboardLayout>
  )
}

export default MainDashord
