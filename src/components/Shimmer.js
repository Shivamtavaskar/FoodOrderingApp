const Shimmer = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Shimmer */}
      <div className="bg-white shadow-md px-6 py-4 flex items-center justify-between animate-pulse">
        <div className="h-10 w-32 bg-gray-300 rounded"></div>
        <div className="h-6 w-48 bg-gray-300 rounded"></div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Bar Shimmer */}
        <div className="h-10 w-full md:w-1/3 bg-gray-300 rounded mb-6 animate-pulse"></div>

        {/* Restaurant Cards Shimmer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array(8)
            .fill("")
            .map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse"
              >
                <div className="h-40 bg-gray-300"></div>

                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Footer Shimmer */}
      <div className="h-16 bg-gray-300 mt-10 animate-pulse"></div>
    </div>
  );
};

export default Shimmer;
