import { useEffect, useState } from "react"
import Logo from "../assets/image.png"
import Button from "./Button"
import { Menu, X } from "lucide-react" //

function Navbar() {
  const [show, setShow] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShow(false)
      } else {
        setShow(true)
      }
      setLastScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between border border-gray-800 rounded-full shadow-sm mx-4 mt-3 backdrop-blur-md px-6 py-3 sm:px-10 lg:px-[75px]">
        {/* Logo */}
        <div>
          <img src={Logo} alt="Logo" className="h-8 sm:h-9 w-auto" />
        </div>

        {/* Desktop Button */}
        <div className="hidden sm:block">
          <Button />
        </div>

        {/* Mobile Menu Button */}
        <div className="sm:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-md hover:bg-gray-700/20 transition"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="sm:hidden mt-2 mx-4 border border-gray-800 rounded-lg shadow-md backdrop-blur-md bg-black/70">
          <div className="flex flex-col p-4 gap-4">
            <Button />
          </div>
        </div>
      )}
    </div>
  )
}

export default Navbar
