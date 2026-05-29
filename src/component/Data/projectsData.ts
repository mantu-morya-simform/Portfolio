const projectsData = [
  {
    id: 1,
    title: "Car Detail and Management System",
    description:
      "A robust, full-stack web application designed to simplify the management of car information, service history, and user data. Built on the modern MERN stack with a responsive and sleek interface.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "Typescript",
      "Tailwind CSS",
    ],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/car-man.png?raw=true",
    link: "https://car-detail-and-management-system-fr.vercel.app/",
    github: "https://github.com/Mantu008/Car-Detail-and-Management-System",
    featured: true,
  },
  {
    id: 2,
    title: "Online Leave Management System",
    description:
      "A web-based leave management system where employees apply for leave, and managers approve or reject requests. Features real-time notifications and automatic holiday blocking.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "Typescript",
      "Tailwind CSS",
    ],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/leave-managemant.png?raw=true",
    link: "https://online-leave-management-system-for-phi.vercel.app/",
    github:
      "https://github.com/Mantu008/Online-Leave-Management-System-for-Organizations",
    featured: true,
  },
  {
    id: 3,
    title: "Matrix",
    description:
      "Advanced product packing management system that automates product-to-box assignments and generates labeled PDF packing cards, streamlining order fulfillment.",
    technologies: ["React", "Node.js", "MySQL", "Hono", "Tailwind CSS"],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/matrix.png?raw=true",
    link: "https://vergin-matrix-frontend.vercel.app/",
    github: "",
    featured: true,
  },
  {
    id: 4,
    title: "KiteFoot",
    description:
      "Dynamic Shoe E-Commerce platform featuring category-wise shoe listings, seamless browsing, advanced filtering options, and an intuitive user interface.",
    technologies: ["React", "React Router", "Tailwind CSS"],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/kitefoot.png?raw=true",
    link: "https://kitefoot.vercel.app/",
    github: "",
    featured: false,
  },
  {
    id: 5,
    title: "NextAuth v5",
    description:
      "Implemented advanced authentication in Next.js using NextAuth v5, integrating OAuth, JWT, and session management for secure user authentication.",
    technologies: ["Next.js", "NextAuth.js", "OAuth", "JWT", "Tailwind CSS"],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/nextauth.png?raw=true",
    link: "https://next-auth-v5-six-lake.vercel.app/login",
    github: "https://github.com/Mantu008/NEXT-AUTH-V5",
    featured: false,
  },
  {
    id: 6,
    title: "VaultX",
    description:
      "Web-based platform for uploading, categorizing, and exploring event-based images and videos like Weddings, Birthdays, and Mehandi.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "Typescript",
      "Cloudinary",
    ],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/vaultx.png?raw=true",
    link: "https://vault-x-gamma.vercel.app/",
    github: "https://github.com/Mantu008/VaultX-",
    featured: false,
  },
  {
    id: 7,
    title: "Hotel Booking",
    description:
      "Responsive Hotel Booking frontend featuring detailed hotel specifications, amenities, image galleries, and advanced filtering options.",
    technologies: ["React", "Tailwind CSS", "Axios", "React Router"],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/hotel-booking.png?raw=true",
    link: "https://web-horizon-hackthone.vercel.app/",
    github: "https://github.com/Mantu008/Web-Horizon-Hackthone",
    featured: false,
  },
  {
    id: 8,
    title: "E-Commerce Backend",
    description:
      "Full CRUD functionality with secure JWT-based authentication using Express.js and MongoDB, enabling efficient user and product management.",
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT"],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/backend.png?raw=true",
    link: "https://e-commerce-mern-frontant.vercel.app/",
    github: "https://github.com/Mantu008/E-commerce-Backend",
    featured: false,
  },
  {
    id: 9,
    title: "E-Commerce Auth0",
    description:
      "Feature-rich E-Commerce platform using React and Redux Toolkit, integrating Auth0 for secure authentication and React Router for navigation.",
    technologies: ["React.js", "Redux Toolkit", "Auth0", "Tailwind CSS"],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/ecommerce-auth0.png?raw=true",
    link: "http://e-commerce-react-ecru-eta.vercel.app",
    github: "https://github.com/Mantu008/E-Commerce-REACT",
    featured: false,
  },
  {
    id: 10,
    title: "Quotation System",
    description:
      "Web-based quotation management system with a clean UI and robust backend, enabling users to create, manage, and share customer quotations efficiently.",
    technologies: ["React", "Node.js", "MySQL", "Hono", "Typescript"],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/quot.png?raw=true",
    link: "https://quotation-system-ten.vercel.app/",
    github: "",
    featured: false,
  },
  {
    id: 11,
    title: "Walk Safe",
    description:
      "Safety app enabling users to report incidents, share unsafe locations, access real-time alerts, chat 24/7, and securely interact through JWT authentication.",
    technologies: ["React", "Node.js", "MySQL", "Hono", "Typescript"],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/walk-safe.png?raw=true",
    link: "https://walk-safe.netlify.app/",
    github: "https://github.com/Mantu008/Walk-Safe",
    featured: false,
  },
  {
    id: 12,
    title: "Simple E-Commerce",
    description:
      "Fully responsive Electronic E-Commerce website using HTML, CSS, JavaScript, and Bootstrap, emphasizing modern front-end design.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    image:
      "https://github.com/Mantu008/Professional-Portfolio/blob/main/public/ecommerce-simple.png?raw=true",
    link: "https://mantu008.github.io/EComerce/",
    github: "https://github.com/Mantu008/EComerce",
    featured: false,
  },
];

export default projectsData;
