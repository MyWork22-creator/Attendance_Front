
import React from 'react'
import { Box, Grid2, Paper, Typography } from '@mui/material'
import Iconify from '../../../../components/iconify'
const overtime = () => {
  return (
    <>
      <Paper sx={{ border:"1px solid gray" , padding:"10px",":hover":{border:"1px solid #6D9F33",transform:"scale(1.1)",transition:"0.5s"}}} >
      <Grid2 container spacing={2} sx={{display:"flex",alignItems:"center",cursor:"pointer"}}>
        <Grid2 size={7}>
          <Typography variant='h3' color='#6D9F33'>99</Typography>
          <Typography>Over Time</Typography>
        </Grid2>
        <Grid2 size={5} sx={{display:"flex",justifyContent:"end"}}>
          <Box sx={{height:"100px",width:"100px", display: "flex", justifyContent: "center" 
            , alignItems: "center", bgcolor:"#6D9F33" ,color:"white",borderRadius:"10px"}} >
            <Iconify icon="material-symbols:running-with-errors" width={50} height={50}/>
          </Box>
        </Grid2>
      </Grid2>
      </Paper>  
    </>
  )
}

export default overtime
