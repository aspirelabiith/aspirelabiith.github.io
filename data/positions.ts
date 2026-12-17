import { Position } from "../lib/types";

const positions: Position[] = [
  {
    title: "Project Intern (Robotics)",
    status: "open",
    description:
      "Three Project Intern positions for B.Tech. graduates. The work spans robotics, computer vision, perception, autonomy, edge AI, control systems, mechanical fabrication and assembly. Shortlisted candidates will be called for an online interview.",
    facts: [
      ["Apply by", "28 December 2026, 6:00 PM IST"],
      ["Stipend", "₹20,000/month"],
      ["Duration", "3 months, extendable by 3 months based on performance"],
      ["Joining", "4 January 2027"],
      [
        "Eligibility",
        "B.Tech. with at least 60% marks in Mechanical, Electronics & Communication, Electrical, Robotics & Automation, or Robotics & AI",
      ],
      ["Accommodation", "On-campus accommodation is not available"],
    ],
    apply: {
      label: "Apply via the form",
      href: "https://forms.gle/U72daMfGJ4RUnmVG8",
    },
    pdf: "/positions/Project_Intern_Advertisement_ASPIRE_Lab_IITH.pdf",
  },
  {
    title: "Internships",
    status: "open",
    description:
      "We are actively looking for interns who are enthusiastic and passionate about building things, very good at coding, CAD / Solid modeling, mechanical fabrication, electronics / embedded systems, computer or robot vision, and deep learning. If you are interested and have some of these skills, please write to us with your detailed CV.",
    apply: { label: "Contact details", href: "/people" },
    image: "/positions/internships.webp",
  },
  {
    title: "PhD/Research Scholar",
    status: "open",
    description:
      "Admitted formally through the Department of Artificial Intelligence (AI) notification.",
    apply: {
      label: "AI department admissions",
      href: "https://ai.iith.ac.in",
    },
    image: "/positions/phd.webp",
  },
  {
    title: "Project Assistant",
    status: "closed",
    description:
      "We are hiring a Junior Project Assistant (Rs 18,200/month consolidated) to work on robotics research. Requires a BTech in Mechanical, Mechatronics, Robotics, Electrical, or Electronics & Communications Engineering with relevant experience. Applications close 31st August 2026. See full details in the",
    link: "https://iith.ac.in/assets/files/careers/staff/Advertisement-for-Junior-Project-Assistant.pdf",
    linkText: "advertisement (PDF)",
  },
];

export { positions };
