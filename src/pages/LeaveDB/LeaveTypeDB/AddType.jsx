import React,{useState} from 'react'
import DashboardLayout from '../../../examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from '../../../examples/Navbars/DashboardNavbar'
import { Box, Grid2, TextField, Typography,MenuItem ,OutlinedInput,Button,FormControlLabel ,Select,Switch} from '@mui/material'
import { NavLink } from 'react-router'
import KAinput from '../../../components/KAinput'
import Iconify from '../../../components/iconify'
import ModalView from "./ModleAdd"
const AddType = () => {
  //handle switch limit day
  const [limitLeaveDays, setLimitLeaveDays] = useState(true);
  const handleSwitchChange = (event) => {
    setLimitLeaveDays(event.target.checked);
  };
  
  //handle switch reset
  const [reset,setReset] = useState(false);
  const handleReset = (event) => {
    setReset(event.target.checked);
  };

  //handle reset select
  const [leaveType, setLeaveType] = useState('');
  const handleLeaveTypeChange = (e) => {
    setLeaveType(e.target.value); // Update selected leave type
  };
  //employee select
  const [personName, setPersonName] = React.useState([]);

  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };
  const names = [
    'Oliver Hansen',
    'Van Henry',
    'April Tucker',
    'Ralph Hubbard',
    'Omar Alexander',
    'Carlos Abbott',
    'Miriam Wagner',
    'Bradley Wilkerson',
    'Virginia Andrews',
    'Kelly Snyder',
  ];
  

    const [open, setOpen] = useState(false);
    const [selectedReason, setSelectedReason] = useState("");

    const handleOpen = (reason) => {
      setSelectedReason(reason);
      setOpen(true);
    };

    const handleClose = () => setOpen(false);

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
            <Typography marginLeft={1} fontWeight={"bold"}> Leave Type Add</Typography>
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
              <Iconify icon={"material-symbols:move-group"} width={25}/>
              <Typography sx={{fontSize:"20px",marginLeft:1}}>
                Leave Type Informetiont   
              </Typography>
            </Box>
          </Grid2>
          <Grid2 size={{lg:6,md:6,sm:6,xs:6}}>
          <Typography
            variant="h6"
            sx={{ fontSize: "15px", fontWeight: "bold" }}
          >
            Leave Type Name<span className=" text-red-900 , ml-2 ">*</span>
          </Typography>
          <TextField
            placeholder="Enter Leave Type Name..."
            sx={KAinput.filter}
            //value={search} // ✅ Default value is "All"
            //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
          />
          </Grid2>
          <Grid2 size={{lg:6,md:6,sm:6,xs:6}} >
          <Typography
            variant="h6"
            sx={{ fontSize: "15px", fontWeight: "bold" }}
          >
            Is Paid<span className=" text-red-900 , ml-2 ">*</span>
          </Typography>
          <TextField
            select
            //placeholder="Enter Last Name..."
            sx={KAinput.filter}
            value={"Paid"} // ✅ Default value is "All"
            //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
          >
            <MenuItem value="Paid">Paid</MenuItem>
            <MenuItem value="Un_Paid">Un Paid</MenuItem>
          </TextField>
          </Grid2>
          <Grid2 size={12} marginTop={2}>
          <Typography
            variant="h6"
            sx={{
            fontSize: '15px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
          }}
          >
            Limit Leave Days
            <span className="ml-2 mr-2 text-[#f3626a]">
              <Iconify icon="material-symbols:info-rounded" width={20} />
            </span>
            <FormControlLabel 
              control={<Switch checked={limitLeaveDays} onChange={handleSwitchChange} />}
            />
          </Typography>
          </Grid2>
          {limitLeaveDays && (
           <Box width={"100%"}>
              <Grid2 size={{lg:6,md:6,sm:6,xs:6}}>
              <Typography
                variant="h6"
                sx={{ fontSize: "15px", fontWeight: "bold" }}
              >
                Total Days<span className=" text-red-900 , ml-2 ">*</span>
              </Typography>
              <TextField
                placeholder="Enter Total Leave..."
                sx={KAinput.filter}
                //value={search} // ✅ Default value is "All"
                //onChange={(e) => setSearch(e.target.value)} // ✅ Now updates state correctly
                />
              </Grid2>
              <Grid2 size={12} marginTop={3}>
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: '15px',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  Reset
               <span className="ml-2 mr-2 text-[#f3626a]">
                 <Iconify icon="material-symbols:info-rounded" width={20} />
               </span>
               <FormControlLabel 
                 control={<Switch checked={reset} onChange={handleReset} />}
               />
             </Typography>
             </Grid2>
              {reset && (
                <Grid2 container spacing={2}>
                  <Grid2 size={{lg:6,md:6,sm:6,xs:6}}>
                    <Typography
                      variant="h6"
                      sx={{ fontSize: "15px", fontWeight: "bold" }}
                    >
                      Reset Period<span className=" text-red-900 , ml-2 ">*</span>
                    </Typography>
                    <TextField
                      select
                      placeholder="Enter Total Leave..."
                      sx={KAinput.filter}
                      value={leaveType} // ✅ Default value is "All"
                      onChange={handleLeaveTypeChange} // ✅ Now updates state correctly
                    >
                      <MenuItem value="Weekly">Weekly</MenuItem>
                      <MenuItem value="Monthly">Monthly</MenuItem>
                    </TextField>
                  </Grid2> 
                  {leaveType === "Weekly" && (
                    <Grid2 size={{lg:6,md:6,sm:6,xs:6}}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: "15px", fontWeight: "bold" }}
                      >
                        Reset Period<span className=" text-red-900 , ml-2 ">*</span>
                      </Typography>
                      <TextField
                        select
                        placeholder="Enter Total Leave..."
                        sx={KAinput.filter}
                       // value={leaveType} // ✅ Default value is "All"
                        //onChange={handleLeaveTypeChange} // ✅ Now updates state correctly
                      >
                        <MenuItem value="Monday">Monday</MenuItem>
                        <MenuItem value="Tuesday">Tuesday</MenuItem>
                        <MenuItem value="Wendnesday">Wendnesday</MenuItem>
                        <MenuItem value="Thursday">Thursday</MenuItem>
                        <MenuItem value="Friday">Friday</MenuItem>
                        <MenuItem value="Saturday">Saturday</MenuItem>
                        <MenuItem value="Sunday">Sunday</MenuItem>
                      </TextField>
                  </Grid2> 
                  )}
                   {leaveType === "Monthly" && (
                    <Grid2 size={{lg:6,md:6,sm:6,xs:6}}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: "15px", fontWeight: "bold" }}
                      >
                        Reset Period<span className=" text-red-900 , ml-2 ">*</span>
                      </Typography>
                      <TextField
                        select
                        placeholder="Enter Total Leave..."
                        sx={KAinput.filter}
                        //value={"1st"} // ✅ Default value is "All"
                        //onChange={handleLeaveTypeChange} // ✅ Now updates state correctly
                      >
                        <MenuItem value="1">1st</MenuItem>
                        <MenuItem value="2">2nd</MenuItem>
                        <MenuItem value="3">3rd</MenuItem>
                        <MenuItem value="4">4th</MenuItem>
                        <MenuItem value="5">5th</MenuItem>
                        <MenuItem value="6">6th</MenuItem>
                        <MenuItem value="7">7th</MenuItem>
                        <MenuItem value="8">8th</MenuItem>
                        <MenuItem value="9">9th</MenuItem>
                        <MenuItem value="10">10th</MenuItem>
                        <MenuItem value="11">11th</MenuItem>
                        <MenuItem value="12">12th</MenuItem>
                        <MenuItem value="13">13th</MenuItem>
                        <MenuItem value="14">14th</MenuItem>
                        <MenuItem value="15">15th</MenuItem>
                        <MenuItem value="16">16th</MenuItem>
                        <MenuItem value="17">17th</MenuItem>
                        <MenuItem value="18">18th</MenuItem>
                        <MenuItem value="19">19th</MenuItem>
                        <MenuItem value="20">20th</MenuItem>
                        <MenuItem value="21">21st</MenuItem>
                        <MenuItem value="22">22nd</MenuItem>
                        <MenuItem value="23">23rd</MenuItem>
                        <MenuItem value="24">24th</MenuItem>
                        <MenuItem value="25">25th</MenuItem>
                        <MenuItem value="26">26th</MenuItem>
                        <MenuItem value="27">27th</MenuItem>
                        <MenuItem value="28">28th</MenuItem>
                        <MenuItem value="29">29th</MenuItem>
                        <MenuItem value="30">30th</MenuItem>
                        <MenuItem value="31">31st</MenuItem>
                        <MenuItem value="1">Last Day</MenuItem>
                      </TextField>
                  </Grid2> 
                  )}
                </Grid2>
              )}
           </Box>
          )}
          <Grid2 size={{lg:3,md:4,sm:6,xs:12}} >
            <Typography
              variant="h6"
              sx={{
              fontSize: '15px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
            }}
            >
              Require Approval
              <span className="ml-2 mr-2 text-[#f3626a]">
                <Iconify icon="material-symbols:info-rounded" width={20} />
              </span>
              <FormControlLabel 
                control={<Switch  />}
              />
            </Typography>
          </Grid2>
          <Grid2 size={{lg:3,md:4,sm:6,xs:12}} >
            <Typography
              variant="h6"
              sx={{
              fontSize: '15px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
            }}
            >
              Require Attachment
              <span className="ml-2 mr-2 text-[#f3626a]">
                <Iconify icon="material-symbols:info-rounded" width={20} />
              </span>
              <FormControlLabel 
                control={<Switch  />}
              />
            </Typography>
          </Grid2>
          <Grid2 size={{lg:3,md:4,sm:6,xs:12}} >
            <Typography
              variant="h6"
              sx={{
              fontSize: '15px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
            }}
            >
              Exclude Company Holidays
              <span className="ml-2 mr-2 text-[#f3626a]">
                <Iconify icon="material-symbols:info-rounded" width={20} />
              </span>
              <FormControlLabel 
                control={<Switch  />}
              />
            </Typography>
          </Grid2>
          <Grid2 size={{lg:3,md:4,sm:6,xs:12}} >
            <Typography
              variant="h6"
              sx={{
              fontSize: '15px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
            }}
            >
              Exclude Holidays
              <span className="ml-2 mr-2 text-[#f3626a]">
                <Iconify icon="material-symbols:info-rounded" width={20} />
              </span>
              <FormControlLabel 
                control={<Switch  />}
              />
            </Typography>
          </Grid2>
          <Grid2 size={{lg:3,md:4,sm:6,xs:12}} >
            <Typography
              variant="h6"
              sx={{
              fontSize: '15px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
            }}
            >
              Is Encashable
              <span className="ml-2 mr-2 text-[#f3626a]">
                <Iconify icon="material-symbols:info-rounded" width={20} />
              </span>
              <FormControlLabel 
                control={<Switch  />}
              />
            </Typography>
          </Grid2>
          <Grid2 size={12} >
            <Typography
              variant="h6"
              sx={{
              fontSize: '15px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
            }}
            >
              Assign to Employees
              <span className="ml-2 mr-2 text-[#f3626a]">
                <Iconify icon="material-symbols:info-rounded" width={20} />
              </span>
             
            </Typography>
            <Select
              select
              multiple
              sx={KAinput.select}
              value={personName}
              onChange={handleChange}
              input={<OutlinedInput label="Name" />}
            >
            {names.map((name) => (
              <MenuItem
                key={name}
                value={name}
              >
                {name}
              </MenuItem>
            ))}
          </Select>
          <Box  sx={{display:"flex",marginTop:1,alignItems:"center",justifyContent:"end"	,color:"#03A8C5",p:1,cursor:"pointer"	}} onClick={() => handleOpen(open)}>
            <Iconify icon={"material-symbols:filter-alt"}/>
            <Typography sx={{marginLeft:1}}>Filter</Typography>
          </Box>
          </Grid2>
        </Grid2>
      </Box>
      <ModalView reason={selectedReason} open={open} handleClose={handleClose} />
    </Box>
  </DashboardLayout>
  )
}

export default AddType
