import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function Breadcrumb() {
  const location = useLocation();

  useEffect(() => {
    const pageTitles = {
      "/dashboard": "Dashboard",
      "/login": "Login",
      "/logout": "Logout",
      "/employees": "Employees",
      "/employee-list": "Employee List",
      "/employee-list/add": "Employee Add",
      "/department": "Department",
      "/department/add": "Department Add",
      "/position": "Position",
      "/position/app": "Position Add",
      "/work-schedule":"work schedule", 
      "/work-schedule/add":"work schedule Add" ,
      "/attendance":"Attendance",
      "/attendace-active":"Attendance Active",
      "/attendace-request":"Attendance Request",
      "/late-early-out": "Late Early Out",
      "/leave-type": "Leave Type",
      "/leave-type/add": "Leave Type Add",
      "/settings": "Settings",
      "/use": "User",
      "/use/add": "User Add",
    };

    // Set the document title dynamically
    document.title = pageTitles[location.pathname] || "My App";

  }, [location]); // Runs when location changes

  return null; // This component doesn't render anything
}

export default Breadcrumb;
