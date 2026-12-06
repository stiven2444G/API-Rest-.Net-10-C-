const API_URL = '/api/jobs';

// Consultar todos los empleos
export async function getJobs(page = 1, perPage = 10) {
    const response = await fetch(
        `${API_URL}?_page=${page}&_per_page=${perPage}`
    );

    if (!response.ok) {
        throw new Error('No se pudieron cargar los empleos');
    }

    const result = await response.json();

    return result.data;
}

// Consultar un empleo por ID
export async function getJobById(id) {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error('No se encontró el empleo');
    }

    return await response.json();
}

// Crear un empleo
export async function createJob(job) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(job)
    });

    if (!response.ok) {
        throw new Error('No se pudo publicar el empleo');
    }

    return await response.json();
}

// Actualizar un empleo
export async function updateJob(id, job) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(job)
    });

    if (!response.ok) {
        throw new Error('No se pudo actualizar el empleo');
    }

    return await response.json();
}

// Eliminar un empleo
export async function deleteJob(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar el empleo');
    }

    return true;
}