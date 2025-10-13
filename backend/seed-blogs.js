import mongoose from 'mongoose';
import Blog from './src/models/Blog.js';

// MongoDB connection URL
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

const dummyBlogs = [
  {
    title: "My Journey into Deep Learning and Computer Vision",
    description: "Exploring the fascinating world of deep learning and computer vision through practical projects and research experiences.",
    content: `
      <p>My fascination with deep learning and computer vision began during my undergraduate studies at BRAC University. As someone deeply interested in how machines can understand and interpret visual information, I found myself drawn to the incredible possibilities that deep learning offers in this field.</p>

      <h2>The Beginning: U-Net Architecture</h2>
      <p>One of my first major projects involved working with the U-Net architecture for medical image segmentation. This revolutionary architecture, designed specifically for biomedical image segmentation, opened my eyes to the potential impact of AI in healthcare.</p>

      <h2>Practical Applications</h2>
      <p>Through various projects, I've had the opportunity to work on:</p>
      <ul>
        <li>Medical image segmentation using U-Net</li>
        <li>Object detection in real-time video streams</li>
        <li>Facial recognition systems</li>
        <li>Image classification for industrial applications</li>
      </ul>

      <h2>Research and Future Directions</h2>
      <p>Currently, I'm exploring more advanced architectures and techniques in computer vision. The field is rapidly evolving, and I'm excited to be part of this journey, contributing to the advancement of AI technology.</p>
    `,
    coverImage: "/images/projects/unet.png",
    tags: ["Deep Learning", "Computer Vision", "AI", "U-Net", "Research"],
    readTime: 8
  },
  {
    title: "The Impact of Robotics in Modern Education",
    description: "Reflecting on how robotics education is shaping the next generation of engineers and problem solvers.",
    content: `
      <p>Throughout my academic journey and teaching experiences, I've witnessed firsthand the transformative power of robotics education. This post explores how robotics is revolutionizing the way we teach and learn technical concepts.</p>

      <h2>Why Robotics in Education?</h2>
      <p>Robotics offers a unique blend of various disciplines:</p>
      <ul>
        <li>Programming and computational thinking</li>
        <li>Mechanical engineering principles</li>
        <li>Electronic system design</li>
        <li>Problem-solving skills</li>
      </ul>

      <h2>My Teaching Experience</h2>
      <p>As an instructor, I've seen students light up with excitement when their first robot comes to life. This hands-on experience is invaluable in building confidence and interest in STEM fields.</p>

      <h2>Future of Robotics Education</h2>
      <p>Looking ahead, robotics education will play an even more crucial role in preparing students for the increasingly automated world. The skills learned through robotics projects are directly applicable to real-world challenges.</p>
    `,
    coverImage: "/images/dummys/work in progress.png",
    tags: ["Robotics", "Education", "STEM", "Teaching", "Technology"],
    readTime: 6
  },
  {
    title: "Building a Modern Portfolio Website with Next.js",
    description: "A technical deep dive into creating a responsive, modern portfolio website using Next.js and MongoDB.",
    content: `
      <p>In this blog post, I'll share my experience building a modern portfolio website using Next.js, MongoDB, and other cutting-edge technologies. I'll discuss the technical decisions, challenges faced, and solutions implemented.</p>

      <h2>Technology Stack</h2>
      <p>For this project, I chose:</p>
      <ul>
        <li>Next.js for the frontend framework</li>
        <li>MongoDB for the database</li>
        <li>Tailwind CSS for styling</li>
        <li>Express.js for the backend API</li>
      </ul>

      <h2>Key Features Implemented</h2>
      <p>Some of the main features include:</p>
      <ul>
        <li>Dynamic project showcase</li>
        <li>Blog system with markdown support</li>
        <li>Dark mode implementation</li>
        <li>Responsive design for all devices</li>
        <li>Contact form with email integration</li>
      </ul>

      <h2>Performance Optimizations</h2>
      <p>Special attention was paid to performance optimization, including:</p>
      <ul>
        <li>Image optimization</li>
        <li>Code splitting</li>
        <li>Server-side rendering</li>
        <li>Caching strategies</li>
      </ul>
    `,
    coverImage: "/images/cover-placeholder.jpg",
    tags: ["Web Development", "Next.js", "MongoDB", "React", "Portfolio"],
    readTime: 10
  }
];

async function seedBlogs() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing blogs
    await Blog.deleteMany({});
    console.log('Cleared existing blogs');

    // Insert dummy blogs
    const createdBlogs = await Blog.create(dummyBlogs);
    console.log('Created dummy blogs:', createdBlogs.map(blog => blog.title));

    console.log('Seeding completed successfully');
  } catch (error) {
    console.error('Error seeding blogs:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the seeding function
seedBlogs();