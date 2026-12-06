import { useState, useEffect } from 'react';
import { LoaderCircle, AlertCircle, BriefcaseBusiness } from 'lucide-react';
import { getJobs } from '../services/jobsApi';
import JobCard from './JobCard';

export default function JobListings({ isHome = false }) {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        async function loadJobs() {
            try {
                setLoading(true);
                setError('');

                const data = await getJobs(
                    1,
                    isHome ? 3 : 100
                );

                setJobs(data);

            } catch (err) {
                setError(err.message);

            } finally {
                setLoading(false);
            }
        }

        loadJobs();

    }, [isHome]);

    if (loading) {
        return (
            <div className="loading-state">
                <LoaderCircle className="spinner" size={40} />
                <p>Cargando oportunidades laborales...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-state">
                <AlertCircle size={40} />
                <p>{error}</p>
            </div>
        );
    }

    return (
        <section className="job-listings">

            <div className="section-heading">
                <h2>
                    {isHome
                        ? 'Oportunidades destacadas'
                        : 'Explorar empleos'}
                </h2>

                <p>
                    {jobs.length} oportunidades disponibles
                </p>
            </div>

            {jobs.length === 0 ? (

                <div className="empty-state">
                    <BriefcaseBusiness size={48} />
                    <h3>No hay empleos disponibles</h3>
                    <p>Pronto encontrarás nuevas oportunidades.</p>
                </div>

            ) : (

                <div className="jobs-grid">
                    {jobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                        />
                    ))}
                </div>

            )}

        </section>
    );
}