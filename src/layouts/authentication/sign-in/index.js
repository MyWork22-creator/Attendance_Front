import React ,{ useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import Iconify from '../../../components/iconify'
import KAinput from '../../../components/KAinput'
import KAtype from '../../../components/KAType'
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    InputAdornment,
    IconButton,
    Snackbar,
    Alert,
    colors,
    Hidden 
} from "@mui/material";
import Grid from '@mui/material/Grid';
const storecode = 123;
const storephonw = "123";
const storepassword = "123";
const SignIn  = () => {
    useEffect(()=>{
        document.title = "Login ";
    },[]);
    const navigate = useNavigate();
    const [code,setcode] = useState("");
    const [phone,setphone] = useState("");
    const [password,setpassword] = useState("");
    const [snackbarOpen, setSnackbarOpen] = useState(false); 
    const [snackbarMessage, setSnackbarMessage] = useState(""); 
    const [snackbarSeverity, setSnackbarSeverity] = useState("error");
    const [showPassword, setShowPassword] = useState(false); 
    //if user store in local get path /dashboard auto 
    useEffect(() =>{
      const user = JSON.parse(localStorage.getItem("user"));
      if(user){
        const currentTime = new Date().getTime();
        const loginTime = user.loginTime;
        const timePassed = currentTime - loginTime;
        const twentyFourHours = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
        if (timePassed < twentyFourHours) {
          navigate("/dashboard"); // goto go auto if use go to use system in whitin 24h
        } else {
          localStorage.removeItem("user"); // Remove expired session
        }
      }
    },[navigate]);
    const handleLogin = () =>{
        if(parseInt(code) === storecode && phone === storephonw && password === storepassword){
            const loginTime = new Date().getTime();
            localStorage.setItem("user", JSON.stringify({code,phone,loginTime}));  
            navigate("/dashboard");  
        }else{
            setSnackbarMessage("Invalid code, phone, or password. Please try again.");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        }
    }
    const handleCloseSnackbar = () => {
        setSnackbarOpen(false);
      };
  return (
    <main>
      <Box sx={{color:"white",p:2}} >
        <Grid container spacing={2} sx={{ display: { xs: "none", sm: "flex" } }} >
            <Grid item xs={8} lg={7} md={12} sm={12} > 
                <Box sx={{flexDirection: "column"  }}>
                    <div className="flex items-center">
                        <div className="bg-gray-500 text-xl size-16 rounded-full items-center justify-center flex mr-2">
                            logo
                        </div>
                            <h1 className="text-[#6d9f33] w-auto font-bold text-[40px] ">
                                Company Name
                            </h1>
                        </div>
                     
                </Box>
                <Box sx={{marginLeft:10,marginTop:10}} >
                    <div className='font-bold text-[40px]'>
                        Login to Your Account!
                    </div>
                    <div className='p-2 w-[70%] font-light'>
                        <p>
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                        </p>
                    </div>
                </Box>
            </Grid>
  
            <Grid item xs={4}  lg={5} md={12} sm={12}>
                <Box
                    sx={{
                        height:"95vh",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
            >
            <Paper elevation={3} sx={{ p: 4, minHeight: 656, maxWidth: 666,bgcolor: "#0D1E2E",color:"white"}} className=' backdrop-blur-sm'>
              <div className="p-6">
                <Typography variant="h1" align="center" sx={KAtype.titlemain} className='text-[poppins-bold]'>
                  Company Name
                </Typography>
                <span className="flex justify-center">Personel management service provider company</span>
                {/* Code Input */}
                <TextField
                  label="Company Code"
                  variant="outlined"
                  value={code}
                  onChange={(e) => setcode(e.target.value)}
                  fullWidth
                  sx={KAinput.base}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Iconify icon="material-symbols:qr-code-scanner" width="48" height="48" className="iconwhit"/>
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  label="Username Or Phone Number"
                  variant="outlined"
                  value={phone}
                  onChange={(e) => setphone(e.target.value)}
                  fullWidth
                  sx={KAinput.base}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Iconify icon="material-symbols:person-outline" width="48" height="48" className="iconwhit"/>
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  label="Password"
                  variant="outlined"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setpassword(e.target.value)}
                  fullWidth
                  sx={KAinput.base}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          <Iconify icon={showPassword ? "mdi:eye-off" : "mdi:eye"} width="40" height="40" className="iconwhit"/>
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <div className="flex items-center justify-center  mt-2">
                  <Button
                    onClick={handleLogin}
                    variant="contained"
                    fullWidth
                    sx={{ padding: "14px 0", maxWidth: "200px", bgcolor: "#6D9F33", fontSize: "20px" }}
                  >
                    Login
                  </Button>
                </div>
                <div className="flex items-center justify-center mt-8 text-[20] p-2">
                  <h2 >If you don't have a company account, please
                    <a href="" className=" text-[#6D9F33]"> contact us </a>to open
                    <span className="flex justify-center">an account for your company now.</span>
                  </h2>
                </div>
              </div>
            </Paper>
                </Box>
            </Grid>
        </Grid>
        <Box
            sx={{
                height:"95vh", 
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                display: { xs: "flex", sm: "none" }
                }}
            >
            <Paper elevation={3} sx={{ p: 4, minHeight: 656, maxWidth: 666,bgcolor: "#0D1E2E",color:"white"}} className=' backdrop-blur-sm'>
              <div className="p-6">
                <Typography variant="h1" align="center" sx={KAtype.titlemain} >
                  Company Name
                </Typography>
                <Typography variant="h3" align="center" sx={KAtype.potograp} marginTop={1}>
                  Personel management service provider company
                </Typography>
                <span className="flex justify-center text-sm"></span>
                {/* Code Input */}
                <TextField
                  label="Company Code"
                  variant="outlined"
                  value={code}
                  onChange={(e) => setcode(e.target.value)}
                  fullWidth
                  sx={KAinput.base}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Iconify icon="material-symbols:qr-code-scanner" width="48" height="48" className="iconwhit "/>
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  label="Username Or Phone Number"
                  variant="outlined"
                  value={phone}
                  onChange={(e) => setphone(e.target.value)}
                  fullWidth
                  sx={KAinput.base}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Iconify icon="material-symbols:person-outline" width="48" height="48" className="iconwhit"/>
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  label="Password"
                  variant="outlined"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setpassword(e.target.value)}
                  fullWidth
                  sx={KAinput.base}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          <Iconify icon={showPassword ? "mdi:eye-off" : "mdi:eye"} width="40" height="40" className="iconwhit" />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <div className="flex items-center justify-center  mt-2">
                  <Button
                    onClick={handleLogin}
                    variant="contained"
                    fullWidth
                    sx={{ padding: "14px 0", maxWidth: "200px", bgcolor: "#6D9F33", fontSize: "20px" }}
                  >
                    Login
                  </Button>
                </div>
                <div className="flex items-center justify-center mt-8 text-sm p-2">
                  <h2 >If you don't have a company account, please
                    <a href="" className=" text-[#6D9F33]"> contact us </a>
                    <span className="flex justify-center">to open an account for your company now.</span>
                  </h2>
                </div>
              </div>
            </Paper>
            </Box>
        <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000} // Auto-hide after 6 seconds
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }} // Position of Snackbar
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: "100%" }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
  </Box>
    </main>
  
  )
}

export default SignIn ;
