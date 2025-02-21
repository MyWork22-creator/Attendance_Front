import { Backdrop, colors } from "@mui/material";

function collapseItem(theme = {}, ownerState = {}) {
  const { 
    palette = {}, 
    transitions = {}, 
    breakpoints = {}, 
    boxShadows = {}, 
    borders = {}, 
    functions = {} 
  } = theme;

  const { active, transparentSidenav, whiteSidenav, darkMode, sidenavColor } = ownerState;

  // ✅ Ensure palette properties exist (fallback values added)
  const { 
    white = { main: "#FFFFFF" }, 
    transparent = { main: "rgba(0, 0, 0, 0)" },
    dark = { main: "#000000" }, 
    grey = { 300: "#E0E0E0", 400: "#BDBDBD" },
    gradients = { 
      primary: { main: "#6D9F33", state: "#6D9F33" }, 
      dark: { main: "#1A1A1A", state: "#0D0D0D" }
    }
  } = palette;

  const { md = "none" } = boxShadows;
  const { borderRadius = { md: "8px" } } = borders;

  // ✅ Ensure pxToRem exists & provide default function
  const pxToRem = functions.pxToRem || ((value) => `${value / 30}rem`);
  const rgba = functions.rgba || ((color, alpha) => `rgba(${color}, ${alpha})`);
  const linearGradient = functions.linearGradient || ((c1, c2) => `linear-gradient(${c1}, ${c2})`);

  return {
    background: active
      ? linearGradient(gradients[sidenavColor]?.main , gradients[sidenavColor]?.state)
      : transparent.main,
    BackdropFiller:active ? "rgba(255, 255, 255, 0.8)" : "rgba(0, 0, 0, 0.8)",
    "&:hover": {
      background: !active ? "#afc199" : "#6D9F33",
      style:{
        "--hovered-color":"#afc199"
      }
    },
    color:
      (transparentSidenav && !darkMode && !active) || (whiteSidenav && !active)
        ? dark.main
        : white.main,
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: `${pxToRem(8)} ${pxToRem(8)}`,
    margin: `${pxToRem(1.5)} ${pxToRem(1)}`,
    borderRadius: borderRadius.md,
    cursor: "pointer",
    userSelect: "none",
    whiteSpace: "nowrap",
    boxShadow: active && !whiteSidenav && !darkMode && !transparentSidenav ? md : "none",
    
    [breakpoints.up?.("xl") || "@media (min-width: 1200px)"]: {
      transition: transitions.create ? transitions.create(["box-shadow", "background-color"], {
        easing: transitions.easing?.easeInOut || "ease-in-out",
        duration: transitions.duration?.shorter || "0.3s",
      }) : "none",
    },

    "&:hover, &:focus": {
      backgroundColor: () => {
        let backgroundValue;

        if (!active) {
          backgroundValue =
            transparentSidenav && !darkMode
              ? grey[300]
              : rgba(whiteSidenav ? grey[400] : white.main, 0.2);
        }

        return backgroundValue;
      },
    },
  };
}

function collapseIconBox(theme = {}, ownerState = {}) {
  const { palette = {}, transitions = {}, borders = {}, functions = {} } = theme;
  const { transparentSidenav, whiteSidenav, darkMode, active } = ownerState;

  // ✅ Ensure color values exist
  const { white = { main: "#FFFFFF" }, dark = { main: "#000000" } } = palette;
  const { borderRadius = { md: "8px" } } = borders;

  // ✅ Ensure pxToRem exists & provide a fallback
  const pxToRem = functions.pxToRem || ((value) => `${value / 16}rem`);

  return {
    minWidth: pxToRem(32),
    minHeight: pxToRem(32),
    fontSize: pxToRem(20),
    color:
      (transparentSidenav && !darkMode && !active) || (whiteSidenav && !active)
        ? dark.main
        : white.main,
    borderRadius: borderRadius.md,
    display: "grid",
    placeItems: "center",
    transition: transitions.create ? transitions.create("margin", {
      easing: transitions.easing.easeInOut || "ease-in-out",
      duration: transitions.duration.standard || "0.3s",
    }) : "none",
    "& svg, svg g": {
      color: transparentSidenav || whiteSidenav ? dark.main : white.main,
    },
  };
}

const collapseIcon = ({ palette = {} }, { active }) => {
  const { white = { main: "#FFFFFF" }, gradients = { dark: { state: "#0D0D0D" } } } = palette;

  return {
    color: active ? white.main : gradients.dark.state,
  };
};

function collapseText(theme = {}, ownerState = {}) {
  const { typography = {}, transitions = {}, breakpoints = {}, functions = {} } = theme;
  const { miniSidenav, transparentSidenav, active } = ownerState;

  const { size = { sm: "16px" }, fontWeightRegular = 500, fontWeightLight = 400 } = typography;

  // ✅ Ensure pxToRem exists & provide a fallback
  const pxToRem = functions.pxToRem || ((value) => `${value / 16}rem`);

  return {
    marginLeft: pxToRem(10),
    [breakpoints.up?.("xl") || "@media (min-width: 1200px)"]: {
      opacity: miniSidenav || (miniSidenav && transparentSidenav) ? 0 : 1,
      maxWidth: miniSidenav || (miniSidenav && transparentSidenav) ? 0 : "100%",
      marginLeft: miniSidenav || (miniSidenav && transparentSidenav) ? 0 : pxToRem(10),
      transition: transitions.create ? transitions.create(["opacity", "margin"], {
        easing: transitions.easing?.easeInOut || "ease-in-out",
        duration: transitions.duration?.standard || "0.3s",
      }) : "none",
    },

    "& span": {
      fontWeight: active ? fontWeightRegular : fontWeightLight,
      fontSize: size.sm,
      lineHeight: 0,
    },
  };
}

export { collapseItem, collapseIconBox, collapseIcon, collapseText };
