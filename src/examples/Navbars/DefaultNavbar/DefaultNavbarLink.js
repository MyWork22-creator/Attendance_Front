
import PropTypes from "prop-types";

import { Link } from "react-router-dom";

import Iconify from "../../../components/iconify";
// Material Dashboard 2 React components
import {Box , Typography} from "@mui/material"

function DefaultNavbarLink({ icon, name, route, light }) {
  return (
    <Box
      component={Link}
      to={route}
      mx={1}
      p={1}
      display="flex"
      alignItems="center"
      sx={{ cursor: "pointer", userSelect: "none" }}
    >
      <Iconify icon={icon} 
       sx={{
        color: ({ palette: { white, secondary } }) => (light ? white.main : secondary.main),
        verticalAlign: "middle",
      }}
      />
      <Typography
        variant="button"
        fontWeight="regular"
        color={light ? "white" : "dark"}
        textTransform="capitalize"
        sx={{ width: "100%", lineHeight: 0 }}
      >
        &nbsp;{name}
      </Typography>
    </Box>
  );
}

// Typechecking props for the DefaultNavbarLink
DefaultNavbarLink.propTypes = {
  icon: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  route: PropTypes.string.isRequired,
  light: PropTypes.bool.isRequired,
};

export default DefaultNavbarLink;
