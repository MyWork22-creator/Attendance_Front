

import React, {useState,useRef} from 'react'
import DashboardLayout from '../../examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from '../../examples/Navbars/DashboardNavbar'
import { Box,Grid2,Typography,TextField ,Button} from '@mui/material'
import KAinput from '../../components/KAinput'
import { NavLink } from 'react-router'
import Iconify from '../../components/iconify'
import ListData from './ListData'
const UseDB = () => {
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
        <Box sx={{p:2,marginTop:1}}>
          <Box sx={{ cursor: "pointer", display: "flex" }}>
            <Typography
              component={NavLink}
              to={"/dashboard"}
              sx={{ color: "gray" }}
            >
              Home /
            </Typography>
            <Typography marginLeft={1} fontWeight={"bold"}>
              Users
            </Typography>
          </Box>
          <Grid2 container spacing={2}>
            <Grid2 size={12} marginTop={2}>
              <Typography
                variant="h6"
                sx={{ fontSize: "15px", fontWeight: "bold" }}
                >
                Search<span className=" text-red-900 , ml-2 ">*</span>
              </Typography>
              <TextField
                placeholder="Enter Name for search ..."
                sx={KAinput.filter}         
              />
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
                                  sx={{color:"white",bgcolor:"#1340D1"}} component={NavLink} to="/use/add"  > 
                                  <Iconify icon="material-symbols:add" width={20}/>
                                  <Typography sx={{marginLeft:1}}>Add user</Typography>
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

export default UseDB
