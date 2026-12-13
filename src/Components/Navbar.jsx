import { NavLink, Link } from "react-router-dom";
import { Film } from "lucide-react";

const Navbar = () => {
    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Movies", path: "/movies" },
        { name: "About", path: "/about" }
    ];

    return (
        <nav className="w-full bg-[#0f0f18] border-b border-gray-800 px-8 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                <Link to="/" className="flex items-center gap-2">
                    <Film size={30} className="text-purple-500" />

                    <h1 className="text-3xl font-bold text-white">
                        Movexa
                    </h1>
                </Link>

                <div className="flex items-center gap-8 text-lg font-semibold">

                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            end={link.path === "/"} className={({ isActive }) =>
                                `relative py-2 transition duration-300
                                after:absolute after:left-0 after:bottom-0
                                after:h-0.5 after:w-full after:bg-purple-500
                                after:transition-transform after:duration-300
                                ${isActive
                                    ? "text-purple-500 after:scale-x-100"
                                    : "text-gray-300 after:scale-x-0 hover:text-purple-500 hover:after:scale-x-100"}`}>
                            {link.name}
                        </NavLink>
                    ))}

                </div>

            </div>
        </nav>
    );
};

export default Navbar;