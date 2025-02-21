export default function sidenavLogoLabel(theme = {}, ownerState = {}) {
  const { functions = {}, transitions = {}, typography = {}, breakpoints = {} } = theme;

  const { miniSidenav } = ownerState;
  
  // ✅ Ensure pxToRem is always defined (fallback function if undefined)
  const pxToRem = functions.pxToRem || ((value) => `${value / 16}rem`);

  const { fontWeightMedium = 500 } = typography;

  return {
    ml: 0.5,
    fontWeight: fontWeightMedium,
    wordSpacing: pxToRem(-1), 
    width:"100px",
    transition: transitions.create ? transitions.create("opacity", {
      easing: transitions.easing?.easeInOut || "ease-in-out",
      duration: transitions.duration?.standard || "0.3s",
    }) : "opacity 0.3s ease-in-out",

    [breakpoints.up ? breakpoints.up("xl") : "@media (min-width: 1200px)"]: {
      opacity: miniSidenav ? 0 : 1,
      
    },
  };
}
