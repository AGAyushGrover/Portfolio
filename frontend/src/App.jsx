import './App.css';
import profilePic from './assets/your-photo.jpg'; // use your actual filename

export default function App() {
  return (
    <main className="min-h-screen px-8 md:px-20 py-12 font-serif">
      {/* Navbar */}
      <nav className="flex justify-between items-center mb-12">
        <h1 className="text-lg md:text-xl font-serif">Julian Mack</h1>
        <ul className="flex space-x-8 text-sm md:text-base">
          <li className="hover:underline cursor-pointer">Work</li>
          <li className="hover:underline cursor-pointer">About Me</li>
          <li className="hover:underline cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Content */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
        {/* Image */}
        <div className="w-full md:w-1/2">
          <img
            src={profilePic}
            alt="Julian Mack"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Text */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-serif mb-6">
            Julian Mack –
            <br />
            <span className="text-red-600">
              Changing the world <br /> one headline at a time.
            </span>
          </h2>

          <p className="text-gray-800 mb-6 text-base leading-relaxed max-w-xl">
            I’m an investigative journalist with over two decades of experience.
            I’ve covered both Milan’s fashion week and the U.S. primaries in the
            same year. Above all, I believe that fair and free press is fundamental
            to a healthy society – the core ideal behind my work. I offer
            professional, unbiased, and timely articles, along with cited sources,
            and the highest regard for journalistic integrity you can find.
          </p>

          <button className="border border-black px-6 py-2 hover:bg-black hover:text-white transition">
            Get in touch
          </button>
        </div>
      </div>
    </main>
  );
}
