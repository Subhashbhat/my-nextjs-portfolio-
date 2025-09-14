'use client'; // This is required for client-side interactivity like useState and form handling

import type { NextPage } from 'next';
import Head from 'next/head';
import { useState } from 'react';

// Helper component for section titles
const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold text-center mb-12 text-white tracking-tight">{children}</h2>
);

// Header Component
const Header = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm text-white p-4 flex justify-between items-center sticky top-0 z-50 border-b border-gray-700">
      <a href="#hero" className="text-2xl font-bold hover:text-blue-400 transition-colors">Subhash</a>
      <nav className="hidden md:flex items-center">
        <a href="#about" className="mr-6 hover:text-blue-400 transition-colors">About</a>
        <a href="#skills" className="mr-6 hover:text-blue-400 transition-colors">Skills</a>
        <a href="#projects" className="mr-6 hover:text-blue-400 transition-colors">Projects</a>
        <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">Contact</a>
      </nav>
    </header>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section id="hero" className="text-center py-24 sm:py-32 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">Subhash</h1>
        <p className="text-xl md:text-2xl mt-4 text-gray-300">Software Engineer</p>
        <p className="text-lg mt-8 max-w-2xl mx-auto text-gray-400">
          Passionate about building modern web applications and continuously learning new technologies.
        </p>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-4 bg-gray-800">
      <div className="container mx-auto">
        <SectionTitle>About Me</SectionTitle>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto text-center leading-relaxed">
          I am a passionate and driven Software Engineer with 1.8 years of hands-on experience in the IT industry. I specialize in building robust and scalable applications, with a strong focus on both front-end and full-stack development. My journey includes working on diverse projects, from client-facing front-end tasks to complex backend API development and even collaborating on cloud deployments. I am a quick learner and thrive in environments that challenge me to expand my skill set.
        </p>
      </div>
    </section>
  );
};

// Skills Section
const SkillsSection = () => {
  const skills = [
    { name: 'Next.js 15', category: 'Frontend' },
    { name: 'React', category: 'Frontend' },
    { name: 'TypeScript', category: 'Frontend' },
    { name: 'Tailwind CSS', category: 'Frontend' },
    { name: 'Node.js (Express)', category: 'Backend' },
    { name: 'MongoDB', category: 'Backend' },
    { name: 'AWS S3', category: 'Cloud & DevOps' },
    { name: 'Azure (ACR, ACA)', category: 'Cloud & DevOps' },
    { name: 'Docker', category: 'Cloud & DevOps' },
    { name: 'Git', category: 'Other' },
    { name: 'API Integration', category: 'Other' },
    { name: 'Search Functionality', category: 'Other' },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gray-900">
      <div className="container mx-auto">
        <SectionTitle>Skills & Technologies</SectionTitle>
        <div className="flex flex-wrap justify-center max-w-4xl mx-auto gap-3">
          {skills.map((skill) => (
            <div key={skill.name} className="bg-gray-800 text-gray-300 py-2 px-4 rounded-lg text-sm font-medium">
              {skill.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Projects Section
const ProjectsSection = () => {
  const projects = [
    { name: 'Virtue VR', description: 'Current full-stack project using Next.js 15, TypeScript, Tailwind CSS, Node.js (Express), and MongoDB. Responsible for both front-end and back-end development, service maintenance, and collaboration on Azure deployment.', duration: 'Ongoing' },
    { name: 'Curie', description: 'A GenAI project where I was the front-end developer, building a chatbot interface, user forms, and menu screens with React 18.', duration: '3 months' },
    { name: 'Evart', description: 'A backend development role where I wrote APIs and worked with AWS S3 buckets.', duration: '3.5 months' },
    { name: 'Gigmonk', description: 'A front-end developer role on a client project using React 12.', duration: '4 months' },
    { name: 'E-signature', description: 'A front-end project for a blockchain-based application.', duration: '3 months' },
    { name: 'Chaipoint', description: 'A front-end development task where I independently managed a client requirement for a "Terms and Conditions" page.', duration: '4 days' },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gray-800">
      <div className="container mx-auto">
        <SectionTitle>Projects</SectionTitle>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div key={project.name} className="bg-gray-900 p-6 rounded-lg shadow-lg hover:shadow-blue-500/20 transform hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
              <p className="text-gray-400 flex-grow">{project.description}</p>
              <p className="text-sm text-gray-500 mt-4 font-mono">{project.duration}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gray-900">
      <div className="container mx-auto">
        <SectionTitle>Contact Me</SectionTitle>
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-gray-800 p-8 rounded-lg">
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-300 mb-2">Name</label>
            <input type="text" id="name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-300 mb-2">Email</label>
            <input type="email" id="email" value={formData.email} onChange={handleChange} required className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
            <textarea id="message" rows={4} value={formData.message} onChange={handleChange} required className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
          </div>
          <div className="text-center">
            <button type="submit" disabled={status === 'sending'} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors w-full disabled:bg-gray-500">
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </div>
          {status === 'success' && <p className="text-green-400 mt-4 text-center">Message sent successfully!</p>}
          {status === 'error' && <p className="text-red-400 mt-4 text-center">An error occurred. Please try again.</p>}
        </form>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 text-center border-t border-gray-800">
      <div className="flex justify-center space-x-6 mb-4">
        <a href="https://linkedin.com/...." target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">LinkedIn</a>
        <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">GitHub (Placeholder)</a>
      </div>
      <p className="text-gray-500">Email: your-email@example.com (Placeholder)</p>
      <p className="text-gray-500">Phone: (123) 456-7890 (Placeholder)</p>
      <p className="mt-6 text-sm text-gray-600">&copy; {new Date().getFullYear()} Subhash. All rights reserved.</p>
    </footer>
  );
};


const Home: NextPage = () => {
  return (
    <div className="bg-gray-900">
      <Head>
        <title>Subhash - Software Engineer</title>
        <meta name="description" content="Portfolio of Subhash, a software engineer." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
