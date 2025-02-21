import pxToRem from "../../../assets/theme/functions/pxToRem";

const navbar = ({ theme, ownerState }) => {
  const {
    palette = {},
    boxShadows = {},
    transitions = {},
    breakpoints = {},
    borders = {},
    
  } = theme || {};
  const {
    transparentNavbar = false,
    absolute = false,
    light = false,
  } = ownerState || {};

  const {
    white = { main: "#ffffff" },
    text = { main: "#7b809a" },
    transparent = {},
  } = palette || {};
  const { navbarBoxShadow = "0px 4px 20px rgba(0, 0, 0, 0.05)" } =
    boxShadows || {};
    //16 radius to 0
  const { borderRadius = { xl: "0px" } } = borders || {};

  return {
    borderBottom:"1px solid gray",
    boxShadow: transparentNavbar || absolute ? "none" : navbarBoxShadow,
    backdropFilter:
      transparentNavbar || absolute
        ? "none"
        : `saturate(200%) blur(${pxToRem(30)})`,
    backgroundColor:
      transparentNavbar || absolute
        ? `${transparent.main || "transparent"} !important`
        : white.main,

    color: light ? white.main : text.main,
    top: absolute ? 0 : pxToRem(12),
    minHeight: pxToRem(100),
    display: "grid",
    alignItems: "center",
    borderRadius: borderRadius.xl,
    paddingTop: pxToRem(8),
    paddingBottom: pxToRem(8),
    paddingRight: absolute ? pxToRem(8) : 0,
    paddingLeft: absolute ? pxToRem(16) : 0,

    "& > *": {
      transition: transitions.create
        ? transitions.create("all", {
            easing: transitions.easing.easeInOut,
            duration: transitions.duration.standard,
          })
        : "none",
    },

    "& .MuiToolbar-root": {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",

      [breakpoints.up ? breakpoints.up("sm") : "@media(min-width:600px)"]: {
        minHeight: "auto",
        padding: `${pxToRem(4)} ${pxToRem(16)}`,
      },
    },
  };
};

const navbarContainer = ({ breakpoints = {} }) => ({
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "space-between",
  pt: 0.5,
  pb: 0.5,

  [breakpoints.up ? breakpoints.up("md") : "@media(min-width:900px)"]: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: "0",
    paddingBottom: "0",
  },
  [breakpoints.up ? breakpoints.up("xs") : "@media(min-width:600px)"]: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: "0",
    paddingBottom: "0",
  },
});

const navbarRow = ({ breakpoints = {} }, { isMini = false }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",

  [breakpoints.up ? breakpoints.up("md") : "@media(min-width:900px)"]: {
    justifyContent: isMini ? "space-between" : "stretch",
    width: isMini ? "100%" : "max-content",
  },
  [breakpoints.up ? breakpoints.up("xs") : "@media(min-width:900px)"]: {
    justifyContent: isMini ? "space-between" : "stretch",
    width: isMini ? "100%" : "max-content",
  },
  [breakpoints.up ? breakpoints.up("xl") : "@media(min-width:1200px)"]: {
    justifyContent: "stretch !important",
    width: "max-content !important",
  },
});
const navbarIconButton = ({breakpoints = {} }) => {
    
};

const navbarMobileMenu = ({ breakpoints = {} }) => ({
  display: "inline-block",
  lineHeight: 0,
  // if i want menu show on mobile close menu on computer screen
  [breakpoints.up ? breakpoints.up("xl") : "@media(min-width:900px)"]: {
    display: "block",
    
  },
});

export {
  navbar,
  navbarContainer,
  navbarRow,
  navbarIconButton,
  navbarMobileMenu,
};
