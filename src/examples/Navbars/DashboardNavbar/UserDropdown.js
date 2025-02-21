import React ,{useState,useCallback} from 'react'
import { Menu,Button,MenuItem,ListItemIcon,ListItemText, IconButton } from '@mui/material';
import {  useNavigate } from 'react-router-dom';
import Inconify from '../../../components/iconify';
import userMenuItems from '../../../data/UserMenu';
import Iconify from '../../../components/iconify';
const UserDropdown = (theme) => {
    const navigate = useNavigate();
    
    const [anchorEl,setanChorEl] = useState(null);
    const menuOpen = Boolean(anchorEl);

    const handleUserClick = useCallback((event) =>{
        setanChorEl(event.currentTarget);
    },[]);

    const handleUserClose = useCallback((event) => {
        event.stopPropagation(); 
        setanChorEl(null);
    }, []);;
    


  return (
    <Button
        variant="text"
        id="account-dropdown-menu"
        aria-controls={menuOpen ? 'account-dropdown-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={menuOpen ? 'true' : undefined}
        onClick={handleUserClick}
        disableRipple
        sx={{
            borderRadius: '50%',
            bgcolor: 'transparent',
            '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.1)',
            },
            
        }}
    >
        <IconButton size="large" title="User Profile" >
            <Inconify icon="material-symbols:account-circle"/>
        </IconButton>
        <Menu
            id="account-dropdown-menu"
            anchorEl={anchorEl}
            open={menuOpen}
            onClose={handleUserClose}
            MenuListProps={{
                'aria-labelledby': 'account-dropdown-button',
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            sx={{
                '& .MuiPaper-root': { 
                  bgcolor: '#212F3C', 
                  backdropFilter: 'blur(10px)', 
                  color: 'white', 
                  borderRadius: '10px',
                },
              }}
        >
        {userMenuItems.map((userMenuItem) => (
          <MenuItem key={userMenuItem.id} onClick={() => navigate(userMenuItem.route)}  sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            px: 2,
            py: 1,
            '&:hover': {
                bgcolor: '#6D9F33' ,
                backdropFilter: 'blur(50px)',
            }
            }}>
            <ListItemIcon
              sx={{
                minWidth:"0 !important",
                color: userMenuItem.color,
                width: 14,
                height: 10,
                mb: 1,
              }}
            >
              <Iconify icon={userMenuItem.icon} color={userMenuItem.color} />
            </ListItemIcon>
            <ListItemText
              sx={(theme) =>({
                color:userMenuItem.color,
                ...theme.typography.subtitle2
              })}
            >
              {userMenuItem.title}
            </ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </Button>
  )
}

export default UserDropdown
