import { lazy } from "react";
const EmpaddMore = lazy(() => import("../pages/EmployeeDB/AddData/EmpaddMore"));
const AddDpm = lazy(() => import("../pages/DepartmentDB/AddDpm"));
const AddPs = lazy(() => import("../pages/PositionDB/AddPs"));
const AddSchedule = lazy(() => import("../pages/WorkSkDB/AddSchedule"));
const Subpath = [
    {
        type: "collapse",
        key: "employee-list/add",
        route:"/employee-list/add",
        component: <EmpaddMore />,
    },
    {
        type: "collapse",
        key: "department/add",
        route:"/department/add",
        component: <AddDpm />,
    },
    {
        type: "collapse",
        key: "position/add",
        route:"/position/add",
        component: <AddPs />,
    },
    {
        type: "collapse",
        key: "work-schedule/add",
        route:"/work-schedule/add",
        component: <AddSchedule />,
    }
];
export default Subpath;