'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-8">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-2xl font-bold text-gradient">Prabesh</h3>
            <p className="text-gray-400 mt-1">Full Stack Developer</p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-gray-400">
              © {currentYear} Prabesh. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-1">
              Built with Next.js, TailwindCSS & GSAP
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
