"use client";
import { useState } from "react";
import { useDealer } from "@/context/DealerContext";
import DealerSidebar from "./DealerSidebar";
import DealerHeader from "./DealerHeader";
import DealerModal, { DealerModalType, DealerModalData } from "./DealerModal";
import DashboardSection from "./sections/DashboardSection";
import FleetSection from "./sections/FleetSection";
import ActivityLogSection from "./sections/ActivityLogSection";
import TeamAnalyticsSection from "./sections/TeamAnalyticsSection";
import EarningsSection from "./sections/EarningsSection";
import ServiceSection from "./sections/ServiceSection";
import FaultsSection from "./sections/FaultsSection";
import InventorySection from "./sections/InventorySection";
import PromotionsSection from "./sections/PromotionsSection";
import AIRevenueSection from "./sections/AIRevenueSection";
import SettingsSection from "./sections/SettingsSection";
import TrainingSection from "./sections/TrainingSection";
import SupportSection from "./sections/SupportSection";
import FeatureRequestModal from "./FeatureRequestModal";
import AddCartModal from "./AddCartModal";

export default function DealerLayout() {
  const { activeSection, sidebarOpen, setSidebarOpen } = useDealer();
  const [showFeatureRequest, setShowFeatureRequest] = useState(false);
  const [addCartOpen, setAddCartOpen] = useState(false);
  const [modalType, setModalType] = useState<DealerModalType>(null);
  const [modalData, setModalData] = useState<DealerModalData>({});

  const openModal = (type: DealerModalType, data: DealerModalData = {}) => {
    setModalType(type);
    setModalData(data);
  };

  const closeModal = () => {
    setModalType(null);
    setModalData({});
  };

  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":      return <DashboardSection openModal={openModal} onAddCart={() => setAddCartOpen(true)} />;
      case "fleet":          return <FleetSection openModal={openModal} />;
      case "activity-log":   return <ActivityLogSection />;
      case "team-analytics": return <TeamAnalyticsSection />;
      case "earnings":       return <EarningsSection />;
      case "service":        return <ServiceSection openModal={openModal} />;
      case "faults":         return <FaultsSection />;
      case "inventory":      return <InventorySection onFeatureRequest={() => setShowFeatureRequest(true)} />;
      case "promotions":     return <PromotionsSection />;
      case "ai-revenue":     return <AIRevenueSection />;
      case "settings":       return <SettingsSection />;
      case "training":       return <TrainingSection />;
      case "support":        return <SupportSection />;
      default:               return <DashboardSection openModal={openModal} onAddCart={() => setAddCartOpen(true)} />;
    }
  };

  return (
    <div className="dealer-layout">
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <DealerSidebar onFeatureRequest={() => setShowFeatureRequest(true)} />

      <main className="dealer-main">
        <DealerHeader onAddCart={() => setAddCartOpen(true)} />
        <div className="section-content fade-in" key={activeSection}>
          {renderSection()}
        </div>
      </main>

      {showFeatureRequest && (
        <FeatureRequestModal onClose={() => setShowFeatureRequest(false)} />
      )}

      <AddCartModal open={addCartOpen} onClose={() => setAddCartOpen(false)} />

      {modalType && (
        <DealerModal type={modalType} data={modalData} onClose={closeModal} />
      )}
    </div>
  );
}
