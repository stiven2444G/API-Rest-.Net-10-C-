import { Link, NavLink } from 'react-router-dom';
import { Orbit, House, Briefcase, Plus } from 'lucide-react';

export default function Navbar() {
    return (
        <header className="navbar">
            <nav className="navbar-container">

                <Link to="/" className="navbar-logo">
                    <Orbit size={32} />
                    <span>Sirius<span>Jobs</span></span>
                </Link>

                <div className="navbar-links">

                    <NavLink to="/" end>
                        <House size={18} />
                        Inicio
                    </NavLink>

                    <NavLink to="/jobs">
                        <Briefcase size={18} />
                        Empleos
                    </NavLink>

                    <NavLink
                        to="/add-job"
                        className="navbar-publish"
                    >
                        <Plus size={18} />
                        Publicar empleo
                    </NavLink>

                </div>

            </nav>
        </header>
    );
}