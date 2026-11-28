import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider, useData } from './context/DataContext';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';

// Student Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { CourseRegistration } from './pages/student/CourseRegistration';
import { AvailableCourses } from './pages/student/AvailableCourses';
import { RegisteredCourses } from './pages/student/RegisteredCourses';
import { StudentTimetable } from './pages/student/StudentTimetable';
import { GradesGPA } from './pages/student/GradesGPA';
import { AcademicPlan } from './pages/student/AcademicPlan';
import { TuitionInfo } from './pages/student/TuitionInfo';
import { StudentProfile } from './pages/student/StudentProfile';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { RegistrationRequests } from './pages/admin/RegistrationRequests';
import { StudentsManagement } from './pages/admin/StudentsManagement';
import { DoctorsManagement } from './pages/admin/DoctorsManagement';
import { CoursesManagement } from './pages/admin/CoursesManagement';
import { FacultiesManagement } from './pages/admin/FacultiesManagement';
import { Reports } from './pages/admin/Reports';
import { Settings } from './pages/admin/Settings';

// Doctor Pages
import { DoctorDashboard } from './pages/doctor/DoctorDashboard';
import { DoctorCourses } from './pages/doctor/DoctorCourses';
import { AttendanceManagement } from './pages/doctor/AttendanceManagement';
import { GradesManagement } from './pages/doctor/GradesManagement';
import { DoctorTimetable } from './pages/doctor/DoctorTimetable';

// Advisor Pages
import { AdvisorDashboard } from './pages/advisor/AdvisorDashboard';
import { AdvisorStudents } from './pages/advisor/AdvisorStudents';

// Officer Pages
import { OfficerDashboard } from './pages/officer/OfficerDashboard';
import { CourseAvailability } from './pages/officer/CourseAvailability';

// Route Redirector based on Active Persona
const RootRedirector = () => {
  const { currentUser } = useData();

  if (!currentUser) return <Navigate to="/login" replace />;

  switch (currentUser.role) {
    case 'admin':
      return <Navigate to="/admin/dashboard" replace />;
    case 'doctor':
      return <Navigate to="/doctor/dashboard" replace />;
    case 'advisor':
      return <Navigate to="/advisor/dashboard" replace />;
    case 'officer':
      return <Navigate to="/officer/dashboard" replace />;
    case 'student':
    default:
      return <Navigate to="/student/dashboard" replace />;
  }
};

function App() {
  return (
    <DataProvider>
      <Router>
        <Routes>
          {/* Default / Root Redirect */}
          <Route path="/" element={<RootRedirector />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Student Routes */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/register" element={<CourseRegistration />} />
          <Route path="/student/courses" element={<AvailableCourses />} />
          <Route path="/student/registered-courses" element={<RegisteredCourses />} />
          <Route path="/student/timetable" element={<StudentTimetable />} />
          <Route path="/student/grades" element={<GradesGPA />} />
          <Route path="/student/plan" element={<AcademicPlan />} />
          <Route path="/student/tuition" element={<TuitionInfo />} />
          <Route path="/student/profile" element={<StudentProfile />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/requests" element={<RegistrationRequests />} />
          <Route path="/admin/students" element={<StudentsManagement />} />
          <Route path="/admin/doctors" element={<DoctorsManagement />} />
          <Route path="/admin/courses" element={<CoursesManagement />} />
          <Route path="/admin/structure" element={<FacultiesManagement />} />
          <Route path="/admin/timetable" element={<StudentTimetable />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/settings" element={<Settings />} />

          {/* Doctor Routes */}
          <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
          <Route path="/doctor/courses" element={<DoctorCourses />} />
          <Route path="/doctor/attendance" element={<AttendanceManagement />} />
          <Route path="/doctor/grades" element={<GradesManagement />} />
          <Route path="/doctor/timetable" element={<DoctorTimetable />} />

          {/* Advisor Routes */}
          <Route path="/advisor/dashboard" element={<AdvisorDashboard />} />
          <Route path="/advisor/students" element={<AdvisorStudents />} />
          <Route path="/advisor/requests" element={<RegistrationRequests />} />

          {/* Officer Routes */}
          <Route path="/officer/dashboard" element={<OfficerDashboard />} />
          <Route path="/officer/availability" element={<CourseAvailability />} />
          <Route path="/officer/requests" element={<RegistrationRequests />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </DataProvider>
  );
}

export default App;
