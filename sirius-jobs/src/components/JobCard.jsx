import { Link } from 'react-router-dom';
import {
    BriefcaseBusiness,
    MapPin,
    Wallet,
    ArrowRight
} from 'lucide-react';

export default function JobCard({ job }) {
    return (
        <article className="job-card">

            <div className="job-card-header">

                <div className="job-card-icon">
                    <BriefcaseBusiness size={28} />
                </div>

                <div className="job-card-heading">
                    <span className="job-company">
                        {job.company.name}
                    </span>

                    <h3>{job.title}</h3>
                </div>

                <span className="job-type">
                    {job.type}
                </span>

            </div>

            <p className="job-description">
                {job.description}
            </p>

            <div className="job-location">
                <MapPin size={18} />
                <span>{job.location}</span>
            </div>

            <div className="job-salary">
                <Wallet size={18} />
                <span>{job.salary}</span>
            </div>

            <div className="job-card-footer">

                <span className="job-id">
                    Oferta laboral #{job.id}
                </span>

                <Link
                    to={`/jobs/${job.id}`}
                    className="job-details-button"
                >
                    Ver detalles
                    <ArrowRight size={18} />
                </Link>

            </div>

        </article>
    );
}