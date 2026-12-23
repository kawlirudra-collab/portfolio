import { AnimatePresence } from 'framer-motion';
import { PortfolioProvider, usePortfolio } from './state/PortfolioContext';
import { ToastProvider } from './components/ui/ToastProvider';
import { Grain } from './components/ui/Primitives';
import { VendingStage } from './components/machine/VendingStage';
import { CalibrationDrawer } from './components/machine/CalibrationDrawer';
import { StudioHud } from './components/hud/StudioHud';
import { InspectionRoom } from './components/inspection/InspectionRoom';
import { FastIndex } from './components/FastIndex';
import { MobileShowcase } from './components/MobileShowcase';

function PortfolioShell() {
  const { isDesktop, view } = usePortfolio();

  return (
    <>
      <AnimatePresence mode="wait">
        {view === 'index' ? (
          <FastIndex key="index" />
        ) : isDesktop ? (
          <div key="machine" className="fixed inset-0">
            <VendingStage />
            <StudioHud />
            <CalibrationDrawer />
          </div>
        ) : (
          <MobileShowcase key="mobile" />
        )}
      </AnimatePresence>
      <InspectionRoom />
      <Grain />
    </>
  );
}

export function App() {
  return (
    <ToastProvider>
      <PortfolioProvider>
        <PortfolioShell />
      </PortfolioProvider>
    </ToastProvider>
  );
}

export default App;
