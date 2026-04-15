import React, { useState, useEffect } from 'react';
import type { Pin } from '../../types';
import { Heading } from './Heading';
import { Button } from './Button';
import { Input } from './Input';

interface EditPinModalProps {
  pin: Pin | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedPin: Pin) => void;
}

export const EditPinModal = ({ pin, isOpen, onClose, onSave }: EditPinModalProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (pin) {
      setName(pin.name);
      setDescription(pin.description);
    }
  }, [pin]);

  if (!isOpen || !pin) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...pin,
      name,
      description,
    });
    onClose();
  };

  return (
    <div className='absolute inset-0 z-[3000] flex items-center justify-center bg-neutral-900/40 backdrop-blur-sm animate-in fade-in duration-200'>
      <div 
        className='bg-white w-full max-w-md p-8 rounded-[32px] shadow-2xl border border-neutral-200 animate-in zoom-in-95 duration-200'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='flex items-center justify-between mb-6'>
          <Heading level={2} className='text-2xl'>Edit Location</Heading>
          <Button variant='ghost' size='sm' onClick={onClose} className='!p-2'>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </Button>
        </div>

        <form onSubmit={handleSubmit} className='space-y-6'>
          <Input 
            label="Location Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Favorite Coffee Shop"
            required
          />
          <div className='space-y-1.5'>
            <label className='text-sm font-semibold text-neutral-700 block'>Description</label>
            <textarea
              className='w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-brand-300 focus:ring-4 focus:ring-brand-50 transition-all min-h-[100px] resize-none'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add some details about this place..."
            />
          </div>

          <div className='flex space-x-3 pt-4'>
            <Button type='button' variant='secondary' className='flex-1' onClick={onClose}>
              Cancel
            </Button>
            <Button type='submit' variant='primary' className='flex-1'>
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
