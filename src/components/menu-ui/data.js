export const menus = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "Profile",
    to: "/profile",
    children: [
      {
        label: "Details",
        to: "details",
        children: [
          {
            label: "Location",
            to: "location",
            children:[
              {
                label:"City",
                to:"city"
              }
            ]
          },
        ],
      },
    ],
  },
  {
    label: "Settings",
    to: "/settings",
    children: [
      {
        label: "Account",
        to: "/account",
        children:[
          {
            label: "LogOut",
            to: "logout"
          }
        ]
      },
      {
        label: "Security",
        to: "/security",
        children: [
          {
            label: "Login",
            to: "/login",
          },
          {
            label: "Sign Up",
            to: "/signUp",
          },
        ],
      },
    ],
  },
];

export default menus;
