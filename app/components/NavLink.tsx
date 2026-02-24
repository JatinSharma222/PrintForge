import Link from "next/link"
import type { NavLinkProps } from "@/app/types"

export default function NavLink({ href, children, isActive }: NavLinkProps) {
  return (
    <li className="text-sm uppercase">
      <Link
        href={href}
        className={`px-4 py-2 transition-colors rounded-md cursor-pointer ${
          isActive 
            ? "bg-orange-accent text-white" 
            : "text-gray-700 hover:bg-orange-accent hover:text-white"
        }`}
      >{children}</Link>
    </li>
  )
}