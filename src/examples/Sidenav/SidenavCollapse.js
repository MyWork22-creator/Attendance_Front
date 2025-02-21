import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Collapse from "@mui/material/Collapse";
import List from "@mui/material/List";
import Iconify from "../../components/iconify";
import { Box } from "@mui/material";
import { NavLink ,useLocation} from "react-router-dom";
import {
  collapseItem,
  collapseIconBox,
  collapseIcon,
  collapseText,
} from "./styles/sidenavCollapse";
import { useMaterialUIController } from "../../contexts";

function SidenavCollapse({ icon, name, active, subMenu = [],route, ...rest }) {
  const [controller] = useMaterialUIController();
  const { miniSidenav, transparentSidenav, whiteSidenav, darkMode } = controller;
  const [open, setOpen] = useState(active); // ✅ Keep submenu open by default if active
  const location = useLocation();
  const isSubmenuActive = subMenu.some((item) => location.pathname === item.route);
  const isActive = location.pathname === route || isSubmenuActive;
  useEffect(() =>{
    if(miniSidenav){
      setOpen(false);
    }
  },[miniSidenav]);
  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  return (
    <>
      {/* Main Menu Item */}
      <ListItem component="li"  sx={{ cursor: "pointer" }} >
      <Box
          component={subMenu.length > 0 ? "div" : NavLink}
          to={route || "#"}
          sx={(theme) =>
            collapseItem(theme, {
              active: isActive, // ✅ Active check
              transparentSidenav: false,
              whiteSidenav: false,
              darkMode: false,
              sidenavColor: "primary",
            })
          }
          onClick={handleToggle} // ✅ Toggle submenu when clicked
        >
          <ListItemIcon
            sx={(theme) =>
              collapseIconBox(theme, { transparentSidenav, whiteSidenav, darkMode, active })
            }
            
          >
            {typeof icon === "string" ? (
              <Iconify icon={icon} sx={(theme) => collapseIcon(theme, { active })} />
            ) : (
              icon
            )}
          </ListItemIcon>

          <ListItemText
            primary={name}
            sx={(theme) =>
              collapseText(theme, {
                miniSidenav,
                transparentSidenav,
                whiteSidenav,
                active,
              })
            }
          />
          {subMenu.length > 0 && (
            <Iconify
              icon={open ? "mdi:chevron-up" : "mdi:chevron-down"} 
              sx={{ fontSize: "1.25rem", color: "inherit" }}
            />
          )}
        </Box>
      </ListItem>

       {/* Submenu Items */}
       {subMenu.length > 0 && (
        <Collapse in={open} timeout="1ms"  >
          <List component="li" disablePadding sx={{px:2}}>
          {subMenu.map((submenuItem) => {
               const isSubmenuActive = location.pathname === submenuItem.route;
               return (
                 <ListItem 
                   
                   key={submenuItem.key}
                   component={NavLink}
                   to={submenuItem.route}
                   sx={{
                    marginBottom: "10px",
                    alignItems: "center",
                    justifyContent:"start",
                    color: isSubmenuActive ? "white" : "#B0BEC5",
                    backgroundColor: isSubmenuActive ? "#6D9F33" : "transparent",
                    height:isSubmenuActive ? "40px" : "40px",
                    borderRadius: "8px",
                    "&:hover": {
                      height:isSubmenuActive ? "40px" : "40px",
                      background: !isSubmenuActive ? "#afc199" : "#6D9F33",
                      color:"white"
                    },
                  }}
                 >
                  <ListItemIcon
                    backgroundColor="red"
                    sx={(theme) =>
                      collapseIconBox(theme, { transparentSidenav, whiteSidenav, darkMode, active })
                    }
                    martginRight={5}
                    >
                      {typeof icon === "string" ? (
                        <Iconify icon={submenuItem.icon} sx={(theme) => collapseIcon(theme, { active })} />
                      ) : (
                        icon
                    )}
                  </ListItemIcon>

                   <ListItemText 
                      primary={submenuItem.name} 
                      sx={(theme) =>
                        collapseText(theme, {
                          miniSidenav,
                          transparentSidenav,
                          whiteSidenav,
                          active,
                        })
                      }/>
                 </ListItem>
              )})}
          </List>
        </Collapse>
      )}
    </>
  );
}

// Default Props
SidenavCollapse.defaultProps = {
  active: false,
  subMenu: [],
};

// Typechecking
SidenavCollapse.propTypes = {
  icon: PropTypes.node.isRequired,
  name: PropTypes.string.isRequired,
  active: PropTypes.bool,
  route:PropTypes.string,
  subMenu: PropTypes.array,
};

export default SidenavCollapse;
