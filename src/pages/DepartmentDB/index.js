
import React ,{useState,useRef} from 'react'
import { NavLink } from 'react-router';
import DashboardLayout from "../../examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "../../examples/Navbars/DashboardNavbar";
import Iconify from '../../components/iconify';
import { Box ,Grid2,Typography,TextField,Button} from '@mui/material';
import KAinput from '../../components/KAinput';
import ListDpm from './ListDpm';
const DepartmentDB = () => {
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
    <>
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
                <Typography marginLeft={1} fontWeight={"bold"}> Departments</Typography>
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
                                <Button 
                                    sx={{color:"white",bgcolor:"#1340D1"}} component={NavLink} to="/department/add"  > 
                                    <Iconify icon="material-symbols:add" width={20}/>
                                    <Typography sx={{marginLeft:1}}>ADD</Typography>
                                </Button>
                            </Grid2>
                        </Grid2>
                    </Box>
                    <Box ref={printRef}>
                        <ListDpm/>
                    </Box>
                </Grid2>
            </Grid2>
        </Box> 
    </DashboardLayout>
    </>
  )
}

export default DepartmentDB
