import { useState } from 'react';
import {
    BriefcaseBusiness,
    Building2,
    Save,
    LoaderCircle
} from 'lucide-react';

export default function JobForm({
    initialData,
    onSubmit,
    isEditing = false
}) {
    const [form, setForm] = useState({
        title: initialData?.title ?? '',
        type: initialData?.type ?? 'Full-Time',
        description: initialData?.description ?? '',
        location: initialData?.location ?? '',
        salary: initialData?.salary ?? '',
        company: {
            name: initialData?.company?.name ?? '',
            description: initialData?.company?.description ?? '',
            contactEmail: initialData?.company?.contactEmail ?? '',
            contactPhone: initialData?.company?.contactPhone ?? ''
        }
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    function handleChange(e) {
        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

    function handleCompanyChange(e) {
        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            company: {
                ...previous.company,
                [name]: value
            }
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');

            await onSubmit(form);

        } catch (err) {
            setError(err.message);

        } finally {
            setLoading(false);
        }
    }

    return (
        <form className="job-form" onSubmit={handleSubmit}>

            <div className="form-section-title">
                <BriefcaseBusiness size={24} />
                <h2>Información del empleo</h2>
            </div>

            <label htmlFor="title">Título del empleo</label>
            <input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Ej. Desarrollador Full Stack"
                required
            />

            <label htmlFor="type">Tipo de contratación</label>
            <select
                id="type"
                name="type"
                value={form.type}
                onChange={handleChange}
                required
            >
                <option value="Full-Time">Tiempo completo</option>
                <option value="Part-Time">Medio tiempo</option>
                <option value="Remote">Remoto</option>
                <option value="Internship">Prácticas</option>
            </select>

            <label htmlFor="description">Descripción</label>
            <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                placeholder="Describe las responsabilidades del empleo"
            />

            <label htmlFor="location">Ubicación</label>
            <input
                id="location"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Ej. Bogotá, Colombia"
                required
            />

            <label htmlFor="salary">Salario</label>
            <input
                id="salary"
                name="salary"
                value={form.salary}
                onChange={handleChange}
                placeholder="Ej. $4.500.000 COP"
                required
            />

            <div className="form-section-title">
                <Building2 size={24} />
                <h2>Información de la empresa</h2>
            </div>

            <label htmlFor="companyName">Nombre de la empresa</label>
            <input
                id="companyName"
                name="name"
                value={form.company.name}
                onChange={handleCompanyChange}
                required
            />

            <label htmlFor="companyDescription">Descripción de la empresa</label>
            <textarea
                id="companyDescription"
                name="description"
                value={form.company.description}
                onChange={handleCompanyChange}
                rows={4}
            />

            <label htmlFor="contactEmail">Correo electrónico</label>
            <input
                id="contactEmail"
                type="email"
                name="contactEmail"
                value={form.company.contactEmail}
                onChange={handleCompanyChange}
                required
            />

            <label htmlFor="contactPhone">Teléfono</label>
            <input
                id="contactPhone"
                type="tel"
                name="contactPhone"
                value={form.company.contactPhone}
                onChange={handleCompanyChange}
            />

            {error && (
                <div className="form-error">
                    {error}
                </div>
            )}

            <button
                type="submit"
                className="form-submit"
                disabled={loading}
            >
                {loading
                    ? <LoaderCircle className="spinner" size={20} />
                    : <Save size={20} />
                }

                {loading
                    ? 'Guardando...'
                    : isEditing
                        ? 'Guardar cambios'
                        : 'Publicar empleo'
                }
            </button>

        </form>
    );
}