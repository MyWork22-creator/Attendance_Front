import React,{useState} from 'react'
import DashboardLayout from '../../examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from '../../examples/Navbars/DashboardNavbar'
import { Box, Grid2, TextField, Typography,MenuItem ,Button ,Select,Avatar, Grid} from '@mui/material'
import { NavLink } from 'react-router'
import KAinput from '../../components/KAinput'
import Iconify from '../../components/iconify'
const AddUser = () => {
  const [personName, setPersonName] = React.useState([]);
   const [image, setImage] = useState(null);
  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };
  return (
    <DashboardLayout>
        <DashboardNavbar/>
        <Box sx={{p:2	,marginTop:1}}>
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
                    <Typography marginLeft={1} fontWeight={"bold"}> User Add</Typography>
                    </Box>
                </Grid2>
                
                <Grid2 size={{lg:6,md:6,sm:6,xs:12}} sx={{display:"flex",justifyContent:{lg:"end",md:"end",sm:"end",xs:"start"}}}>
                    <Box sx={{marginTop:2,marginBottom:2,px:1}}>
                        <Button 
                            sx={{color:"#1340D1",border:"1px solid #1340D1"}} component={NavLink} to="/employee-list"  > 
                            <Iconify icon="material-symbols:add" width={20}/>
                            <Typography sx={{marginLeft:1}}>ADD</Typography>
                        </Button>
                        <Button 
                            sx={{color:"#f3626a",border:"1px solid #f3626a",marginLeft:2}} component={NavLink} to="/employee-list"  > 
                            <Iconify icon="material-symbols:cancel" width={20}/>
                            <Typography sx={{marginLeft:1}}>Clear</Typography>
                        </Button>
                    </Box>
                </Grid2>
            </Grid2>
            <Grid2 size={12}>
              <Box sx={{display:"flex", alignItems:"center",bgcolor:"#6d9f33 ",color:"white" ,padding:"5px"}}>
                <Iconify icon={"material-symbols:person"} width={25}/>
                <Typography sx={{fontSize:"20px",marginLeft:1}}>
                  User Details
                </Typography>
              </Box>
            </Grid2>
            <Grid2 container spacing={2}>
                <Grid2 size={{lg:8,md:8,xs:12}} sx={{marginTop:2}}>
                    <Grid2 container spacing={2} padding={1}>
                        <Grid2 size={{lg:6,md:6,sm:6,xs:6}}>
                            <Typography
                                variant="h6"
                                sx={{ fontSize: "15px", fontWeight: "bold" }}
                            >
                                User Name<span className=" text-red-900 , ml-2 ">*</span>
                            </Typography>
                            <TextField
                                placeholder="Enter First Name..."
                                sx={KAinput.filter}
              
                            />
                        </Grid2>
                        <Grid2 size={{lg:6,md:6,sm:6,xs:6}} >
                            <Typography
                                variant="h6"
                                sx={{ fontSize: "15px", fontWeight: "bold" }}
                            >
                                Email<span className=" text-red-900 , ml-2 ">*</span>
                            </Typography>
                            <TextField
                                type='email'
                                placeholder="Enter Email..."
                                sx={KAinput.filter}
                            />
                        </Grid2>
                        <Grid2 size={{lg:6,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
                            <Typography
                                variant="h6"
                                sx={{ fontSize: "15px", fontWeight: "bold" }}
                            >
                                Password<span className=" text-red-900 , ml-2 ">*</span>
                            </Typography>
                            <TextField
                                type='password'
                                placeholder="Enter password..."
                                sx={KAinput.filter}
                            />
                        </Grid2>
                        <Grid2 size={{lg:6,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
                            <Typography
                                variant="h6"
                                sx={{ fontSize: "15px", fontWeight: "bold" }}
                            >
                                Role<span className=" text-red-900 , ml-2 ">*</span>
                            </Typography>
                            <Select 
                                select
                                //placeholder="Enter Nick Name..."
                                sx={KAinput.select}
                                multiple
                                value={personName}
                                onChange={handleChange}
                                //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                            >
                                <MenuItem value="Admin">Admin</MenuItem>
                                <MenuItem value="HR">HR</MenuItem>
                                <MenuItem value="Other">Other</MenuItem>
                            </Select>
                        </Grid2>
                    </Grid2>
                </Grid2>
                <Grid2 size={{lg:4,md:4,xs:12}}>
                    <Grid2 container spacing={2}>
                        <Grid2 size={{lg:6,md:9,sm:4,xs:7}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
                            <Typography
                                variant="h6"
                                sx={{ fontSize: "15px", fontWeight: "bold" }}
                            >
                                Profile Photo<span className=" text-red-900 , ml-2 ">*</span>
                            </Typography>
                            <Box sx={{
               
                                height: 251,
                                border: "2px dashed #ccc",
                                borderRadius: "10px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexDirection: "column",
                                position: "relative",
                                overflow: "hidden",
                                cursor: "pointer",
                                bgcolor: "#f4f4f4",
                                "&:hover": { borderColor: "#999" },
                                }}  onClick={() => document.getElementById("profileInput").click()}>
                                {image ? (
                                    <Avatar
                                        src={image}
                                        sx={{ width: "100%", height: "100%", borderRadius: "10px" }}
                                    />
                                ) : (
                        
                                    <Typography variant="body2" color="#dbdada">
                                        <Iconify icon="material-symbols:account-circle" width={100} sx={{color:"gray"}} />
                                    </Typography>
                                )}
                                <TextField
                                    type="file"
                                    inputProps={{ accept: "image/*" }}
                                    id="profileInput"
                                    sx={{ display: "none" }}
                                    onChange={handleImageUpload}
                                />
                            </Box>
                        </Grid2>
                    </Grid2>
                </Grid2>
            </Grid2>
        </Box>
    </DashboardLayout>
  )
}

export default AddUser
