import Link_items from "./Link_items/Link_items";
import { VscThreeBars } from "react-icons/vsc";
import { RxCrossCircled } from "react-icons/rx";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const routes = [
    { id: "home", path: "/", name: "Home" },
    { id: "about", path: "/about", name: "About Us" },
    { id: "services", path: "/services", name: "Services" },
    { id: "portfolio", path: "/portfolio", name: "Portfolio" },
    { id: "contact", path: "/contact", name: "Contact" },
  ];

  return (
    <nav className="bg-slate-600 p-4 lg:p-0 text-white">
      <div className="lg:hidden" onClick={() => setOpen(!open)}>
        {open === true ? (
          <RxCrossCircled className="text-2xl" />
        ) : (
          <VscThreeBars className="text-2xl" />
        )}
      </div>
    </nav>
  );
};

export default Navbar;