import { useEffect, useRef } from 'react';
import type { Pin } from '../../types';
import { Heading, Text } from './Heading';

interface PinListProps {
  pins: Pin[];
  activePinId?: string | null;
  onPinClick: (pin: Pin) => void;
  onPinDelete?: (pin: Pin) => void;
  onPinEdit?: (pin: Pin) => void;
  className?: string;
}

export const PinList = ({
  pins,
  activePinId,
  onPinClick,
  onPinDelete,
  onPinEdit,
  className = '',
}: PinListProps) => {
  const listEndRef = useRef<HTMLDivElement>(null);
  const activeItemRef = useRef<HTMLDivElement>(null);
  const prevPinsLength = useRef(pins.length);

  useEffect(() => {
    if (pins.length > prevPinsLength.current) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    } else if (activePinId) {
      activeItemRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    prevPinsLength.current = pins.length;
  }, [pins.length, activePinId]);

  return (
    <div className={`space-y-2 ${className}`}>
      {pins.map((pin) => (
        <div 
          key={pin.id} 
          className="group relative"
          ref={activePinId === pin.id ? activeItemRef : null}
        >
          <button
            onClick={() => onPinClick(pin)}
            className={`w-full text-left p-3 md:p-4 rounded-2xl transition-all border ${
              activePinId === pin.id
                ? 'bg-danger/5 border-danger/20 shadow-sm'
                : 'bg-white border-transparent hover:bg-neutral-50 hover:border-neutral-100'
            }`}
          >
            <div className='flex items-start space-x-2 md:space-x-3'>
              <div
                className={`mt-0.5 p-1.5 md:p-2 rounded-lg ${
                  activePinId === pin.id
                    ? 'bg-danger/10 text-danger'
                    : 'bg-neutral-100 text-neutral-400'
                }`}
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='18'
                  height='18'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                >
                  <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' />
                  <circle cx='12' cy='10' r='3' />
                </svg>
              </div>
              <div className='flex-1 overflow-hidden pr-16'>
                <Heading
                  level={4}
                  className={`text-base truncate ${
                    activePinId === pin.id ? 'text-danger' : 'text-neutral-900'
                  }`}
                >
                  {pin.name}
                </Heading>
                <Text variant='muted' className='text-xs md:text-sm truncate'>
                  {pin.description}
                </Text>
              </div>
            </div>
          </button>

          <div className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 flex items-center space-x-0.5 md:space-x-1">
            {onPinEdit && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPinEdit(pin);
                }}
                className="p-1.5 md:p-2 rounded-xl text-neutral-400 hover:text-brand-600 hover:bg-brand-50 transition-all"
                title="Edit location"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="md:w-[18px] md:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            )}
            
            {onPinDelete && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPinDelete(pin);
                }}
                className="p-1.5 md:p-2 rounded-xl text-neutral-400 hover:text-danger hover:bg-rose-50 transition-all"
                title="Delete location"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="md:w-[18px] md:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                </svg>
              </button>
            )}
          </div>
        </div>
      ))}
      
      <div ref={listEndRef} />

      {pins.length === 0 && (
        <div className='text-center py-12'>
          <Text variant='muted'>No pins found.</Text>
        </div>
      )}
    </div>
  );
};
