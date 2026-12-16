import { HomeIcon } from "@primer/octicons-react"
import Link from "next/link"
import ActiveLink from "../active-link/ActiveLink"

const navItems = [
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Pricing", path: "/pricing" },
]

function Navbar() {
  return (
    <nav className="flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded">
        
        <Link className=" flex items-center mr-10" href="/">
            <HomeIcon size={20} className="mr-2" />
            <span>Home</span>
        </Link>
        <div className="flex flex-1"></div>
        {navItems.map((item) => (
          <ActiveLink key={item.path} {...item} />
        ))}
    </nav>
  )
}
export default Navbar