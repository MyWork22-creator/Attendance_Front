import React, { useState } from 'react';
import { Box, Grid, Grid2, MenuItem, TextField, Typography } from '@mui/material';
import KAinput from "../../../../components/KAinput";
import Activeeployee from "./active_eployee"
import Attendance from "./attendance"
import Request from "./request"
import Absent from "./absent"
import Overtime from './overtime';
import Dayoff from "./dayoff"
const Brand = ["All", "Branch1", "Branch2", "Branch3"];

const ChardAep = () => {
  // ✅ Corrected state declaration
  const [selectDate, setselectDate] = useState("");
  const [selectBranch, setselectBranch] = useState("All"); 

  return (
    <>
      <Box sx={{ flexGrow: 1, color: "black" }}>
        <Grid container spacing={2}>
          <Grid item xl={4} md={5} sm={6} xs={12}>
            <Typography variant='h6' sx={{ fontSize: "15px",fontWeight: "bold" }}>
              Filter<span className=' text-red-900 , ml-2 '>*</span>
            </Typography>
            <TextField
              sx={KAinput.filter}
              type='date'
              InputLabelProps={{ shrink: true }}
              value={selectDate}
              onChange={(e) => setselectDate(e.target.value)} // ✅ Now it updates correctly
            />
          </Grid>

          {/* Branch Selection */}
          <Grid item xl={4} md={5} sm={6} xs={12}>
            <Typography variant='h6' sx={{ fontSize: "15px" ,fontWeight: "bold"}}>
              Branch<span className=' text-red-900 , ml-2 '>*</span>
            </Typography>
            <TextField
              select
              sx={KAinput.filter}
              value={selectBranch} // ✅ Default value is "All"
              onChange={(e) => setselectBranch(e.target.value)} // ✅ Now updates state correctly
            >
              {Brand.map((branch) => (
                <MenuItem key={branch} value={branch}>
                  {branch}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
        <Grid2 container spacing={2} marginTop={5}>
          <Grid2 size={{xl:3,lg:4,md:4,sm:6,xs:12}}>
            <Activeeployee/>
          </Grid2>
          <Grid2 size={{xl:3,lg:4,md:4,sm:6,xs:12}}>
            <Attendance/>
          </Grid2>
          <Grid2 size={{xl:3,lg:4,md:4,sm:6,xs:12}}>
            <Request/>
          </Grid2>
          <Grid2 size={{xl:3,lg:4,md:4,sm:6,xs:12}}>
            <Absent/>
          </Grid2>
          <Grid2 size={{xl:3,lg:4,md:4,sm:6,xs:12}}>
            <Overtime/>
          </Grid2>
          <Grid2 size={{xl:3,lg:4,md:4,sm:6,xs:12}}>
            <Dayoff/>
          </Grid2>
        </Grid2>
      </Box>
    </>
  );
};

export default ChardAep;
