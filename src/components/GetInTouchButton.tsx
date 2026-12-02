import Link from 'next/link';

interface GetInTouchButtonProps {
  className?: string;
  text?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

// A server component: the hover and press scale is plain CSS, so no client
// JavaScript (and no framer-motion) is shipped for it.
const GetInTouchButton = ({
  className = '',
  text = 'Get in Touch',
  variant = 'primary'
}: GetInTouchButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded font-semibold transition-all duration-300 hover:scale-105 active:scale-95 motion-reduce:transform-none';

  const variantStyles = {
    primary: 'bg-[#FFD700] text-black hover:bg-[#FFE44D]',
    secondary: 'bg-black text-[#FFD700] hover:bg-neutral-900',
    outline: 'border-2 border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-black'
  };

  return (
    <div>
      <Link
        href="/get-in-touch-pretoria"
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      >
        {text}
      </Link>
    </div>
  );
};

export default GetInTouchButton;
