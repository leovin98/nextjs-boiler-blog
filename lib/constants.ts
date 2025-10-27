import {
  RiGithubFill,
  RiInstagramFill,
  RiFacebookBoxFill,
  RiLinkedinBoxFill,
} from "react-icons/ri";

export const socialItems = [
  {
    name: "linkedin",
    icon: RiLinkedinBoxFill,
    href: "https://www.linkedin.com/in/leovin-huang/",
  },
  {
    name: "github",
    icon: RiGithubFill,
    href: "https://github.com/leovin98",
  },
  // {
  //   name: "instagram",
  //   icon: RiInstagramFill,
  //   href: "https://www.instagram.com/leovin.98/",
  // },

  // {
  //   name: "facebook",
  //   icon: RiFacebookBoxFill,
  //   href: "https://www.facebook.com/leovin.huang",
  // },
];

export const myProfile = {
  name: "Leovin",
  url: "https://leovin404.vercell.app",
  description: "Next.Js boiler plate blog using velite, tailwind, and shadcn",
  author: "Leovin",
  links: {
    github: "https://github.com/leovin98",
    personalSite: "https://leovin404.vercell.app",
  },
};

export type MyProfile = typeof myProfile;
