
import React ,{useState,useRef} from 'react'
import DashboardLayout from '../../examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from '../../examples/Navbars/DashboardNavbar'
import { Box,Typography,Grid2,TextField,Button, MenuItem } from '@mui/material'
import { NavLink } from 'react-router'
import KAinput from '../../components/KAinput'
import Iconify from '../../components/iconify'
import ListAchtive from './ListAchtive'
const AttendaceActiveDB = () => {
   const [search , setSearch] = useState(""); 
    const printRef = useRef();
    const handlePrinte = () => {
      const printContent = printRef.current.innerHTML;
      const originalContent = document.body.innerHTML;
                  
      document.body.innerHTML = printContent;
      window.print();
      document.body.innerHTML = originalContent;
      window.location.reload(); // Reload to restore the page
    }
  return (
    <DashboardLayout>
      <DashboardNavbar/>
      <Box sx={{ p: 2, marginTop: 1 ,width:"100%"}}>
            <Box sx={{ cursor: "pointer", display: "flex" }}>
                <Typography
                    component={NavLink}
                    to={"/dashboard"}
                    sx={{ color: "gray" }}
                >
                    Home /
                </Typography>
                <Typography marginLeft={1} fontWeight={"bold"}> Attebdance Achtive</Typography>
            </Box>
            <Grid2 container spacing={2} marginTop={2}> 
                <Grid2 size={{lg:4,md:4,sm:6,xs:6}} >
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
                        value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="Branch1">Branch1</MenuItem>
                        <MenuItem value="Branch2">Branch2</MenuItem>
                    </TextField>
                </Grid2>
                <Grid2 size={{lg:4,md:4,sm:6,xs:6}} >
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
                        value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="Department1">Department1</MenuItem>
                        <MenuItem value="Department2">Department2</MenuItem>
                    </TextField>
                </Grid2>
                <Grid2 size={{lg:4,md:4,sm:6,xs:6}} sx={{mt:{lg:0,md:0,sm:2,xs:2}}}>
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
                        value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="Position1">Position1</MenuItem>
                        <MenuItem value="Position2">Position2</MenuItem>
                    </TextField>
                </Grid2>
                <Grid2 size={{lg:4,md:4,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
                    <Typography
                        variant="h6"
                        sx={{ fontSize: "15px", fontWeight: "bold" }}
                    >
                       Filter Date<span className=" text-red-900 , ml-2 ">*</span>
                    </Typography>
                    <Box sx={{display:'flex', gap:2}}>
                        <TextField
                            type='date'
                            //placeholder="Enter Name for search ..."
                        sx={KAinput.filter}
                        //value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    />
                        <TextField
                            type='date'
                            //placeholder="Enter Name for search ..."
                            sx={KAinput.filter}
                            //value={"All"} // ✅ Default value is "All"
                        //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                    />
                    </Box>
                </Grid2>
                <Grid2 size={{lg:8,md:8,sm:12,xs:12}} marginTop={2}>
                    <Typography
                        variant="h6"
                        sx={{ fontSize: "15px", fontWeight: "bold" }}
                    >
                        Search<span className=" text-red-900 , ml-2 ">*</span>
                    </Typography>
                    <TextField
                        placeholder="Enter Name for search ..."
                        sx={KAinput.filter}
                        value={search} // ✅ Default value is "All"
                        onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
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
                                setSearch("");
                            }}> 
                                <Iconify icon="material-symbols:cancel" width={20}/>
                                <Typography sx={{marginLeft:1}}>Clear</Typography>
                            </Button>
                            </Grid2>
                            <Grid2 size={4} sx={{display:"flex",justifyContent:"end"}}>
                                {/* <Button 
                                    sx={{color:"white",bgcolor:"#1340D1"}} component={NavLink} to="/work-schedule/add"  > 
                                    <Iconify icon="material-symbols:add" width={20}/>
                                    <Typography sx={{marginLeft:1}}>ADD</Typography>
                                </Button> */}
                            </Grid2>
                        </Grid2>
                    </Box>
                    <Box ref={printRef}>
                        <ListAchtive/>
                    </Box>
                </Grid2>
            </Grid2>
        </Box>
    </DashboardLayout>
  )
}

export default AttendaceActiveDB
