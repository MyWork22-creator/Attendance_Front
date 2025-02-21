import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" replace />; 
  }

  const currentTime = new Date().getTime();
  const loginTime = user.loginTime;
  const timePassed = currentTime - loginTime; 
  const twentyFourHours = 24 * 60 * 60 * 1000; 

  if (timePassed > twentyFourHours) {
    localStorage.removeItem("user"); 
    return <Navigate to="/login" replace />;
  }

  return children; 
};

export default ProtectedRoute;
