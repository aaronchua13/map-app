import { Badge, Button, Heading } from '../ui';

interface TopControlsProps {
  isListOpen: boolean;
  onToggleList: () => void;
}

export const TopControls = ({ isListOpen, onToggleList }: TopControlsProps) => {
  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center space-x-3 pointer-events-auto'>
        <div className='bg-white shadow-lg border border-neutral-200 rounded-2xl px-5 h-[52px] flex items-center space-x-3'>
          <Heading level={3} className='text-lg whitespace-nowrap'>
            Map Explorer
          </Heading>
          <Badge variant='info' className='scale-90'>
            Beta
          </Badge>
        </div>
        <Button
          variant={isListOpen ? 'primary' : 'secondary'}
          className={`shadow-lg h-[52px] w-[52px] !p-0 rounded-2xl transition-all ${
            !isListOpen
              ? 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50'
              : ''
          }`}
          onClick={onToggleList}
          title={isListOpen ? 'Hide Pin List' : 'Show Pin List'}
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' />
            <circle cx='12' cy='10' r='3' />
          </svg>
        </Button>
      </div>
    </div>
  );
};
