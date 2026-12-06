import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

import {
    ArrowLeft,
    MapPin,
    Wallet,
    Building2,
    Mail,
    Phone,
    Pencil,
    Trash2,
    LoaderCircle,
    AlertCircle
} from 'lucide-react';

import {
    getJobById,
    deleteJob
} from '../services/jobsApi';

export default function JobPage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {

        async function loadJob() {

            try {
                setLoading(true);
                setError('');

                const data = await getJobById(id);

                setJob(data);

            } catch (err) {
                setJob(null);
                setError(err.message);

            } finally {
                setLoading(false);
            }
        }

        loadJob();

    }, [id]);

    async function handleDelete() {

        const confirmed = window.confirm(
            '¿Estás seguro de eliminar este empleo?'
        );

        if (!confirmed) return;

        try {
            setDeleting(true);
            setError('');

            await deleteJob(id);

            navigate('/jobs');

        } catch (err) {
            setError(err.message);

        } finally {
            setDeleting(false);
        }
    }

    if (loading) {
        return (
            <div className="loading-state">
                <LoaderCircle className="spinner" size={40} />
                <p>Cargando información del empleo...</p>
            </div>
        );
    }

    if (!job) {
        return (
            <div className="error-state">
                <AlertCircle size={40} />
                <p>{error || 'Empleo no encontrado'}</p>

                <Link to="/jobs">
                    Volver a empleos
                </Link>
            </div>
        );
    }

    return (
        <main className="job-detail-page">

            <Link to="/jobs" className="back-link">
                <ArrowLeft size={20} />
                Volver a empleos
            </Link>

            <div className="job-detail-layout">

                <section className="job-detail-main">

                    <span className="job-type">
                        {job.type}
                    </span>

                    <h1>{job.title}</h1>

                    <div className="job-location">
                        <MapPin size={20} />
                        {job.location}
                    </div>

                    <h2>Descripción del empleo</h2>

                    <p>
                        {job.description || 'Sin descripción'}
                    </p>

                    <h2>Salario ofrecido</h2>

                    <div className="job-salary">
                        <Wallet size={24} />
                        {job.salary}
                    </div>

                </section>

                <aside className="job-detail-sidebar">

                    <section className="company-card">

                        <div className="form-section-title">
                            <Building2 size={24} />
                            <h2>Información de la empresa</h2>
                        </div>

                        <h3>{job.company.name}</h3>

                        <p>
                            {job.company.description ||
                                'Sin descripción de la empresa'}
                        </p>

                        <div className="company-contact">
                            <Mail size={20} />
                            <span>{job.company.contactEmail}</span>
                        </div>

                        <div className="company-contact">
                            <Phone size={20} />
                            <span>
                                {job.company.contactPhone ||
                                    'No registrado'}
                            </span>
                        </div>

                    </section>

                    <section className="job-management">

                        <h2>Administrar empleo</h2>

                        {error && (
                            <div className="form-error">
                                {error}
                            </div>
                        )}

                        <Link
                            to={`/edit-job/${job.id}`}
                            className="edit-button"
                        >
                            <Pencil size={20} />
                            Editar empleo
                        </Link>

                        <button
                            className="delete-button"
                            onClick={handleDelete}
                            disabled={deleting}
                        >
                            {deleting
                                ? <LoaderCircle className="spinner" size={20} />
                                : <Trash2 size={20} />
                            }

                            {deleting
                                ? 'Eliminando...'
                                : 'Eliminar empleo'
                            }
                        </button>

                    </section>

                </aside>

            </div>

        </main>
    );
}