import { Link } from 'react-router-dom';
import {
    Orbit,
    Search,
    Plus,
    ArrowRight
} from 'lucide-react';

import JobListings from '../components/JobListings';

export default function HomePage() {
    return (
        <main className="home-page">

            <section className="hero">

                <div className="hero-content">

                    <Orbit
                        size={64}
                        className="hero-icon"
                    />

                    <span className="hero-label">
                        TU FUTURO COMIENZA AQUÍ
                    </span>

                    <h1>
                        Encuentra tu próxima
                        <span> oportunidad</span>
                    </h1>

                    <p>
                        Conecta con nuevas oportunidades
                        y lleva tu carrera al siguiente nivel.
                    </p>

                    <div className="hero-actions">

                        <Link
                            to="/jobs"
                            className="primary-button"
                        >
                            <Search size={20} />
                            Explorar empleos
                        </Link>

                        <Link
                            to="/add-job"
                            className="secondary-button"
                        >
                            <Plus size={20} />
                            Publicar empleo
                        </Link>

                    </div>

                </div>

            </section>

            <JobListings isHome={true} />

            <div className="view-all-container">

                <Link
                    to="/jobs"
                    className="view-all-button"
                >
                    Ver todos los empleos
                    <ArrowRight size={20} />
                </Link>

            </div>

        </main>
    );
}