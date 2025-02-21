import colors from "../assets/theme/base/colors";

const userMenuItems = [
    {
        id:1,
        title:"View Profile",
        icon:"mingcute:user-2-fill",
        color:colors.submenuprofile.default,
        route: "/dashboard",
    },
    {
        id:2,
        title:"Logout",
        icon:"material-symbols:logout",
        color:colors.error.main,
        route: "/logout",
    }
]

export default userMenuItems;