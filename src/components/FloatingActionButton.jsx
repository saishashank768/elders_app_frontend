import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FloatingActionButton = ({ to = '/create-request' }) => {
  return (
    <Link
      to={to}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-secondary to-accent rounded-full shadow-modal hover:shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
      aria-label="Create new request"
    >
      <Plus className="w-6 h-6 md:w-7 md:h-7 text-white group-hover:rotate-90 transition-transform duration-300" />
    </Link>
  );
};

export default FloatingActionButton;
