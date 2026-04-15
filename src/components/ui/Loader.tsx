import React from 'react';

const Loader = ({
  setIsGeocoding,
}: {
  setIsGeocoding: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <div className='absolute inset-0 z-[2000] flex items-center justify-center bg-neutral-900/20 backdrop-blur-[2px] animate-in fade-in duration-300'>
      <div className='bg-white p-6 rounded-[32px] shadow-2xl border border-neutral-200 flex flex-col items-center space-y-4 min-w-[200px]'>
        <div className='relative flex items-center justify-center'>
          <div className='w-12 h-12 border-4 border-brand-100 rounded-full'></div>
          <div className='absolute w-12 h-12 border-4 border-brand-600 rounded-full border-t-transparent animate-spin'></div>
        </div>
        <div className='text-center'>
          <p className='font-bold text-neutral-900'>Resolving Address</p>
          <p
            className='text-sm text-neutral-500 cursor-pointer hover:text-brand-600'
            onClick={() => setIsGeocoding(false)}
          >
            Finding the best match...
          </p>
        </div>
      </div>
    </div>
  );
};

export default Loader;
