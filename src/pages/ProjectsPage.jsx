import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProjectCard from '@/components/ProjectCard.jsx';

function ProjectsPage() {
  const projects = [
    {
      title: 'DependencyGuard',
      description:
        'An autonomous AI-powered dependency vulnerability patching platform that helps developers identify and fix security vulnerabilities in their project dependencies. It scans GitHub repositories using OSV, generates dependency patches, validates changes inside Docker sandbox environments, runs tests, and automatically creates pull requests when validation succeeds.',
      techStack: [
        'React.js',
        'Next.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'GitHub API',
        'OSV API',
        'Docker',
        'Tailwind CSS'
      ],
      demoLink: 'https://web-brown-kappa-u38xd6tly5.vercel.app/',
      githubLink: 'https://github.com/nadiya-code/autonomous-dependency-patcher'
    },
    {
      title: 'Interview-OS-AI',
      description:
        'A full-stack AI-powered interview preparation platform designed to help students prepare for technical interviews in one place. It includes DSA practice, core computer science subjects, aptitude preparation, AI-powered mock interviews, resume analysis, AI coaching, and personalized study planning.',
      techStack: [
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JavaScript',
        'Tailwind CSS',
        'AI'
      ],
      demoLink: 'https://interview-os-ai-rosy.vercel.app/',
      githubLink: 'https://github.com/nadiya-code/Interview-Os-ai'
    },
    {
      title: 'Personal Portfolio',
      description:
        'A personal developer portfolio showcasing my technical skills, professional experience, projects, and achievements. Designed with a modern, responsive interface to highlight my work in full-stack development, AI, and software engineering.',
      techStack: [
        'React.js',
        'JavaScript',
        'Tailwind CSS',
        'Framer Motion',
        'HTML',
        'CSS'
      ],
      demoLink: 'https://nadiya-portfolioo.netlify.app/',
      githubLink: 'https://github.com/nadiya-code'
    },
    {
      title: 'EduNova | Learn Future Skills Online',
      description:
        'A responsive e-learning web application designed to provide access to modern technology courses. Focuses on intuitive UI/UX, interactive course navigation, and an engaging learning experience for students interested in developing future-ready skills.',
      techStack: [
        'React.js',
        'JavaScript',
        'Tailwind CSS',
        'HTML',
        'CSS'
      ],
      demoLink: 'https://edunov.netlify.app/',
      githubLink: 'https://github.com/nadiya-code'
    },
    {
      title: 'Elementum | UI/UX Design',
      description:
        'A modern UI/UX web design project focused on creating an intuitive, visually appealing, and responsive user experience. Demonstrates frontend design skills, creative layouts, modern interface components, and attention to usability.',
      techStack: [
        'React.js',
        'JavaScript',
        'Tailwind CSS',
        'UI/UX Design',
        'Responsive Design'
      ],
      demoLink: 'https://elementum-gamma-one.vercel.app/',
      githubLink: '#'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Projects | Full-Stack AI Developer</title>
        <meta
          name="description"
          content="Explore my projects in full-stack development, AI, cybersecurity, UI/UX design, and machine learning, including DependencyGuard, Interview-OS-AI, and EduNova."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl mx-auto text-center mb-16"
              >
                <h1
                  className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  Featured Projects
                </h1>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  A collection of my work in full-stack development,
                  artificial intelligence, cybersecurity, and UI/UX design.
                  Each project represents my passion for building
                  practical solutions through technology.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {projects.map((project, index) => (
                  <ProjectCard
                    key={index}
                    {...project}
                    index={index}
                  />
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-16 text-center"
              >
                <p className="text-muted-foreground mb-4">
                  More projects coming soon. Stay tuned for updates!
                </p>
              </motion.div>

            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default ProjectsPage;