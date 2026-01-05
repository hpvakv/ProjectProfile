import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import connectDB from './config/mongodb.js';

dotenv.config();

const seedProjects = [
  {
    title: "Intelligent WhatsApp Reply Engine",
    date: "Jan 2024 - Present",
    description: "MERN-based WhatsApp automation with 99% session stability, intent detection (95% accuracy), and NLP tone-matching that boosted multilingual response correctness by ~60%.",
    tags: ["React.js", "Node.js", "MongoDB", "NLP"],
    githubUrl: "https://github.com/ankitverma969",
    liveDemoUrl: "#",
    featured: true,
    order: 1
  },
  {
    title: "InternshipHub Platform",
    date: "Jun 2025 - Aug 2025",
    description: "Secure multi-role platform (Admin, Supervisor, Student) with real-time messaging, cutting manual work by 40% and communication delays by 50%.",
    tags: ["React.js", "Express.js", "Socket.io"],
    githubUrl: "https://github.com/ankitverma969",
    liveDemoUrl: "#",
    featured: true,
    order: 2
  },
  {
    title: "Freelance MERN Applications",
    date: "Jan 2024 - Present",
    description: "Delivered 5+ MERN applications, improving load times by 40%, engineered 10+ reusable React components, and integrated APIs like OAuth & Razorpay.",
    tags: ["React.js", "Node.js", "MongoDB", "JWT"],
    githubUrl: "https://github.com/ankitverma969",
    liveDemoUrl: "#",
    featured: false,
    order: 3
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    const existingProjects = await Project.find();

    if (existingProjects.length > 0) {
      console.log('Projects already exist in database. Skipping seed.');
      process.exit(0);
    }

    await Project.insertMany(seedProjects);
    console.log('Successfully seeded projects!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
