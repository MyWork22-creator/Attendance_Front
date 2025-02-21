import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function Breadcrumb() {
  const location = useLocation();

  useEffect(() => {
    const pageTitles = {
      "/dashboard": "Dashboard",
      "/login": "Login - My App",
      "/logout": "Logout - My App",
      "/employees": "Employees - My App",
      "/employee-list": "Employee List",
      "/employee-list/add": "Employee Add",
      "/department": "Department",
      "/department/add": "Department Add",
      "/position": "Position",
      "/position/app": "Position Add",
      "/employees/schedule": "Work Schedule - My App",
      "/settings": "Settings - My App",
      "/profile": "User Profile - My App",
    };

    // Set the document title dynamically
    document.title = pageTitles[location.pathname] || "My App";

  }, [location]); // Runs when location changes

  return null; // This component doesn't render anything
}

export default Breadcrumb;
