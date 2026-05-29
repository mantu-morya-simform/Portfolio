type UserDetailType = {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  bio: string;

  socialLinks: {
    github: string;
    linkedin: string;
  };

  stats: {
    projectsBuilt: string;
    yearsExperience: string;
    technologies: string;
  };

  resume: string;
};

const userDetails: UserDetailType = {
  name: "Mantu Kumar Morya",
  role: "Frontend Developer (React)",
  email: "mantukumar@gmail.com",
  phone: "+91 9649486218",
  location: "Ahmedabad, Gujarat, India",

  bio: `Passionate frontend developer focused on building 
  responsive and interactive web applications using 
  React and TypeScript.`,

  socialLinks: {
    github: "https://github.com/Mantu008",
    linkedin: "https://www.linkedin.com/in/mantu-kumar-morya-011927253/",
  },

  stats: {
    projectsBuilt: "10",
    yearsExperience: "2",
    technologies: "5",
  },

  resume: "./Mantu_Kumar_Morya_Resume.pdf",
};

export default userDetails;
