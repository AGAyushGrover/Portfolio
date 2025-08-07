// import { motion } from 'framer-motion';
// import Navbar from '../components/Navbar';

// export default function Contact() {
//   return (
//     <main className="bg-black text-white min-h-screen relative">
//       <Navbar />

//       {/* Heading */}
//       <motion.h1
//         className="text-[10vw] font-extrabold text-white text-center leading-none py-20 tracking-tight"
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//       >
//         CONTACT
//       </motion.h1>

//       {/* Intro */}
//       <motion.p
//         className="text-center text-gray-400 max-w-xl mx-auto mb-12 px-6"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.5, duration: 1 }}
//       >
//         I’d love to hear from you! Whether you have a question, a project idea,
//         or just want to say hi — feel free to drop me a message below.
//       </motion.p>

//       {/* Contact Form */}
//       <div className="container mx-auto px-6 pb-20 max-w-2xl">
//         <form className="space-y-6">
//           <div>
//             <label className="block mb-2 text-sm text-green-400">Name</label>
//             <input
//               type="text"
//               placeholder="Your Name"
//               className="w-full bg-[#121212] border border-white/10 p-4 rounded-md focus:outline-none focus:border-green-400 transition"
//             />
//           </div>

//           <div>
//             <label className="block mb-2 text-sm text-green-400">Email</label>
//             <input
//               type="email"
//               placeholder="you@example.com"
//               className="w-full bg-[#121212] border border-white/10 p-4 rounded-md focus:outline-none focus:border-green-400 transition"
//             />
//           </div>

//           <div>
//             <label className="block mb-2 text-sm text-green-400">Message</label>
//             <textarea
//               rows="5"
//               placeholder="Your message..."
//               className="w-full bg-[#121212] border border-white/10 p-4 rounded-md focus:outline-none focus:border-green-400 transition"
//             ></textarea>
//           </div>

//           <button
//             type="submit"
//             className="bg-green-400 text-black px-8 py-3 rounded-full font-medium hover:bg-green-500 transition"
//           >
//             Send Message
//           </button>
//         </form>
//       </div>

//       {/* Social Links (Optional) */}
//       <div className="text-center text-gray-500 mt-12">
//         Or reach out on
//         <a
//           href="https://linkedin.com"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-green-400 ml-1 underline hover:text-green-500 transition"
//         >
//           LinkedIn
//         </a>
//         {' '}or{' '}
//         <a
//           href="mailto:youremail@example.com"
//           className="text-green-400 underline hover:text-green-500 transition"
//         >
//           Email
//         </a>
//       </div>
//     </main>
//   );
// }


import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('http://localhost:3000/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setStatus({ type: 'success', message: 'Message sent successfully!' });
        setForm({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.message || 'Something went wrong.');
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-black text-white min-h-screen relative">
      <Navbar />

      {/* Heading */}
      <motion.h1
        className="text-[10vw] font-extrabold text-white text-center leading-none py-20 tracking-tight"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        CONTACT
      </motion.h1>

      {/* Intro */}
      <motion.p
        className="text-center text-gray-400 max-w-xl mx-auto mb-12 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        I’d love to hear from you! Whether you have a question, a project idea,
        or just want to say hi — feel free to drop me a message below.
      </motion.p>

      {/* Contact Form */}
      <div className="container mx-auto px-6 pb-20 max-w-2xl">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-2 text-sm text-green-400">Name</label>
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full bg-[#121212] border border-white/10 p-4 rounded-md focus:outline-none focus:border-green-400 transition"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-green-400">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full bg-[#121212] border border-white/10 p-4 rounded-md focus:outline-none focus:border-green-400 transition"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-green-400">Message</label>
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              placeholder="Your message..."
              className="w-full bg-[#121212] border border-white/10 p-4 rounded-md focus:outline-none focus:border-green-400 transition"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-green-400 text-black px-8 py-3 rounded-full font-medium hover:bg-green-500 transition disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>

          {status.message && (
            <p
              className={`text-sm ${
                status.type === 'success' ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {status.message}
            </p>
          )}
        </form>
      </div>

      {/* Social Links */}
      <div className="text-center text-gray-500 mt-12">
        Or reach out on
        <a
          href="https://www.linkedin.com/in/ayush-grover-55b44a281/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-400 ml-1 underline hover:text-green-500 transition"
        >
          LinkedIn
        </a>
        {' '}or{' '}
        <a
          href="agayushgrover2898@gmail.com"
          className="text-green-400 underline hover:text-green-500 transition"
        >
          Email
        </a>
      </div>
    </main>
  );
}