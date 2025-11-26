import { Heart, Share2, MapPin, Clock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatTimeAgo, formatDistanceInKmOrM } from '@utils/formatters';
import clsx from 'clsx';
import OfferHelpButton from '@components/OfferHelpButton';


export const RequestCard = ({ request, onClick }) => {
  const urgencyColors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800',
  };

  return (
    <Link
      to={`/request/${request.id}`}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="bg-white rounded-lg overflow-hidden shadow-card hover:shadow-modal transition-all duration-300 h-full flex flex-col">
        {/* Image Container */}
        <div className="relative w-full h-48 bg-neutral-200 overflow-hidden">
          <img
            src={request.image}
            alt={request.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
            <div className="flex gap-2 flex-wrap">
              {request.is_live && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                  Live
                </span>
              )}
              <span className={clsx('px-2 py-1 rounded-full text-xs font-semibold', urgencyColors[request.urgency])}>
                {request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}
              </span>
            </div>
            <button
              className="p-1.5 bg-white rounded-full hover:bg-neutral-100 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Heart className="w-4 h-4 text-red-500" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Title */}
          <h3 className="font-poppins font-bold text-base text-text line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {request.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-text-light line-clamp-2 mb-3 flex-1">
            {request.description}
          </p>

          {/* Meta Info */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-text-light">
              <MapPin className="w-4 h-4 flex-shrink-0 text-secondary" />
              <span className="truncate">{request.location}</span>
            </div>
            <div className="flex items-center gap-2 text-text-light">
              <Clock className="w-4 h-4 flex-shrink-0 text-accent" />
              <span>{formatTimeAgo(request.date_created)}</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="px-4 pb-4 pt-2 border-t border-neutral-200">
          <OfferHelpButton requestId={request.id} onSuccess={() => { /* refresh parent or show toast */ }} />
          <button className="w-full py-2 px-3 bg-gradient-to-r from-primary to-primary-700 text-white rounded-lg font-medium text-sm hover:shadow-subtle transition-all duration-200 flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" />
            Offer Help
          </button>
        </div>
      </div>
    </Link>
  );
};

export default RequestCard;
