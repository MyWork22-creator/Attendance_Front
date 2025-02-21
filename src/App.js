import './App.css';
import { useState, useEffect ,Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from "./layouts/authentication/sign-in";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./contexts/ProtectedRoute";
import Logout from './layouts/authentication/sign-out';
import theme from './assets/theme/index';
import CssBaseline from "@mui/material/CssBaseline";
import Sidenav from "./examples/Sidenav";
import Subpath from './routers/Subpath';
import { useMaterialUIController, setMiniSidenav } from "./contexts";
import routes from "./routes";
import Breadcrumb from './examples/Breadcrumbs';
import {Brandname,Brandimage} from './examples/brand';
function App() {
  const [controller, dispatch] = useMaterialUIController();
  const {
    miniSidenav,
    direction,
    layout,
    openConfigurator,
    sidenavColor,
  } = controller;
  const [onMouseEnter, setOnMouseEnter] = useState(false);
  const location = useLocation(); // Get current route

  // Open sidenav when mouse enters on mini sidenav
  const handleOnMouseEnter = () => {
    if (miniSidenav && !onMouseEnter) {
      setMiniSidenav(dispatch, false);
      setOnMouseEnter(true);
    }
  };

  // Close sidenav when mouse leaves mini sidenav
  const handleOnMouseLeave = () => {
    if (onMouseEnter) {
      setMiniSidenav(dispatch, true);
      setOnMouseEnter(false);
    }
  };
  // Setting the dir attribute for the body element
  useEffect(() => {
    document.body.setAttribute("dir", direction);
  }, [direction]);

  const getRoutes = (allRoutes) =>
    allRoutes.map((route) => {
      if (route.collapse) {
        return getRoutes(route.collapse);
      }
      if (route.subMenu) {
        return route.subMenu.map((subRoute) => (
          <Route path={subRoute.route} element={
            <ProtectedRoute>
              {subRoute.component}
            </ProtectedRoute>
          } key={subRoute.key} />
        ));
      }
      if (route.route) {
        return <Route exact path={route.route} element={
          <ProtectedRoute>
            {route.component}
          </ProtectedRoute>
        } key={route.key} />;
      }
      return null;
    });
  //router menu button add update ant more menu on show on siderbar

  return (
     
      <AuthProvider theme={theme} >
        <Breadcrumb/>
        <CssBaseline/>
        {layout === "dashboard" && location.pathname !== "/login" && location.pathname !== "/" && (
          <Sidenav
            color={sidenavColor}
            brand={<Brandimage/>}
            brandName={<Brandname/>}
            routes={routes}
            onMouseEnter={handleOnMouseEnter}
            onMouseLeave={handleOnMouseLeave}
          />
        )}
        <Routes>
          {getRoutes(routes)}
          {Subpath.map((subRoute) => (
            <Route
                key={subRoute.key}
                path={subRoute.route}
                element={
                  <ProtectedRoute>
                    <Suspense fallback={<div>Loading...</div>}>
                      {subRoute.component}
                    </Suspense>
                  </ProtectedRoute>
                }
            />
          ))}
          <Route path='/' element={<Login/>}/>
          <Route path="*" element={
            <ProtectedRoute>
                <Navigate to="/dashboard" />
            </ProtectedRoute>
          } />
          <Route path='/login' element={<Login/>}/>
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </AuthProvider>
   
  );
}

export default App;
