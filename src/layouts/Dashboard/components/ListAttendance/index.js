
import { Box, Grid, Grid2 } from '@mui/material'
import React from 'react'
import AttedanceDB from './AttedanceDB'
import RequestDB from './RequestDB'
const ListAttendance = () => {
  return (
    <Box>
      <Grid2 container spacing={2} sx={{display:"flex",justifyContent:"center",cursor:"pointer"}}>
        <Grid2 size={{lg:6,md:12,sm:12,xs:12}}>
            <AttedanceDB/>
        </Grid2>
        <Grid2 size={{lg:6,md:12}}>
            <RequestDB/>
        </Grid2>
      </Grid2>
    </Box>
  )
}

export default ListAttendance
