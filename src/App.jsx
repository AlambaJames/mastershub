import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/layout/Navbar";
import AuthModal from "./components/auth/AuthModal";
import CatalogView from "./components/courses/CatalogView";
import CourseReader from "./components/courses/CourseReader";
import PaymentModal from "./components/courses/PaymentModal";
import TerminalLauncher from "./components/terminal/TerminalLauncher";
import AdminWorkspace from "./components/admin/AdminWorkspace";

function MastersHubShell() {
  const { currentUser } = useApp();
  const [activeView, setActiveView] = useState("catalog");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedTier, setSelectedTier] = useState("beginner");
  const [paymentCourse, setPaymentCourse] = useState(null);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState("student");
  const [terminalOpen, setTerminalOpen] = useState(false);

  const handleSelectCourse = (course, tier = "beginner") => {
    setSelectedCourse(course);
    setSelectedTier(tier);
    setActiveView("reader");
  };

  return (
    <div className="min-h-screen bg-ash-50 font-serif text-ash-900">
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenAuth={() => {
          setAuthMode("student");
          setAuthModalOpen(true);
        }}
        onOpenAdminLogin={() => {
          setAuthMode("admin");
          setAuthModalOpen(true);
        }}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {activeView === "admin" && currentUser?.role === "admin" ? (
        <AdminWorkspace />
      ) : activeView === "reader" && selectedCourse ? (
        <CourseReader
          course={selectedCourse}
          initialTier={selectedTier}
          onBack={() => setActiveView("catalog")}
          onRequestUnlock={(course) => setPaymentCourse(course)}
        />
      ) : (
        <CatalogView
          onSelectCourse={handleSelectCourse}
          onRequestUnlock={(course) => setPaymentCourse(course)}
          onRequireAuth={() => {
            setAuthMode("student");
            setAuthModalOpen(true);
          }}
        />
      )}

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onAdminSuccess={() => setActiveView("admin")}
      />

      <PaymentModal course={paymentCourse} onClose={() => setPaymentCourse(null)} />

      <TerminalLauncher isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MastersHubShell />
    </AppProvider>
  );
}