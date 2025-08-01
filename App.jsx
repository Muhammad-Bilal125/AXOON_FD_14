import './App.css'
import profileImage from './assets/web dev.jpg'

function App() {
  const skills = ['React', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS']

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white font-sans">
      <header className="bg-gradient-to-r from-blue-800 to-purple-700 text-white p-4 shadow-md">
        <h1 className="text-2xl sm:text-3xl font-bold text-center">Muhammad Bilal</h1>
      </header>

      <main className="flex flex-col items-center px-4 py-6 flex-grow justify-center space-y-6">
        <img
          src={profileImage}
          alt="Profile"
          className="rounded-full w-28 h-28 sm:w-32 sm:h-32 border-4 border-purple-500 shadow-lg object-cover"
        />
        <p className="text-center text-base sm:text-lg max-w-md leading-snug">
          Hello! I'm Bilal, a front-end developer passionate about modern responsive web design.
        </p>
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-center mb-3 text-purple-300">Skills</h2>
          <ul className="flex flex-wrap justify-center gap-2">
            {skills.map(skill => (
              <li key={skill} className="bg-white text-gray-800 px-4 py-1 rounded-full text-sm font-medium shadow">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </main>

      <footer className="bg-gradient-to-r from-purple-700 to-blue-800 text-white py-3 text-center">
        <div className="flex justify-center gap-6 text-sm">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">
            GitHub
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">
            LinkedIn
          </a>
        </div>
        <p className="mt-2 text-xs">&copy; 2025 M.Bilal</p>
      </footer>
    </div>
  )
}

export default App
