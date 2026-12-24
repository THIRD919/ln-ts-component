import { Routes, Route } from "react-router";
import PublicLayout from "./layouts/PublicLayout";
import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./pages/admin/Login";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Home from "./pages/home";
import History from "./pages/about/history";
import Mission from "./pages/about/mission";
import Executives from "./pages/about/executives";
import Structure from "./pages/about/structure";
import Dermatology from "./pages/services/dermatology";
import Ophthalmology from "./pages/services/ophthalmology";
import Dentistry from "./pages/services/dentistry";
import Orthopedics from "./pages/services/orthopedics";
import Cardiology from "./pages/services/cardiology";
import Neurology from "./pages/services/neurology";
import Feline from "./pages/services/feline";
import Oncology from "./pages/services/oncology";
import Physiotherapy from "./pages/services/physiotherapy";
import Endocrinology from "./pages/services/endocrinology";
import Gastroenterology from "./pages/services/gastroenterology";
import Nephrology from "./pages/services/nephrology";
import Acupuncture from "./pages/services/acupuncture";
import Exotic from "./pages/services/exotic";
import Aquatic from "./pages/services/aquatic";
import SoftTissueSurgery from "./pages/services/soft-tissue-surgery";
import OrthopedicSurgery from "./pages/services/orthopedic-surgery";
import Anesthesiology from "./pages/services/anesthesiology";
import DentalSurgery from "./pages/services/dental-surgery";
import Endoscopy from "./pages/services/endoscopy";
import Ultrasound from "./pages/services/ultrasound";
import XRay from "./pages/services/x-ray";
import CtScan from "./pages/services/ct-scan";
import HematologyLab from "./pages/services/hematology-lab";
import Icu from "./pages/services/icu";
import Emergency from "./pages/services/emergency";
import InternalMedicine from "./pages/services/internal-medicine";
import Announcements from "./pages/news/announcements";
import PetKnowledge from "./pages/news/pet-knowledge";
import Contact from "./pages/contacts/contact";

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about/history" element={<History />} />
        <Route path="/about/mission" element={<Mission />} />
        <Route path="/about/executives" element={<Executives />} />
        <Route path="/about/structure" element={<Structure />} />
        <Route path="/services/dermatology" element={<Dermatology />} />
        <Route path="/services/ophthalmology" element={<Ophthalmology />} />
        <Route path="/services/dentistry" element={<Dentistry />} />
        <Route path="/services/orthopedics" element={<Orthopedics />} />
        <Route path="/services/cardiology" element={<Cardiology />} />
        <Route path="/services/neurology" element={<Neurology />} />
        <Route path="/services/feline" element={<Feline />} />
        <Route path="/services/oncology" element={<Oncology />} />
        <Route path="/services/physiotherapy" element={<Physiotherapy />} />
        <Route path="/services/endocrinology" element={<Endocrinology />} />
        <Route path="/services/gastroenterology" element={<Gastroenterology />} />
        <Route path="/services/nephrology" element={<Nephrology />} />
        <Route path="/services/acupuncture" element={<Acupuncture />} />
        <Route path="/services/exotic" element={<Exotic />} />
        <Route path="/services/aquatic" element={<Aquatic />} />
        <Route path="/services/soft-tissue-surgery" element={<SoftTissueSurgery />} />
        <Route path="/services/orthopedic-surgery" element={<OrthopedicSurgery />} />
        <Route path="/services/anesthesiology" element={<Anesthesiology />} />
        <Route path="/services/dental-surgery" element={<DentalSurgery />} />
        <Route path="/services/endoscopy" element={<Endoscopy />} />
        <Route path="/services/ultrasound" element={<Ultrasound />} />
        <Route path="/services/x-ray" element={<XRay />} />
        <Route path="/services/ct-scan" element={<CtScan />} />
        <Route path="/services/hematology-lab" element={<HematologyLab />} />
        <Route path="/services/icu" element={<Icu />} />
        <Route path="/services/emergency" element={<Emergency />} />
        <Route path="/services/internal-medicine" element={<InternalMedicine />} />
        <Route path="/news/announcements" element={<Announcements />} />
        <Route path="/news/pet-knowledge" element={<PetKnowledge />} />
        <Route path="/contacts/contact" element={<Contact />} />
      </Route>

      <Route path="/admin/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;