import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { BackendProvider } from './context/BackendContext';

import { Dashboard } from './pages/Dashboard';
import { FashionTrends } from './pages/FashionTrends';
import { CombinedTrendAnalysis } from './pages/CombinedTrendAnalysis';
import { HmSalesAnalysis } from './pages/HmSalesAnalysis';
import { AiInsights } from './pages/AiInsights';
import { ImageTags } from './pages/ImageTags';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={(tab) => setActiveTab(tab)} />;
      case 'fashion-trends':
        return <FashionTrends />;
      case 'combined-trends':
        return <CombinedTrendAnalysis />;
      case 'hm-sales':
        return <HmSalesAnalysis />;
      case 'ai-insights':
        return <AiInsights />;
      case 'image-tags':
        return <ImageTags />;
      default:
        return <Dashboard onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col font-sans">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content Area */}
      <div className="lg:pl-72 flex flex-col flex-1">
        <Header 
          onOpenSidebar={() => setSidebarOpen(true)} 
          activeTab={activeTab} 
        />

        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto w-full">
          {renderActivePage()}
        </main>

        <footer className="py-6 px-8 border-t border-fashion-border/60 text-center text-xs text-zinc-400">
          <p>© Automatic System for Detecting Trends in Fashion — College Capstone Project</p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Flask Backend: <code className="text-zinc-600">http://127.0.0.1:5000</code> • Multimodal CLIP + H&M Sales Data + Gemini AI
          </p>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BackendProvider>
      <AppContent />
    </BackendProvider>
  );
}
