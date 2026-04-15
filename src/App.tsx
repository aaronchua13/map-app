import { useState } from 'react';
import {
  Map,
  EditPinModal,
  Loader,
} from './components/ui';
import { TopControls } from './components/layout/TopControls';
import { DesktopSidebar } from './components/layout/DesktopSidebar';
import { MobileBottomSheet } from './components/layout/MobileBottomSheet';
import type { Pin } from './types';
import { usePins } from './hooks/usePins';

function App() {
  const {
    pins,
    activePinId,
    isGeocoding,
    addPinAtLocation,
    deletePin,
    updatePin,
    selectPin,
    setIsGeocoding,
  } = usePins();

  const [isListOpen, setIsListOpen] = useState(true);
  const [isAddMode, setIsAddMode] = useState(false);
  const [editingPin, setEditingPin] = useState<Pin | null>(null);

  const handlePinClick = (pin: Pin) => {
    selectPin(pin.id);
  };

  const handleMapClick = async (lat: number, lon: number) => {
    await addPinAtLocation(lat, lon);
  };

  const handlePinDelete = (pinToDelete: Pin) => {
    deletePin(pinToDelete.id);
  };

  const handlePinUpdate = (updatedPin: Pin) => {
    updatePin(updatedPin);
  };

  return (
    <div className='h-screen w-screen flex overflow-hidden bg-neutral-50 relative font-sans'>
      <main className='flex-1 relative flex flex-col h-full'>
        <div className='absolute top-6 left-6 right-6 z-10 flex flex-col space-y-4 pointer-events-none'>
          <TopControls 
            isListOpen={isListOpen} 
            onToggleList={() => setIsListOpen(!isListOpen)} 
          />
          
          <DesktopSidebar 
            isOpen={isListOpen}
            pins={pins}
            activePinId={activePinId}
            isAddMode={isAddMode}
            onPinClick={handlePinClick}
            onPinDelete={handlePinDelete}
            onPinEdit={setEditingPin}
            onToggleAddMode={() => setIsAddMode(!isAddMode)}
          />
        </div>

        <MobileBottomSheet 
          isOpen={isListOpen}
          pins={pins}
          activePinId={activePinId}
          isAddMode={isAddMode}
          onPinClick={handlePinClick}
          onPinDelete={handlePinDelete}
          onPinEdit={setEditingPin}
          onToggleAddMode={() => setIsAddMode(!isAddMode)}
        />

        <Map
          pins={pins}
          activePinId={activePinId}
          onPinClick={handlePinClick}
          onMapClick={isAddMode ? handleMapClick : undefined}
          onLocate={isAddMode ? handleMapClick : undefined}
          isAddMode={isAddMode}
          showUserLocation={!isListOpen || isAddMode}
          className='h-full w-full'
        />

        {isGeocoding && <Loader setIsGeocoding={setIsGeocoding} />}

        <EditPinModal
          pin={editingPin}
          isOpen={!!editingPin}
          onClose={() => setEditingPin(null)}
          onSave={handlePinUpdate}
        />
      </main>
    </div>
  );
}

export default App;
