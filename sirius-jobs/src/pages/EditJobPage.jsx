import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

import {
    ArrowLeft,
    FilePen,
    LoaderCircle,
    AlertCircle
} from 'lucide-react';

import JobForm from '../components/JobForm';

import {
    getJobById,
    updateJob
} from '../services/jobsApi';

export default function EditJobPage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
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

    async function handleUpdate(updatedJob) {

        await updateJob(id, updatedJob);

        navigate(`/jobs/${id}`);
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
        <main className="form-page">

            <Link
                to={`/jobs/${id}`}
                className="back-link"
            >
                <ArrowLeft size={20} />
                Volver al empleo
            </Link>

            <section className="page-banner">

                <FilePen size={48} />

                <h1>Editar empleo</h1>

                <p>
                    Actualiza la información de
                    tu oferta laboral.
                </p>

            </section>

            <JobForm
                key={id}
                initialData={job}
                onSubmit={handleUpdate}
                isEditing={true}
            />

        </main>
    );
}