import { lazy } from "react";

const Dashboard = lazy(() => import("./layouts/Dashboard"));
const Home = lazy(() => import("./pages/Home"));
const EmployeeDB = lazy(() => import("./pages/EmployeeDB"));
const DepartmentDB = lazy(()=> import("./pages/DepartmentDB"));
const PositionDB = lazy(()=> import("./pages/PositionDB"));
const WorkSkDB = lazy(() => import("./pages/WorkSkDB"));
const AttendaceDB = lazy(() => import("./pages/AttedanceDB"));
const AttendanceRequestDB = lazy(() => import("./pages/AttendanceRequestDB"));
const AttendaceActiveDB = lazy(() => import("./pages/AttendanceActiveDB"));
const LateErlyDB = lazy(() => import("./pages/LateErlyDB"));
const routes = [
  {
    type: "collapse",
    name: "Dashboard",
    key: "dashboard",
    icon: "material-symbols:tile-large",
    route: "/dashboard",
    component: <Dashboard />,
  },
  {
    type: "collapse",
    name: "Branch",
    key: "branch",
    icon: "material-symbols:location-on",
    route: "/branch",
    component: "",
  },
  {
    type: "collapse",
    name: "CRM",
    key: "crm",
    icon: "material-symbols:my-location",
    route: "#",
    component: "",
    subMenu :[
      {
        name: "None",
        key: "none",
        route: "#",
        component: ""
      },
    ]
  },
  {
    type: "collapse",
    name: "Employee",
    key: "employees",
    icon: "mdi:account-group",
    subMenu: [
      {
        type: "collapse",
        name: "Employee List",
        key: "employee-list",
        icon: "mdi:clipboard-list",
        route: "/employee-list",
        component: <EmployeeDB />,
      },
      {
        type: "collapse",
        name: "Department",
        key: "department",
        icon: "mdi:office-building",
        route: "/department",
        component:<DepartmentDB/>,
      },
      {
        type: "collapse",
        name: "Position",
        key: "position",
        icon: "mdi:briefcase",
        route: "/position",
        component:<PositionDB/>
      },
      {
        type: "collapse",
        name: "Work Schedule",
        key: "work-schedule",
        icon: "mdi:calendar-clock",
        route: "/work-schedule",
        component:<WorkSkDB/>
      },
    ],
  },
  {
    type: "collapse",
    name: "Attendance",
    key: "attendance",
    icon: "material-symbols:work-history",
    route: "/attendance",
    subMenu :[
      {
        name: "Attendance",
        key: "attendance",
        icon: "mdi:account-clock",
        route: "/attendance",
        component: <AttendaceDB/>,
      },
      {
        name: "Attendace Request",
        key: "attendace-request",
        icon: "mdi:book-open-page-variant",
        route: "/attendace-request",
        component: <AttendanceRequestDB/>
      },
      {
        name: "Attendance Active",
        key: "attendace-active",
        icon: "mdi:check-circle",
        route: "/attendace-active",
        component: <AttendaceActiveDB/>
      },
      {
        name: "Late / Early Out",
        key: "late-early-out",
        icon: "mdi:clock-alert",
        route: "/late-early-out",
        component: <LateErlyDB/>
      },

    ]
  },
  // {
  //   type: "collapse",
  //   name: "ATTENDANCE",
  //   key: "attendace",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "Attendance",
  //       key: "attendance",
  //       route: "#",
  //       component: ""
  //     },
  //     {
  //       name: "Attendace Request",
  //       key: "attendace-request",
  //       route: "#",
  //       component: ""
  //     },
  //     {
  //       name: "Attendance Active",
  //       key: "aatendace-active",
  //       route: "#",
  //       component: ""
  //     },
  //     {
  //       name: "Late Come Early Out",
  //       key: "late-come-out",
  //       route: "#",
  //       component: ""
  //     },

  //   ]
  // },
  // {
  //   type: "collapse",
  //   name: "LEAVE",
  //   key: "leave",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "Leave Type",
  //       key: "leave-type",
  //       route: "#",
  //       component: ""
  //     },
  //     {
  //       name: "Leave Assign",
  //       key: "leave-assign",
  //       route: "#",
  //       component: ""
  //     },
  //     {
  //       name: "Leave Request",
  //       key: "leave-request",
  //       route: "#",
  //       component: ""
  //     },

  //   ]
  // },
  // {
  //   type: "collapse",
  //   name: "OVERTIME",
  //   key: "overtime",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "",
  //       key: "",
  //       route: "#",
  //       component: ""
  //     },
  //   ]
  // },
  // {
  //   type: "collapse",
  //   name: "PAYROLL",
  //   key: "payroll",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "",
  //       key: "",
  //       route: "#",
  //       component: ""
  //     },
  //   ]
  // },
  // {
  //   type: "collapse",
  //   name: "SETTINGS",
  //   key: "setting",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "User",
  //       key: "user",
  //       route: "#",
  //       component: ""
  //     },
  //     {
  //       name: "Roll",
  //       key: "roll",
  //       route: "#",
  //       component: ""
  //     },
  //   ]
  // },
  // {
  //   type: "collapse",
  //   name: "SETTINGS",
  //   key: "setting",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "User",
  //       key: "user",
  //       route: "#",
  //       component: ""
  //     },
  //     {
  //       name: "Roll",
  //       key: "roll",
  //       route: "#",
  //       component: ""
  //     },
  //   ]
  // },
  // {
  //   type: "collapse",
  //   name: "SHIFT",
  //   key: "shift",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "",
  //       key: "",
  //       route: "#",
  //       component: ""
  //     },

  //   ]
  // },
  // {
  //   type: "collapse",
  //   name: "NOTIFICATIONS",
  //   key: "notifications",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "",
  //       key: "",
  //       route: "#",
  //       component: ""
  //     },

  //   ]
  // },
  // {
  //   type: "collapse",
  //   name: "REPORTS",
  //   key: "reports",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "",
  //       key: "",
  //       route: "#",
  //       component: ""
  //     },

  //   ]
  // },
  // {
  //   type: "collapse",
  //   name: "HELPS",
  //   key: "helps",
  //   icon: "mingcute:user-2-fill",
  //   route: "#",
  //   component: "",
  //   subMenu :[
  //     {
  //       name: "",
  //       key: "",
  //       route: "#",
  //       component: ""
  //     },

  //   ]
  // },
];

export default routes;
