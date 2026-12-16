'use client';

import Link from "next/link";
import styles from "./ActiveLink.module.css";
import { usePathname } from "next/dist/client/components/navigation";

interface ActiveLinkProps {
  path: string;
  name: string | React.ReactNode;
}

function ActiveLink({ path, name }: ActiveLinkProps) {

    const pathname = usePathname();
     // This hook is used to trigger a re-render when the pathname changes
  return (
    
          <Link className={`${styles.link} ${(pathname === path) && styles.activeLink}`} href={path}>
            {name}
          </Link>
     
  )
}
export default ActiveLink