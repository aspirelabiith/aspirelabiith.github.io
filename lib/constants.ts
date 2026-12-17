export const SITE_CONFIG = {
  name: "ASPIRE Lab",
  fullName:
    "Autonomous Systems, Perception, Intelligence, Robotics, and Exploration",
  baseUrl: "https://aspirelabiith.github.io",
  department: "Department of Artificial Intelligence",
  institution: "IIT Hyderabad",
  address: {
    line1: "C-205, MAE Block",
    line2: "Department of Artificial Intelligence",
    line3: "IIT Hyderabad",
    line4: "Kandi, Sangareddy, Telangana - 502284",
  },
} as const;

export const NAV_ITEMS = [
  { title: "Home", url: "/" },
  { title: "People", url: "/people" },
  { title: "Publications", url: "/publications" },
  { title: "Projects", url: "/projects" },
  { title: "Positions", url: "/positions" },
  { title: "News", url: "/news" },
  { title: "Visit", url: "/visit" },
] as const;

export const SOCIAL_LINKS = [
  {
    name: "IIT Hyderabad",
    url: "https://www.iith.ac.in",
    icon: "Home" as const,
  },
  {
    name: "AI Department",
    url: "https://ai.iith.ac.in",
    icon: "GraduationCap" as const,
  },
  {
    name: "Dr. R Prasanth Kumar",
    url: "https://people.iith.ac.in/rpkumar/",
    icon: "User" as const,
  },
] as const;
