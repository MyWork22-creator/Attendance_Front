import React, { useState,useRef } from "react";
import DashboardLayout from "../../examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "../../examples/Navbars/DashboardNavbar";
import { NavLink,useLocation  } from "react-router-dom";
import { Box, Paper, Grid2, Typography,TextField ,MenuItem ,Button} from "@mui/material";
import Iconify from "../../components/iconify";
import EmpList from "./data/EmpList";
import KAinput from "../../components/KAinput";
const Brand = ["All", "Branch1", "Branch2", "Branch3"];
const Department = ["All", "Department1", "Department2", "Department3"];
const Position = ["All", "Position1", "Position2", "Position3"];


const EmployeeDB = ({route,active, subMenu = []}) => {
  const location = useLocation();

  const [selectBrand, Setbranch] = useState("All");
  const [seledepartment, Setemployee] = useState("All");
  const [selectPosition, Setposition] = useState("All");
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
      <DashboardNavbar />
      <Box sx={{ p: 2, marginTop: 1 ,width:"100%"}}>
        {/* break gram */}
        <Box sx={{ cursor: "pointer", display: "flex" }}>
          <Typography
            component={NavLink}
            to={"/dashboard"}
            sx={{ color: "gray" }}
          >
            Home /
          </Typography>
          <Typography marginLeft={1} fontWeight={"bold"}> Employee</Typography>
        </Box>
        <Grid2 container spacing={2} sx={{marginTop:2}}>
          <Grid2 size={{lg:4,md:6,sm:6,xs:12}}  sx={{mt:{xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Branch<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField
              select
              sx={KAinput.filter}
              value={selectBrand} // ✅ Default value is "All"
              onChange={(e) => Setbranch(e.target.value)} // ✅ Now updates state correctly
            >
              {Brand.map((branch) => (
                <MenuItem key={branch} value={branch}>
                  {branch}
                </MenuItem>
              ))}
            </TextField>
          </Grid2>
          <Grid2 size={{lg:4,md:6,sm:6,xs:12}}  sx={{mt:{xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Department<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField
              select
              sx={KAinput.filter}
              value={seledepartment} // ✅ Default value is "All"
              onChange={(e) => Setemployee(e.target.value)} // ✅ Now updates state correctly
            >
              {Department.map((departments) => (
                <MenuItem key={departments} value={departments}>
                  {departments}
                </MenuItem>
              ))}
            </TextField>
          </Grid2>
          <Grid2 size={{lg:4,md:6,sm:6,xs:12}} sx={{mt:{sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Position<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField
              select
              sx={KAinput.filter}
              value={selectPosition} // ✅ Default value is "All"
              onChange={(e) => Setposition(e.target.value)} // ✅ Now updates state correctly
            >
              {Position.map((positions) => (
                <MenuItem key={positions} value={positions}>
                  {positions}
                </MenuItem>
              ))}
            </TextField>
          </Grid2>
          <Grid2 size={{lg:8,md:6,sm:12,xs:12}} marginTop={2}>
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
                        Setbranch("All");
                        Setemployee("All");
                        Setposition("All");
                        setSearch("");
                        }}> 
                        <Iconify icon="material-symbols:cancel" width={20}/>
                        <Typography sx={{marginLeft:1}}>Clear</Typography>
                    </Button>
                </Grid2>
                <Grid2 size={4} sx={{display:"flex",justifyContent:"end"}}>
                    <Button 
                        sx={{color:"white",bgcolor:"#1340D1"}} component={NavLink} to="/employee-list/add"  > 
                        <Iconify icon="material-symbols:add" width={20}/>
                        <Typography sx={{marginLeft:1}}>ADD</Typography>
                    </Button>
                </Grid2>
              </Grid2>
            </Box>
            <Box ref={printRef}>
                <EmpList/>
            </Box>
          </Grid2>
        </Grid2>
      </Box>
    </DashboardLayout>
  );
};

export default EmployeeDB;
