import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import SolutionsPage from './pages/SolutionsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ServiceDetail from './pages/ServiceDetail';
import SolutionDetail from './pages/SolutionDetail';
import AdminDashboard from './pages/AdminDashboard';
import CarrersPage from './pages/CarrersPage';
import JobDetailPage from './pages/JobDetailPage';
import { WhatsAppButton } from './components/WhatsAppButton';
import { DesignVersionProvider } from './context/DesignVersionContext';
import { DesignVersionSwitcher } from './components/DesignVersionSwitcher';
import { AppPreloader } from './components/AppPreloader';

// 👇 Type definitions
type Category = 'technology' | 'business' | 'publicServices';

interface Job {
  title: string;
  type: string;
  location: string;
  description: string;
}

function App() {
  const [jobOpenings, setJobOpenings] = useState<Record<Category, Job[]>>({
    technology: [],
    business: [],
    publicServices: [],
  });

  // ✅ Load jobs from localStorage on mount
  useEffect(() => {
    const savedJobs = JSON.parse(localStorage.getItem('jobOpenings') || '{}');
    if (savedJobs) {
      setJobOpenings({
        technology: savedJobs.technology || [],
        business: savedJobs.business || [],
        publicServices: savedJobs.publicServices || [],
      });
    }
  }, []);

  // ✅ Save jobs to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('jobOpenings', JSON.stringify(jobOpenings));
  }, [jobOpenings]);

  // ✅ Add job
  const handleAddJob = (category: Category, job: Job) => {
    setJobOpenings(prev => ({
      ...prev,
      [category]: [...prev[category], job],
    }));
  };

  // ✅ Remove job
  const handleRemoveJob = (category: Category, index: number) => {
    setJobOpenings(prev => ({
      ...prev,
      [category]: prev[category].filter((_, i) => i !== index),
    }));
  };

  return (
    <AppPreloader>
    <DesignVersionProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:service" element={<ServiceDetail />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/solutions/:solution" element={<SolutionDetail />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* ✅ Careers Page shows persisted jobs */}
            <Route
              path="/carrerspage"
              element={<CarrersPage jobOpenings={jobOpenings} />}
            />
            <Route path="/job/:title" element={<JobDetailPage />} />

            {/* Admin Dashboard manages job data */}
            <Route
              path="/admin"
              element={
                <AdminDashboard
                  jobOpenings={jobOpenings}
                  onAddJob={handleAddJob}
                  onRemoveJob={handleRemoveJob}
                />
              }
            />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
          <DesignVersionSwitcher />
        </div>
      </Router>
    </DesignVersionProvider>
    </AppPreloader>
  );
}

export default App;
