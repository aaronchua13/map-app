import { Button, Heading, PinList } from '../ui';
import type { Pin } from '../../types';

interface DesktopSidebarProps {
  isOpen: boolean;
  pins: Pin[];
  activePinId: string | null;
  isAddMode: boolean;
  onPinClick: (pin: Pin) => void;
  onPinDelete: (pin: Pin) => void;
  onPinEdit: (pin: Pin) => void;
  onToggleAddMode: () => void;
}

export const DesktopSidebar = ({
  isOpen,
  pins,
  activePinId,
  isAddMode,
  onPinClick,
  onPinDelete,
  onPinEdit,
  onToggleAddMode,
}: DesktopSidebarProps) => {
  if (!isOpen) return null;

  return (
    <div className='hidden md:block'>
      <div className='pointer-events-auto w-full max-w-[480px] animate-in fade-in slide-in-from-top-4 duration-300'>
        <div className='bg-white/90 backdrop-blur-md shadow-2xl border border-neutral-200 rounded-[32px] overflow-hidden flex flex-col max-h-[70vh]'>
          <div className='p-6 border-b border-neutral-100/50 bg-white/50 flex items-center justify-between'>
            <div className='flex items-center space-x-2'>
              <Heading level={2} className='text-xl'>
                Pinned Locations
              </Heading>
            </div>
            <span className='px-2 py-0.5 bg-neutral-100 text-neutral-500 rounded-lg text-xs font-mono'>
              {pins.length}
            </span>
          </div>
          <div className='flex-1 overflow-y-auto p-4 custom-scrollbar'>
            <PinList
              pins={pins}
              activePinId={activePinId}
              onPinClick={onPinClick}
              onPinDelete={onPinDelete}
              onPinEdit={onPinEdit}
            />
          </div>
          <div className='p-4 border-t border-neutral-100/50 bg-white/50'>
            <Button
              className={`w-full shadow-sm transition-all ${
                isAddMode ? 'bg-danger text-white border-none' : ''
              }`}
              variant={isAddMode ? 'danger' : 'outline'}
              size='sm'
              onClick={onToggleAddMode}
            >
              {isAddMode ? 'Cancel Adding' : '+ Add New Locations'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
