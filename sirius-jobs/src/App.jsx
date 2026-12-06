import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import HomePage from './pages/HomePage';
import JobsPage from './pages/JobsPage';
import JobPage from './pages/JobPage';
import AddJobPage from './pages/AddJobPage';
import EditJobPage from './pages/EditJobPage';

import './App.css';

export default function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<HomePage />} />

                <Route path="/jobs" element={<JobsPage />} />

                <Route path="/jobs/:id" element={<JobPage />} />

                <Route path="/add-job" element={<AddJobPage />} />

                <Route path="/edit-job/:id" element={<EditJobPage />} />

                <Route
                    path="*"
                    element={
                        <main className="error-state">
                            <h1>404</h1>
                            <p>Página no encontrada en SiriusJobs.</p>
                        </main>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}