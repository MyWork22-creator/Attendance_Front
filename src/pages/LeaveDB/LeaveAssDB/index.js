import React ,{useRef, useState} from 'react'
import DashboardLayout from '../../../examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from '../../../examples/Navbars/DashboardNavbar'
import Iconify from '../../../components/iconify'
import { NavLink } from 'react-router-dom'
import KAinput from '../../../components/KAinput'
import ListData from './ListData'
import { Box,Typography,Grid2,TextField,Button, MenuItem } from '@mui/material'

const LeaveAssDB = () => {
  
  const printRef = useRef();
  const handlePrinte = () =>{
    const printContent = printRef.current.innerHTML;
    const originalContent = document.body.innerHTML;
    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();

  }
  return (
    <DashboardLayout>
      <DashboardNavbar/>
      <Box sx={{p:2 , marginTop:1, width:"100%"}}>
        <Box sx={{ cursor: "pointer", display: "flex" }}>
          <Typography
            component={NavLink}
            to={"/dashboard"}
            sx={{ color: "gray" }}
          >
            Home /
          </Typography>
          <Typography marginLeft={1} fontWeight={"bold"}>
            Leave Assign
          </Typography>
        </Box>
        <Grid2 container spacing={2} marginTop={2}> 
          <Grid2 size={{lg:3,md:3, sm:4,xs:6}} marginTop={2}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Branch<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField
              select
              //placeholder="Enter Name for search ..."
              sx={KAinput.filter}
                      
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Branch1">Branch1</MenuItem>
              <MenuItem value="Branch2">Branch2</MenuItem>
            </TextField>
          </Grid2>
          <Grid2 size={{lg:3,md:3, sm:4,xs:6}} marginTop={2}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Department<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField
              select
              //placeholder="Enter Name for search ..."
              sx={KAinput.filter}
                      
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Department1">Department1</MenuItem>
              <MenuItem value="Department2">Department2</MenuItem>
            </TextField>
          </Grid2>
          <Grid2 size={{lg:3,md:3, sm:4,xs:6}} marginTop={2}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Position<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField
              select
              //placeholder="Enter Name for search ..."
              sx={KAinput.filter}
                      
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Position1">Position1</MenuItem>
              <MenuItem value="Position2">Position2</MenuItem>
            </TextField>
          </Grid2>
          <Grid2 size={{lg:3,md:3, sm:4,xs:6}} marginTop={2}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Group Leave Type<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField
              select
              //placeholder="Enter Name for search ..."
              sx={KAinput.filter}
                      
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Day off">Day off</MenuItem>
              <MenuItem value="Spacial Day">Spacial Day</MenuItem>
            </TextField>
          </Grid2>
              <Grid2 size={12} marginTop={2}>
                  <Box p={2}>
                      <Grid2 container spacing={2}>
                          <Grid2 size={8} sx={{justifyContent:"start"}}>
                          <Button onClick={handlePrinte}>
                              <Iconify icon="material-symbols:print" width={20}/>
                              <Typography sx={{marginLeft:1}}>Printer</Typography>
                          </Button>
                          <Button sx={{color:"#f3626a"}}  onClick={() => {
                              
                          }}> 
                              <Iconify icon="material-symbols:cancel" width={20}/>
                              <Typography sx={{marginLeft:1}}>Clear</Typography>
                          </Button>
                          </Grid2>
                          <Grid2 size={4} sx={{display:"flex",justifyContent:"end"}}>
                              <Button 
                                  sx={{color:"white",bgcolor:"#1340D1"}} component={NavLink} to="/leave-assign/add"  > 
                                  <Iconify icon="material-symbols:add" width={20}/>
                                  <Typography sx={{marginLeft:1}}>Assigns</Typography>
                              </Button>
                          </Grid2>
                      </Grid2>
                  </Box>
                  <Box ref={printRef}>
                      <ListData/>
                  </Box>
              </Grid2>
          </Grid2>
      </Box>
    </DashboardLayout>
  )
}

export default LeaveAssDB
