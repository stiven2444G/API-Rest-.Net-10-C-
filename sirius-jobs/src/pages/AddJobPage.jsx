import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CirclePlus } from 'lucide-react';

import JobForm from '../components/JobForm';
import { createJob } from '../services/jobsApi';

export default function AddJobPage() {

    const navigate = useNavigate();

    async function handleCreate(job) {

        const newJob = await createJob(job);

        navigate(`/jobs/${newJob.id}`);
    }

    return (
        <main className="form-page">

            <Link to="/jobs" className="back-link">
                <ArrowLeft size={20} />
                Volver a empleos
            </Link>

            <section className="page-banner">

                <CirclePlus size={48} />

                <h1>Publicar nuevo empleo</h1>

                <p>
                    Conecta tu empresa con nuevos
                    talentos profesionales.
                </p>

            </section>

            <JobForm onSubmit={handleCreate} />

        </main>
    );
}