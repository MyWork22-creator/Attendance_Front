import React from 'react'
import DashboardNavbar from '../examples/Navbars/DashboardNavbar'
import DashboardLayout from '../examples/LayoutContainers/DashboardLayout'
import { Box } from '@mui/material'
const Home = () => {
  return (
    <DashboardLayout>
     <DashboardNavbar/>
      <Box sx={{p:2, color:"white"}}>
        hello
      </Box>
    </DashboardLayout>
  )
}

export default Home
