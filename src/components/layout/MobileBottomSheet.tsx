import { Button, Heading, PinList } from '../ui';
import type { Pin } from '../../types';

interface MobileBottomSheetProps {
  isOpen: boolean;
  pins: Pin[];
  activePinId: string | null;
  isAddMode: boolean;
  onPinClick: (pin: Pin) => void;
  onPinDelete: (pin: Pin) => void;
  onPinEdit: (pin: Pin) => void;
  onToggleAddMode: () => void;
}

export const MobileBottomSheet = ({
  isOpen,
  pins,
  activePinId,
  isAddMode,
  onPinClick,
  onPinDelete,
  onPinEdit,
  onToggleAddMode,
}: MobileBottomSheetProps) => {
  if (!isOpen) return null;

  return (
    <div className='md:hidden absolute bottom-0 left-0 right-0 z-20 pointer-events-none p-4 flex flex-col items-center'>
      <div className='w-full max-w-lg pointer-events-auto'>
        <div className='bg-white shadow-2xl border border-neutral-200 rounded-t-[32px] overflow-hidden flex flex-col max-h-[48vh] animate-in slide-in-from-bottom-full duration-300'>
          <div className='w-12 h-1 bg-neutral-200 rounded-full mx-auto mt-2.5 mb-1.5' />
          <div className='px-5 pb-2.5 md:px-6 md:pb-4 border-b border-neutral-100 flex items-center justify-between'>
            <Heading level={2} className='text-base md:text-lg'>
              Pinned Locations
            </Heading>
            <span className='px-2 py-0.5 bg-neutral-100 text-neutral-500 rounded-lg text-xs font-mono'>
              {pins.length}
            </span>
          </div>
          <div className='flex-1 overflow-y-auto p-2.5 md:p-4'>
            <PinList
              pins={pins}
              activePinId={activePinId}
              onPinClick={onPinClick}
              onPinDelete={onPinDelete}
              onPinEdit={onPinEdit}
            />
          </div>
          <div className='p-3 md:p-4 border-t border-neutral-100 bg-neutral-50'>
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
