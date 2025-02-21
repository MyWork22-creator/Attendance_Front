import React from 'react'
import { NavLink } from 'react-router'
import DashboardLayout from '../../examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from '../../examples/Navbars/DashboardNavbar'
import { Box,Grid2,Typography,TextField ,MenuItem,Button} from '@mui/material'
import KAinput from '../../components/KAinput'
import Iconify from '../../components/iconify'

const AddSchedule = () => {
  return (
    <DashboardLayout>
        <DashboardNavbar/>
        <Box sx={{p:2,marginTop:1}}>
        <Grid2 container spacing={2}>
          <Grid2 size={{lg:6,md:6,sm:6,xs:12}} sx={{justifyContent:"start"}}>
                <Box sx={{ cursor: "pointer", display: "flex" }}>
                    <Typography
                        component={NavLink}
                        to={"/dashboard"}
                        sx={{ color: "gray" }}
                    >
                        Home /
                    </Typography>
                    <Typography marginLeft={1} fontWeight={"bold"}>Work Schedule ADD</Typography>
                </Box>
          </Grid2>
          <Grid2 size={{lg:6,md:6,sm:6,xs:12}} sx={{display:"flex",justifyContent:{lg:"end",md:"end",sm:"end",xs:"start"}}}>
            <Box sx={{marginTop:2,marginBottom:2,px:1}}>
              <Button 
                sx={{color:"#1340D1",border:"1px solid #1340D1"}} component={NavLink} to="/work-schedule"  > 
                <Iconify icon="material-symbols:add" width={20}/>
                <Typography sx={{marginLeft:1}}>ADD</Typography>
                </Button>
              <Button 
                sx={{color:"#f3626a",border:"1px solid #f3626a",marginLeft:2}} component={NavLink} to="/work-schedule"  > 
                <Iconify icon="material-symbols:cancel" width={20}/>
                <Typography sx={{marginLeft:1}}>Clear</Typography>
              </Button>
            </Box>
          </Grid2>
        </Grid2>
            <Grid2 container spacing={2}>
                <Grid2 size={12}>
                    <Box sx={{display:"flex", alignItems:"center",bgcolor:"#6d9f33 ",color:"white" ,padding:"5px"}}>
                        <Iconify icon={"material-symbols:work-history"} width={25}/>
                        <Typography sx={{fontSize:"20px",marginLeft:1}}>
                            Schedule Information
                        </Typography>
                    </Box>
                </Grid2>
                <Grid2 size={{lg:6,md:6,sm:6,xs:12}}>
                    <Typography
                        variant="h6"
                        sx={{ fontSize: "15px", fontWeight: "bold" }}
                    >
                        Shift<span className=" text-red-900 , ml-2 ">*</span>
                    </Typography>
                    <TextField
                        select
                        //placeholder="Enter First Name..."
                        sx={KAinput.filter}
                        value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="Morning">Morning</MenuItem>
                        <MenuItem value="Evening">Evening</MenuItem>
                    </TextField>
                </Grid2>
                <Grid2 size={{lg:3,md:3,sm:3,xs:12}}>
                    <Typography
                        
                        variant="h6"
                        sx={{ fontSize: "15px", fontWeight: "bold" }}
                    >
                        Start Date<span className=" text-red-900 , ml-2 ">*</span>
                    </Typography>
                    <TextField
                        type="date"
                        //placeholder="Enter position Name..."
                        sx={KAinput.filter}
                        //value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    />                  
                </Grid2>
                <Grid2 size={{lg:3,md:3,sm:3,xs:12}}>
                    <Typography
                        
                        variant="h6"
                        sx={{ fontSize: "15px", fontWeight: "bold" }}
                    >
                        End Date<span className=" text-red-900 , ml-2 ">*</span>
                    </Typography>
                    <TextField
                        type="date"
                        //placeholder="Enter position Name..."
                        sx={KAinput.filter}
                        //value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    />                  
                </Grid2>
                
            </Grid2>
            <Grid2 container spacing={2} sx={{display:"flex",alignItems:"end" , justifyContent:"end" ,marginTop:3}}>
                <Grid2 size={{lg:3,md:3,sm:3,xs:12}} >
                <Typography
                        
                        variant="h6"
                        sx={{ fontSize: "15px", fontWeight: "bold" }}
                    >
                        Start Time<span className=" text-red-900 , ml-2 ">*</span>
                    </Typography>
                    <TextField
                        type="time"
                        //placeholder="Enter position Name..."
                        sx={KAinput.filter}
                        //value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    />                
                </Grid2>
                <Grid2 size={{lg:3,md:3,sm:3,xs:12}} >
                <Typography
                        
                        variant="h6"
                        sx={{ fontSize: "15px", fontWeight: "bold" }}
                    >
                        End Time<span className=" text-red-900 , ml-2 ">*</span>
                    </Typography>
                    <TextField
                        type="time"
                        //placeholder="Enter position Name..."
                        sx={KAinput.filter}
                        //value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    />                
                </Grid2>
            </Grid2>
        </Box>
    </DashboardLayout>
  )
}

export default AddSchedule
