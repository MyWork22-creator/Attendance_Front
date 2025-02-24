import { lazy } from "react";
const EmpaddMore = lazy(() => import("../pages/EmployeeDB/AddData/EmpaddMore"));
const AddDpm = lazy(() => import("../pages/DepartmentDB/AddDpm"));
const AddPs = lazy(() => import("../pages/PositionDB/AddPs"));
const AddSchedule = lazy(() => import("../pages/WorkSkDB/AddSchedule"));
const AddType = lazy(() => import("../pages/LeaveDB/LeaveTypeDB/AddType"));
const Assign = lazy(() => import("../pages/LeaveDB/LeaveAssDB/Assign"));
const AddUser = lazy(() => import("../pages/UserDB/AddUser"));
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
    },
    {
        type: "collapse",
        key: "leave-type/add",
        route:"/leave-type/add",
        component: <AddType />,
    },
    {
        type: "collapse",
        key: "leave-assign/add",
        route:"/leave-assign/add",
        component: <Assign />,
    },{
        type: "collapse",
        key: "use/add",
        route:"/use/add",
        component: <AddUser />,
    }
];
export default Subpath;