import { RequestCard } from './RequestCard';

export const RequestGrid = ({ requests, loading = false, onRequestClick }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg h-96 animate-pulse"
          >
            <div className="w-full h-48 bg-neutral-200"></div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
              <div className="h-3 bg-neutral-200 rounded w-full"></div>
              <div className="h-3 bg-neutral-200 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!requests || requests.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-light text-lg">No requests found</p>
        <p className="text-text-lighter text-sm mt-1">Try adjusting your search filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {requests.map((request) => (
        <RequestCard
          key={request.id}
          request={request}
          onClick={onRequestClick}
        />
      ))}
    </div>
  );
};

export default RequestGrid;
