// All the text/content lives here. Edit this file to change the website content.

export const sectionIntro =
  "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem";

export const socialLinks = [
  { label: "X", icon: "fa-brands fa-x-twitter", href: "#" },
  { label: "Facebook", icon: "fa-brands fa-facebook-f", href: "#" },
  { label: "Instagram", icon: "fa-brands fa-instagram", href: "#" },
  { label: "LinkedIn", icon: "fa-brands fa-linkedin", href: "#" },
];

export const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Resume", href: "#resume" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  {
    label: "Dropdown",
    href: "#",
    children: [
      { label: "Dropdown 1", href: "#" },
      { label: "Dropdown 2", href: "#" },
    ],
  },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: "5+", label: "Years Experience" },
  { value: "100+", label: "Projects Completed" },
  { value: "50+", label: "Happy Clients" },
];

export const aboutInfo = [
  { label: "Name", value: "Eliot Johnson" },
  { label: "Phone", value: "+123 456 7890" },
  { label: "Age", value: "26 Years" },
  { label: "Email", value: "email@example.com" },
  { label: "Occupation", value: "Lorem Engineer" },
  { label: "Nationality", value: "Ipsum" },
];

const skillText =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia eum deleniti consectetur.";

export const skills = [
  { name: "HTML", percent: 20, text: skillText },
  { name: "CSS", percent: 90, text: skillText },
  { name: "CSS", percent: 60, text: skillText },
  { name: "CSS", percent: 80, text: skillText },
];

export const workExperience = [
  {
    place: "Elliam Industries",
    period: "Jun, 2020 - Current",
    title: "Project Lead",
    text: "Quia notes sequi est occaecati aut. Repudiandae et iusto quae reiciendis et quia.",
  },
  {
    place: "Nullam Corp",
    period: "2019 - 2020",
    title: "Senior graphic design specialist",
    text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
    bullets: [
      "Lead in the design, development, and implementation of the graphic, layout, and production communication materials",
      "Delegate tasks to the 7 members of the design team",
      "Supervise the assessment of all graphic materials",
      "Supervise the assessment of all graphic materials",
    ],
  },
  {
    place: "Stepping Stone Ltd.",
    period: "2015 - 2019",
    title: "Graphic design specialist",
    text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
  },
];

export const education = [
  {
    place: "Vestibulum University",
    period: "2017 - 2019",
    title: "Diploma in Consequat",
    text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
  },
  {
    place: "Nullam Corp",
    period: "2020 - 2022",
    title: "Master of Fine Arts & Graphic Design",
    text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
  },
  {
    place: "Vestibulum University",
    period: "2015 - 2019",
    title: "Bachelor of Fine Arts & Graphic Design",
    text: "Curabitur ullamcorper ultricies nisi nam eget dui etiam rhoncus maecenas tempus.",
  },
];

export const portfolioFilters = ["All Work", "Web Design", "Graphics", "Motion", "Branding"];

export const portfolioItems = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  category: "Web Design",
  title: "Modern Dashboard Interface",
  text: "Maecenas faucibus mollis interdum posuere consectetur.",
  image: "/assets/img/profile-square-2.webp",
}));

export const testimonial = {
  title: "Impedit dolor facilis nulla",
  paragraphs: [
    "Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minimtempor labore quem eram duis noster aute amet eram fore eram fore quis veniam duis minimtempor labore quem eram duis noster aute amet eram fore quis sint minim.",
    "Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minimtempor labore quem eram duis noster aute amet eram fore eram fore veniam duis minimtempor labore quem eram duis noster aute amet eram fore quis sint minim.",
    "Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minimtempor labore quem eram duis noster aute amet eram fore quis sint minimEnim nisi quem export duis labore cillum veniam duis minimtempor labore quem eram duis noster aute amet eram fore quis sint minim.",
  ],
  name: "Jena Karlis",
  role: "Store Owner",
  image: "/assets/img/profile-square-2.webp",
};

export const services = Array.from({ length: 4 }, (_, i) => ({
  id: i + 1,
  icon: "fa-solid fa-chart-line",
  title: "Eget nulla facilisi etiam",
  text: "Vestibulum morbi blandit cursus risus at ultrices mi.",
}));

export const faqs = Array.from({ length: 4 }, (_, i) => ({
  id: i + 1,
  question: "Non consectetur a erat nam at lectus urna duis?",
  answer:
    "Feugiat pretium nibh ipsum consequat. Tempus iaculis urna id volutpat lacus laoreet non curabitur gravida.",
}));

export const contactInfo = [
  { icon: "fa-regular fa-envelope", text: "ruskannm@gmail.com" },
  { icon: "fa-solid fa-phone", text: "0761753299" },
  { icon: "fa-solid fa-location-dot", text: "86/1,gps road,nintavur-22" },
];
