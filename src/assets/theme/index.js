import { createTheme } from "@mui/material/styles";
import colors from "./base/colors";
import borders from "./base/borders";
import breakpoints from "./base/breakpoints";
import boxShadows from "./base/boxShadows"; 
import boxShadow from "./functions/boxShadow";
import pxToRem from "./functions/pxToRem"; 
import rgba from "./functions/rgba";
import typography from "./base/typography";
import globals from "./base/globals";
import container from "./components/container";
import Paper from "./components/Paper";
import Icon from "./components/icon";
import IconButton from "./components/iconButton";
import linearGradient from "./functions/linearGradient";
export default createTheme({
  breakpoints: { ...breakpoints },
  palette: { ...colors },
  typography: { ...typography },
  boxShadows: { ...boxShadows }, 
  borders: { ...borders },
  functions: {
    boxShadow,
    pxToRem,
    rgba,
    linearGradient
  },
  components:{
    MuiCssBaseline: {
      styleOverrides: {
        ...globals,
        ...container,
      },
    },
    Paper:{...Paper},
    Icon:{...Icon},
    IconButton:{...IconButton}
  }
});


