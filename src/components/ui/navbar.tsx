import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";

const Navbar: FC = () => {
  return (
    <nav id="navbar">
      <Link href="/">
        <Image
          src="/icon.svg"
          alt="Logo"
          width={36}
          height={36}
          className="w-10 h-10"
        />
      </Link>
      This is satire & 1st amendment free speech, classed under fair use.
    </nav>
  );
};

export default Navbar;
