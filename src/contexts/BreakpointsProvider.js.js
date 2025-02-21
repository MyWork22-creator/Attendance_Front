import { useState, useEffect, useContext, createContext } from 'react';
import { useMediaQuery, useTheme } from '@mui/material';

// Create Context
export const BreakpointContext = createContext({});

// Custom Hook for Breakpoints Logic
const useBreakpointsLogic = () => {
  const theme = useTheme();

  // Define Media Query Hooks
  const isXs = useMediaQuery(theme.breakpoints.between('xs', 'sm'));
  const isSm = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isMd = useMediaQuery(theme.breakpoints.between('md', 'lg'));
  const isLg = useMediaQuery(theme.breakpoints.between('lg', 'xl'));
  const isXl = useMediaQuery(theme.breakpoints.up('xl'));

  // Determine Current Breakpoint
  const [currentBreakpoint, setCurrentBreakpoint] = useState('xs');

  useEffect(() => {
    if (isXs) setCurrentBreakpoint('xs');
    else if (isSm) setCurrentBreakpoint('sm');
    else if (isMd) setCurrentBreakpoint('md');
    else if (isLg) setCurrentBreakpoint('lg');
    else if (isXl) setCurrentBreakpoint('xl');
  }, [isXs, isSm, isMd, isLg, isXl]);

  return {
    currentBreakpoint,
    up: (key) => useMediaQuery(theme.breakpoints.up(key)),
    down: (key) => useMediaQuery(theme.breakpoints.down(key)),
    only: (key) => useMediaQuery(theme.breakpoints.only(key)),
    between: (start, end) => useMediaQuery(theme.breakpoints.between(start, end)),
  };
};

// Provider Component
const BreakpointsProvider = ({ children }) => {
  const value = useBreakpointsLogic(); // Use Custom Hook

  return <BreakpointContext.Provider value={value}>{children}</BreakpointContext.Provider>;
};

// Custom Hook to use Breakpoints
export const useBreakpoints = () => useContext(BreakpointContext);

export default BreakpointsProvider;
