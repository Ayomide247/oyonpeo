import { clsx, type ClassValue } from "clsx";
import {
  Bolt,
  Eye,
  Fan,
  Flag,
  Handshake,
  Target,
  TrendingUp,
  Users,
  Network,
  Computer,
} from "lucide-react";
import { twMerge } from "tailwind-merge";

import {
  automate,
  banner1,
  banner2,
  banner3,
  banner4,
  banner5,
  banner6,
  worldmap,
  ceo,
  meter,
  partner1,
  partner2,
  partner3,
  partner4,
  partner5,
  petroleum,
  power,
  ship,
  team1,
  team2,
  team3,
  team4,
  testimonia,
  thermometer,
  woman1,
  woman2,
  oyo,
  oyo2,
  oyo10,
} from "@/assets";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type CardData = {
  id: number;
  title: string;
  subtitle: string;
  Icon: React.ElementType;
  bg?: string;
};

const titlesData = [
  {
    id: 1,
    title: "Oriyomi Hamzat, Agidigbo",
    subtitle:
      "Oriyomi Hamzat, Agidigbo is contesting for OYO Gov. and has a movement OYO N Pe O (OYO IS CALLING YOU)",
    bg: banner1,
  },
  {
    id: 2,
    title: "People centered leader",
    subtitle:
      "Oriyomi Hamzat, Agidigbo is a people-centered leader who prioritizes the needs and aspirations of the citizens of Oyo State. He is committed to fostering inclusive development, ensuring that the voices of all communities are heard and represented in his governance approach.",
    bg: banner4,
  },
  {
    id: 3,
    title: "Parent / Guardian Monitoring App.",
    subtitle:
      "Oriyomi Hamzat, Agidigbo is dedicated to leveraging technology for the betterment of Oyo State. He has introduced a Parent/Guardian Monitoring App that empowers parents and guardians to actively participate in their children's education and well-being, fostering a stronger connection between families and schools.",
    bg: worldmap,
  },
  {
    id: 4,
    title: "Full autonomy, Local Government",
    subtitle:
      "Power truly must be passed to the people. And it is my mandate, come 2027, to ensure full local government autonomy and intelligent delivery of democratic dividends.",
    bg: banner3,
  },
  {
    id: 5,
    title: "Solving Systemic Problems",
    subtitle:
      "Oriyomi Hamzat, Agidigbo is committed to solving systemic problems in Oyo State through innovative and sustainable solutions. He aims to address issues such as infrastructure development, healthcare, education, and economic growth by implementing effective policies and fostering collaboration among stakeholders.",
    bg: banner2,
  },
];
export { titlesData };

const homeSectionData = [
  { id: 1, title: "Digital Inclusivity", bg: oyo, Icon: Network },
  { id: 3, title: "Vatual Learning", bg: oyo10, Icon: Computer },
  { id: 2, title: "Sport & Youth", bg: oyo2, Icon: Fan },
];

export { homeSectionData };

export const HomeInnovationData: CardData[] = [
  {
    id: 1,
    title: "Student Digital Registration",
    subtitle:
      "Unique student ID, full biodata, school, class, and parent/guardian details. This system ensures accurate record-keeping, enhances communication between schools and parents, and promotes transparency in the education sector.",
    Icon: Users,
  },
  {
    id: 2,
    title: "Parent / Guardian Monitoring",
    subtitle:
      "Parents can view attendance, results, teacher comments, and school notifications. This feature fosters parental involvement in their children's education, promotes accountability, and strengthens the partnership between schools and families.",
    Icon: Bolt,
  },
  {
    id: 3,
    title: "Student Attendance System",
    subtitle:
      "Daily attendance recorded by teachers with instant absence alerts to parents. This system promotes regular attendance, enhances student safety, and allows parents to stay informed about their children's school attendance patterns.",
    Icon: TrendingUp,
  },
  {
    id: 4,
    title: "Teacher Attendance Tracking",
    subtitle:
      "Teachers clock in/out with attendance reports visible to school administrators and government. This system ensures accountability, promotes punctuality among teachers, and allows for efficient management of human resources in the education sector.",
    Icon: Handshake,
  },
  {
    id: 5,
    title: "Teacher Attendance Tracking",
    subtitle:
      "Teachers clock in/out with attendance reports visible to school administrators and government. This system ensures accountability, promotes punctuality among teachers, and allows for efficient management of human resources in the education sector.",
    Icon: Handshake,
  },
  {
    id: 6,
    title: "Teacher Attendance Tracking",
    subtitle:
      "Teachers clock in/out with attendance reports visible to school administrators and government. This system ensures accountability, promotes punctuality among teachers, and allows for efficient management of human resources in the education sector.",
    Icon: Handshake,
  },
  {
    id: 4,
    title: "Teacher Attendance Tracking",
    subtitle:
      "Teachers clock in/out with attendance reports visible to school administrators and government. This system ensures accountability, promotes punctuality among teachers, and allows for efficient management of human resources in the education sector.",
    Icon: Handshake,
  },
];

export const homeMisionData: CardData[] = [
  {
    id: 1,
    title: "Health & Welfare",
    subtitle:
      "We improve community health and well-being through quality healthcare, wellness initiatives, and supportive social programs.",
    Icon: Eye,
  },
  {
    id: 2,
    title: "Education & Skills",
    subtitle:
      "We empower individuals through accessible education and skills training, fostering lifelong learning and economic opportunity.",
    Icon: Handshake,
  },
  {
    id: 3,
    title: "Infrastructure",
    subtitle:
      "We build and maintain essential infrastructure to support economic growth, enhance connectivity, and improve quality of life.",
    Icon: Target,
  },
  {
    id: 4,
    title: "Agriculture",
    subtitle:
      "We promote sustainable agriculture practices, support farmers, and enhance food security through innovation and resource management.",
    Icon: Flag,
  },
];

export const homeSolutionsData: CardData[] = [
  {
    id: 1,
    title: "Student Digital Registration",
    subtitle:
      "Unique student ID, full biodata, school, class, and parent/guardian details.",
    bg: thermometer,
    Icon: Handshake,
  },
  {
    id: 2,
    title: "Parent / Guardian Monitoring",
    subtitle:
      "Parents can view attendance, results, teacher comments, and school notifications",
    bg: meter,
    Icon: Handshake,
  },
  {
    id: 3,
    title: "Student Attendance System",
    subtitle:
      "Daily attendance recorded by teachers with instant absence alerts to parents.",
    bg: ship,
    Icon: Handshake,
  },
  {
    id: 4,
    title: "Teacher Attendance Tracking",
    subtitle:
      "Teachers clock in/out with attendance reports visible to school administrators and government.",
    bg: power,
    Icon: Handshake,
  },
  {
    id: 5,
    title: "Result & Academic Records",
    subtitle:
      "Continuous assessment, exam results, and downloadable term report cards.",
    bg: automate,
    Icon: Handshake,
  },
  {
    id: 6,
    title: "School Communication & Feedback",
    subtitle:
      "Announcements, notifications, and feedback channel between schools, parents, and government",
    bg: petroleum,
    Icon: Handshake,
  },
  {
    id: 7,
    title: "Government Monitoring Dashboard",
    subtitle:
      "Oyo State Government can monitor school attendance, teacher presence, and overall school performance.",
    bg: petroleum,
    Icon: Handshake,
  },
];

export const homeOurProjectsData: CardData[] = [
  {
    id: 1,
    title: "Fast Access",
    subtitle:
      "Autonomy in local government is key to delivering real impact to the people. While resources often remain concentrated at higher levels, true development happens at the grassroots. Local councils are the closest to the people and serve as the most effective channel for reaching communities directly.",
    bg: oyo,
    Icon: Handshake,
  },
  {
    id: 2,
    title: "Chemical Se",
    subtitle:
      "We are committed to full local government autonomy, empowering councils to deliver efficiently. Our focus is grassroots development—enhancing infrastructure, healthcare, education, power, and essential services—supported by real-time monitoring to ensure accessibility, reliability, and impact across all communities.",
    bg: banner1,
    Icon: Handshake,
  },
  {
    id: 3,
    title: "Industrial Economy",
    subtitle:
      "No community will be left behind. Every local government, whether in Tede, Ibarapa, Otu, or Ogbomoso, will experience equal attention, fairness, and measurable progress. Through transparency, accountability, and collaboration, we will ensure that the true dividends of democracy reach every citizen.",
    bg: worldmap,
    Icon: Handshake,
  },
];

export const homeTeamData: CardData[] = [
  {
    id: 1,
    title: "Alan Curtis",
    subtitle: "Tech Adviser",
    bg: team1,
    Icon: Handshake,
  },
  {
    id: 2,
    title: "Charles Luke",
    subtitle: "Senior Engineering",
    bg: team2,
    Icon: Handshake,
  },
  {
    id: 3,
    title: "Maria Davies",
    subtitle: "Partner-Chief",
    bg: team3,
    Icon: Handshake,
  },
  {
    id: 4,
    title: "James Sienna",
    subtitle: "Director & CEO",
    bg: team4,
    Icon: Handshake,
  },
];

const homeGalleryData = [
  {
    id: 1,
    bg: banner1,
  },
  {
    id: 2,
    bg: banner3,
  },
  {
    id: 3,
    bg: banner4,
  },
  {
    id: 6,
    bg: banner6,
  },
  {
    id: 7,
    bg: banner4,
  },
  {
    id: 8,
    bg: banner5,
  },
];
export { homeGalleryData };

export const homeTestimoniaData: CardData[] = [
  {
    id: 1,
    title: "Fast Access",
    subtitle: "Lightning Speed updates and seamless performance. ",
    bg: ceo,
    Icon: Handshake,
  },
  {
    id: 2,
    title: " Easy to Use",
    subtitle: "Designed for everyone, simple and intuitive navigation",
    bg: woman1,
    Icon: Handshake,
  },
  {
    id: 3,
    title: "Secure",
    subtitle: "Your privacy and data are always protected",
    bg: testimonia,
    Icon: Handshake,
  },
  {
    id: 4,
    title: "Real-Time Updates",
    subtitle: "Stay informed with live information from Oyo state.",
    bg: woman2,
    Icon: Handshake,
  },
];
const homePartnerData = [
  {
    id: 1,
    bg: partner1,
  },
  {
    id: 2,
    bg: partner2,
  },
  {
    id: 3,
    bg: partner3,
  },
  {
    id: 4,
    bg: partner4,
  },
  {
    id: 5,
    bg: partner5,
  },
];
export { homePartnerData };
