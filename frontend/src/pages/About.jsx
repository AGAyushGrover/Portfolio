import { motion } from 'framer-motion';
import profilePic from '../assets/your-photo.png';
import { FaReact, FaNodeJs, FaPython, FaGitAlt, FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaFigma, FaAws } from 'react-icons/fa';
import { SiTailwindcss, SiCplusplus, SiNextdotjs, SiTypescript, SiPostgresql, SiMongodb } from 'react-icons/si';
import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  },
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10
    }
  },
};

const skillBarVariants = {
  hidden: { width: "0%" },
  visible: (percentage) => ({
    width: `${percentage}%`,
    transition: {
      duration: 1.5,
      ease: "easeOut"
    }
  }),
};

export default function About() {
  const [leetcodesolve, setLeetcodeSolve] = useState(0);

  useEffect(() => {
    // A simple function to simulate fetching data or a counter
    const counter = setInterval(() => {
      setLeetcodeSolve(prev => {
        if (prev < 500) { // Target value for LeetCode solves
          return prev + 1;
        } else {
          clearInterval(counter);
          return 400;
        }
      });
    }, 5); // Speed of the counter
    return () => clearInterval(counter);
  }, []);

  const dsaSkills = [
    { name: 'Arrays & Strings', percentage: 95 },
    { name: 'Linked Lists', percentage: 90 },
    { name: 'Trees & Graphs', percentage: 85 },
    { name: 'Dynamic Programming', percentage: 75 },
    { name: 'Greedy Algorithms', percentage: 80 },
    { name: 'Sorting & Searching', percentage: 95 },
  ];

  return (
    <main className="bg-black text-white font-sans relative overflow-hidden">
      <Navbar />

      {/* ABOUT SECTION */}
      <section className="container mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        {/* TEXT BOX with unified motion */}
        <motion.div
          className="flex-1 bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-green-400 animate-typing overflow-hidden whitespace-nowrap border-r-4 border-green-400 pr-5">
            About Me
          </h1>
          <p className="text-gray-300 mb-6">
            As a final-year Computer Science Engineering student at Delhi Technological University, 
            I'm Ayush Grover, a dedicated and versatile individual with a passion for both technology and 
            creativity. My academic journey has equipped me with robust problem-solving skills, which I love 
            applying to real-world challenges. My true passion lies in web development, where I thrive on 
            building well-designed websites and web pages that are not only highly functional but also aesthetically pleasing. 
            I believe that a great digital experience is a seamless blend of strong code and thoughtful design, and I'm constantly 
            honing my skills to achieve that balance.
          </p>
          <p>
            Beyond the world of algorithms and code, I lead a balanced life filled with diverse interests. I'm an avid sportsman, 
            finding joy and discipline in activities like badminton and swimming. These hobbies help me stay active and provide a 
            great way to de-stress and clear my mind. On the creative front, I have a keen interest in designing interiors, a hobby 
            that allows me to express my sense of style and attention to detail. Just as I enjoy structuring a clean and efficient website, 
            I find satisfaction in creating harmonious and beautiful living spaces. When it's time to unwind, you'll often find me engrossed 
            in a good thriller drama, captivated by complex plots and unexpected twists. My multifaceted interests—from coding and design to 
            sports and entertainment—shape me into a well-rounded individual ready to tackle new challenges.
          </p>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          className="flex-1 flex justify-end"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <img
            src={profilePic}
            alt="Ayush Grover"
            className="w-full max-w-sm "
          />
        </motion.div>
      </section>

      <hr className="container mx-auto border-gray-700" />

      {/* TECH STACK SECTION */}
      <section className="bg-black py-20">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-green-400 mb-12"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true }}
          >
            My Tech Stack
          </motion.h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { icon: FaReact, name: 'React' },
              { icon: SiNextdotjs, name: 'Next.js' },
              { icon: FaNodeJs, name: 'Node.js' },
              { icon: SiTypescript, name: 'TypeScript' },
              { icon: FaJs, name: 'JavaScript' },
              { icon: FaPython, name: 'Python' },
              { icon: FaHtml5, name: 'HTML5' },
              { icon: FaCss3Alt, name: 'CSS3' },
              { icon: SiTailwindcss, name: 'Tailwind CSS' },
              { icon: FaDatabase, name: 'SQL' },
              { icon: SiPostgresql, name: 'PostgreSQL' },
              { icon: SiMongodb, name: 'MongoDB' },
              { icon: FaGitAlt, name: 'Git' },
              { icon: FaAws, name: 'AWS' },
              { icon: FaFigma, name: 'Figma' },
              { icon: SiCplusplus, name: 'C++' },
            ].map((tech, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center p-4 bg-white/10 rounded-lg shadow-lg hover:bg-white/20 transition-all duration-300"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={iconVariants}
                custom={i}
              >
                <tech.icon className="text-4xl md:text-6xl text-green-400 mb-2" />
                <p className="text-sm md:text-base font-semibold">{tech.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <hr className="container mx-auto border-gray-700" />

      {/* LEETCODE & DSA SECTION */}
      <section className="bg-black py-20">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-green-400 mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true }}
          >
            DSA & Problem Solving
          </motion.h2>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* LeetCode Solves */}
            <motion.div
              className="flex-1 bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg text-center"
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3 className="text-3xl font-bold mb-4 text-green-400">LeetCode Solves</h3>
              <div className="text-6xl md:text-8xl font-extrabold text-white">
                {leetcodesolve}+
              </div>
              <p className="text-gray-400 mt-4">Problems solved on LeetCode</p>
            </motion.div>

            {/* DSA Skills */}
            <motion.div
              className="flex-1 bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg"
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3 className="text-3xl font-bold mb-6 text-green-400 text-center">DSA Skills</h3>
              <div className="space-y-6">
                {dsaSkills.map((skill, i) => (
                  <motion.div key={i} className="relative"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="font-medium text-lg">{skill.name}</span>
                      <span className="font-bold text-green-400">{skill.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                      <motion.div
                        className="bg-green-400 h-2.5 rounded-full"
                        variants={skillBarVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.8 }}
                        custom={skill.percentage}
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Typewriter CSS */}
      <style>{`
        .animate-typing {
          animation: typing 2s steps(15), blink .75s step-end infinite;
        }
        @keyframes typing { from { width: 0 } to { width: 100% } }
        @keyframes blink { from, to { border-color: transparent } 50% { border-color: #22c55e } }
      `}</style>
    </main>
  );
}