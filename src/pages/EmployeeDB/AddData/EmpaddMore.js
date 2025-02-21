
import React,{useState} from 'react'
import DashboardLayout from '../../../examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from '../../../examples/Navbars/DashboardNavbar'
import { Box, Grid2, TextField, Typography,MenuItem ,Avatar,ToggleButtonGroup,ToggleButton,Button} from '@mui/material'
import { NavLink } from 'react-router'
import KAinput from '../../../components/KAinput'
import Iconify from '../../../components/iconify'
const EmpaddMore = () => {
    const [image, setImage] = useState(null);
    const [selected, setSelected] = useState([]);
    //handle CHECK BOX
    const handleSelection = (event, newSelection) => {
      setSelected(newSelection);
    };
    //handle upload image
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
              <Typography marginLeft={1} fontWeight={"bold"}> Employee Add</Typography>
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
        
        <Box sx={{marginTop:2}}>
          <Grid2 container spacing={2} padding={1}>
            <Grid2 size={12}>
              <Box sx={{display:"flex", alignItems:"center",bgcolor:"#6d9f33 ",color:"white" ,padding:"5px"}}>
                <Iconify icon={"material-symbols:person"} width={25}/>
                <Typography sx={{fontSize:"20px",marginLeft:1}}>
                  Personal Details
                </Typography>
              </Box>
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              First Name<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField
              placeholder="Enter First Name..."
              sx={KAinput.filter}
              //value={search} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            />
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} >
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Last Name<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField
              placeholder="Enter Last Name..."
              sx={KAinput.filter}
              //value={search} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            />
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:0,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Gender<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
              select
              placeholder="Enter Nick Name..."
              sx={KAinput.filter}
              value={"Male"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            >
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Date Of Birth<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
              type='date'
              //placeholder="Enter Nick Name..."
              sx={KAinput.filter}
              //value={"Male"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            />     
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Place Of Birth<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
              //type='date'
              placeholder="Enter Place of birth..."
              sx={KAinput.filter}
              //value={"Male"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            />     
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Current residence<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
              //type='date'
              placeholder="Enter Current residence..."
              sx={KAinput.filter}
              //value={"Male"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            />     
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Martial status<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
              select
              placeholder="Enter Martial status..."
              sx={KAinput.filter}
              value={"Single"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            >
              <MenuItem value="Single">Single</MenuItem>
              <MenuItem value="Married">Married</MenuItem>
              <MenuItem value="Divorced">Divorced</MenuItem>
            </TextField>     
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Hire Date<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
              type='date'
              //placeholder="Enter Martial status..."
              sx={KAinput.filter}
              //value={"Single"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            />
           
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Date of exit<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
              type='date'
              //placeholder="Enter Martial status..."
              sx={KAinput.filter}
              //value={"Single"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            />
           
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Nationality<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
              select
              placeholder="Enter Martial status..."
              sx={KAinput.filter}
              value={"Khmer"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            >
              <MenuItem value="Khmer">Khmer</MenuItem>
              <MenuItem value="Thai">Thai</MenuItem>
              <MenuItem value="Vetnam">Vetnam</MenuItem>
            </TextField>     
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Email<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
             
              placeholder="Enter Email..."
              sx={KAinput.filter}
              //value={"Khmer"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            />
             
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Phone Number<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
             
              placeholder="+123456789..."
              sx={KAinput.filter}
              //value={"Khmer"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            />
             
            </Grid2>
            {/* grid handle image  */}
           
          </Grid2>
          <Grid2 container spacing={2} padding={1}>
            <Grid2 size={{lg:2,md:3,sm:4,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
              <Typography
                variant="h6"
                sx={{ fontSize: "15px", fontWeight: "bold" }}
              >
                Profile Photo<span className=" text-red-900 , ml-2 ">*</span>
              </Typography>
              <Box sx={{
                width: "100%",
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
            <Grid2 size={{lg:2,md:3,sm:4,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
              <Typography
                variant="h6"
                sx={{ fontSize: "15px", fontWeight: "bold" }}
              >
                Identity card<span className=" text-red-900 , ml-2 ">*</span>
              </Typography>
              <Box sx={{
                      width: "100%",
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
                        <Iconify icon="material-symbols:badge" width={100} sx={{color:"gray"}} />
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
            <Grid2 size={{lg:2,md:3,sm:4,xs:6}} sx={{mt:{lg:2,md:2,sm:2}}}>
              <Typography
                      variant="h6"
                      sx={{ fontSize: "15px", fontWeight: "bold" }}
                      >
                      Birth certificate<span className=" text-red-900 , ml-2 ">*</span>
              </Typography>
              <Box sx={{
                      width: "100%",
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
                         <Iconify icon="material-symbols:breaking-news-alt-1" width={100} sx={{color:"gray"}} />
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
          <Grid2 container spacing={2} padding={1} marginTop={2}>
            <Grid2 size={12}>
              <Box sx={{display:"flex", alignItems:"center",bgcolor:"#6d9f33 ",color:"white" ,padding:"5px"}}>
                <Iconify icon={"material-symbols:work"} width={25}/>
                <Typography sx={{fontSize:"20px",marginLeft:1}}>
                  Work Information
                </Typography>
              </Box>
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:0,md:2,sm:2,xs:2}}}>
            <Typography
              variant="h6"
              sx={{ fontSize: "15px", fontWeight: "bold" }}
            >
              Branch<span className=" text-red-900 , ml-2 ">*</span>
            </Typography>
            <TextField 
              select
              //placeholder="Enter Nick Name..."
              sx={KAinput.filter}
              value={"All"} // ✅ Default value is "All"
              //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Branch1">Branch1</MenuItem>
              <MenuItem value="Branch2">Branch2</MenuItem>
            </TextField>
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:0,md:2,sm:2,xs:2}}}>
              <Typography
                variant="h6"
                sx={{ fontSize: "15px", fontWeight: "bold" }}
              >
                Departments<span className=" text-red-900 , ml-2 ">*</span>
              </Typography>
              <TextField 
                select
                //placeholder="Enter Nick Name..."
                sx={KAinput.filter}
                value={"All"} // ✅ Default value is "All"
                //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Department1">Department1</MenuItem>
                <MenuItem value="Department2">Department2</MenuItem>
              </TextField>
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:0,md:2,sm:2,xs:2}}}>
              <Typography
                variant="h6"
                sx={{ fontSize: "15px", fontWeight: "bold" }}
              >
                Positions<span className=" text-red-900 , ml-2 ">*</span>
              </Typography>
              <TextField 
                select
                //placeholder="Enter Nick Name..."
                sx={KAinput.filter}
                value={"All"} // ✅ Default value is "All"
                //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Position1">Position1</MenuItem>
                <MenuItem value="Position2">Position2</MenuItem>
              </TextField>
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
              <Typography
                variant="h6"
                sx={{ fontSize: "15px", fontWeight: "bold" }}
              >
                Shift Type<span className=" text-red-900 , ml-2 ">*</span>
              </Typography>
              <TextField 
                select
                //placeholder="Enter Nick Name..."
                sx={KAinput.filter}
                value={"All"} // ✅ Default value is "All"
                //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Morning">Morning</MenuItem>
                <MenuItem value="Afternoon">Afternoon</MenuItem>
              </TextField>
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:2,md:2,sm:2,xs:2}}}>
              <Typography
                variant="h6"
                sx={{ fontSize: "15px", fontWeight: "bold" }}
              >
                Leave Type<span className=" text-red-900 , ml-2 ">*</span>
              </Typography>
              <TextField 
                select
                //placeholder="Enter Nick Name..."
                sx={KAinput.filter}
                value={"All"} // ✅ Default value is "All"
                //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Day off">Day off</MenuItem>
                <MenuItem value="Special Day off">Special Day off</MenuItem>
              </TextField>
            </Grid2>
          </Grid2>
          <Grid2 container spacing={2} padding={1} marginTop={2}>
            <Grid2 size={12}>
              <Box sx={{display:"flex", alignItems:"center",bgcolor:"#6d9f33 ",color:"white" ,padding:"5px"}}>
                <Iconify icon={"material-symbols:folder-managed"} width={25}/>
                <Typography sx={{fontSize:"20px",marginLeft:1}}>
                  Employee Permission
                </Typography>
              </Box>
            </Grid2>
            <Grid2 size={{lg:4,md:6,sm:6,xs:6}} sx={{mt:{lg:0,md:2,sm:2,xs:2}}}>
              <ToggleButtonGroup
                value={selected}
                onChange={handleSelection}
                aria-label="employee-permission"
                sx={{ display: "flex", gap: 2, mt: 2 }}
              >
                <ToggleButton value="management" sx={KAinput.toggleButtonStyle}>
                  Management
                </ToggleButton>
                <ToggleButton value="leader" sx={KAinput.toggleButtonStyle}>
                  Leader
                </ToggleButton>
                <ToggleButton value="hr" sx={KAinput.toggleButtonStyle}>
                  HR
                </ToggleButton>
              </ToggleButtonGroup>
            </Grid2>
          </Grid2>
        </Box>
        
      </Box>
    </DashboardLayout>
  )
}

export default EmpaddMore
