import { BriefcaseBusiness } from 'lucide-react';
import JobListings from '../components/JobListings';

export default function JobsPage() {
    return (
        <main className="jobs-page">

            <section className="page-banner">

                <BriefcaseBusiness size={48} />

                <h1>
                    Explora nuevas oportunidades
                </h1>

                <p>
                    Encuentra el empleo ideal para
                    tu futuro profesional.
                </p>

            </section>

            <JobListings />

        </main>
    );
}