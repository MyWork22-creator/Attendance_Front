
import Drawer from "@mui/material/Drawer";
import { styled } from "@mui/material/styles";
export default styled(Drawer)(({ theme = {}, ownerState = {} }) => {
  const { 
    palette = {}, 
    boxShadows = {}, 
    transitions = {}, 
    breakpoints = {}, 
    functions = {} 
  } = theme ;

  const {
    transparentSidenav = false,
    whiteSidenav = false,
    miniSidenav = false,
    darkMode = false
  } = ownerState;

  const sidebarWidth = 250;
  const {
    transparent = { main: "rgba(0, 0, 0, 0)" },
    gradients = { dark: { main: "#041528", state: "#041528" } },
    white = { main: "#FFFFFF" },
    background = { sidenav: "#121212" }
  } = palette;

  const { xxl = "0px 20px 40px rgba(0, 0, 0, 0.2)" } = boxShadows;
  const pxToRem = functions?.pxToRem || ((value) => `${value / 16}rem`);
  const linearGradient = functions?.linearGradient || ((c1, c2) => `linear-gradient(${c1}, ${c2})`);

  let backgroundValue = darkMode
    ? background.sidenav
    : linearGradient(gradients.dark.main, gradients.dark.state);

  if (transparentSidenav) {
    backgroundValue = transparent.main;
  } else if (whiteSidenav) {
    backgroundValue = white.main;
  }

  const drawerOpenStyles = () => ({
    background: backgroundValue,
    transform: "translateX(0)",
    transition: transitions.create("transform", {
      easing: transitions.easing.sharp,
      duration: transitions.duration.shorter,
    }),

    [breakpoints.up("xl")]: {
      boxShadow: transparentSidenav ? "none" : xxl,
      marginBottom: transparentSidenav ? 0 : "inherit",
      left: "0",
      width: sidebarWidth,
      transform: "translateX(0)",
      transition: transitions.create(["width", "background-color"], {
        easing: transitions.easing.sharp,
        duration: transitions.duration.enteringScreen,
      }),
    },
  });

  const drawerCloseStyles = () => ({
    background: backgroundValue,
    transform: `translateX(${pxToRem(-320)})`,
    transition: transitions.create("transform", {
      easing: transitions.easing.sharp,
      duration: transitions.duration.shorter,
    }),

    [breakpoints.up("xl")]: {
      boxShadow: transparentSidenav ? "none" : xxl,
      marginBottom: transparentSidenav ? 0 : "inherit",
      left: "0",
      width: pxToRem(75),
      overflowX: "hidden",
      transform: "translateX(0)",
      transition: transitions.create(["width", "background-color"], {
        easing: transitions.easing.sharp,
        duration: transitions.duration.shorter,
      }),
    },
  });

  return {
    "& .MuiDrawer-paper": {
      boxShadow: xxl,
      border: "none",
      ...(miniSidenav ? drawerCloseStyles() : drawerOpenStyles()),
    },
  };
});
