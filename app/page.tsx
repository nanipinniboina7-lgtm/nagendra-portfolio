"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Home() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [eduOpen, setEduOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-white text-gray-800">
      {/* Header */}
      <header className="p-6 text-center bg-green-700 text-white">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold"
        >
          Mr. Nagendra Pinniboina
        </motion.h1>
        <p className="mt-2 text-lg">
          Agricultural Researcher | Biofertilizers | Biostimulants | Mixed Biostimulants | Nutrient Based Formulations
        </p>
      </header>

      {/* About Me */}
      <section className="max-w-4xl mx-auto p-8 border-b border-gray-300">
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => setAboutOpen(!aboutOpen)}
        >
          <h2 className="text-2xl font-semibold">About Me</h2>
          <span>{aboutOpen ? "▲" : "▼"}</span>
        </div>
        {aboutOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 text-gray-700"
          >
            <p>
              I am an agriculture researcher with expertise in bio-efficacy trials, microbial formulations, biostimulants, and sustainable crop nutrition. Experienced in field trials, pot trials, and lab-scale microbial culture development.
            </p>
            <Image
              src="/agriculture.jpg"
              alt="Agriculture"
              width={800}
              height={400}
              className="mt-4 rounded shadow-md"
            />
          </motion.div>
        )}
      </section>

      {/* Education */}
      <section className="max-w-4xl mx-auto p-8 border-b border-gray-300">
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => setEduOpen(!eduOpen)}
        >
          <h2 className="text-2xl font-semibold">Education</h2>
          <span>{eduOpen ? "▲" : "▼"}</span>
        </div>
        {eduOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 text-gray-700"
          >
            <ul className="list-disc pl-6 space-y-2">
              <li>B.Sc. Agriculture</li>
              <li>POst Graduation DIplamo in Extension Management</li>
              <li>Master of Business Administration in Agri Business Management</li>
            </ul>
            <Image
              src="/education.jpg"
              alt="Education"
              width={800}
              height={400}
              className="mt-4 rounded shadow-md"
            />
          </motion.div>
        )}
      </section>

      {/* Work Experience */}
      <section className="max-w-4xl mx-auto p-8 border-b border-gray-300">
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => setWorkOpen(!workOpen)}
        >
          <h2 className="text-2xl font-semibold">Work Experience</h2>
          <span>{workOpen ? "▲" : "▼"}</span>
        </div>
        {workOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 text-gray-700"
          >
            <ul className="list-disc pl-6 space-y-2">
              <li>Bio-efficacy trials on maize, sorghum, tomato, chilli</li>
              <li>Formulation of amino acid, calcium, zinc & probiotic products</li>
              <li>Microbial culture maintenance and growth kinetics studies</li>
              <li>Aqua probiotic and plant biostimulant development</li>
            </ul>
            <Image
              src="/work.jpg"
              alt="Work Experience"
              width={800}
              height={400}
              className="mt-4 rounded shadow-md"
            />
          </motion.div>
        )}
      </section>

      {/* Projects */}
      <section className="max-w-4xl mx-auto p-8 border-b border-gray-300">
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={() => setProjectOpen(!projectOpen)}
        >
          <h2 className="text-2xl font-semibold">Working Projects</h2>
          <span>{projectOpen ? "▲" : "▼"}</span>
        </div>
        {projectOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 text-gray-700"
          >
            <ul className="list-disc pl-6 space-y-2">
              <li>Bio-efficacy trials of 20% Amino Acid with surfactant</li>
              <li>Development of Aqua Probiotic (Pro Aqua-002)</li>
              <li>Zinc Gluconate and Zinc Oxide formulations for pot trials</li>
              <li>Plant-derived biostimulant formulations using Sargassum extract</li>
            </ul>
            <Image
              src="/projects.jpg"
              alt="Projects"
              width={800}
              height={400}
              className="mt-4 rounded shadow-md"
            />
          </motion.div>
        )}
      </section>

      {/* Contact */}
      <section className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p>Email: nagendrapinniboina@gmail.com</p>
        <p>Phone: +91 12345 67890</p>
      </section>

      {/* Footer */}
      <footer className="text-center p-4 bg-green-700 text-white">
        © {new Date().getFullYear()} Nagendra Pinniboina
      </footer>
    </main>
  );
}