

const Shimmer = () => {
  return (
    <div className="shimmer-container">
      {/* Header */}
      <div className="shimmer-header">
        <div className="shimmer-logo"></div>
        <div className="shimmer-nav"></div>
      </div>

      {/* Body */}
      <div className="shimmer-body">
        {/* Search bar */}
        <div className="shimmer-search"></div>

        {/* Restaurant cards */}
        <div className="shimmer-cards">
          {Array(8)
            .fill("")
            .map((_, index) => (
              <div className="shimmer-card" key={index}>
                <div className="shimmer-img"></div>
                <div className="shimmer-line"></div>
                <div className="shimmer-line short"></div>
              </div>
            ))}
        </div>
      </div>

      {/* Footer */}
      <div className="shimmer-footer"></div>
    </div>
  );
};

export default Shimmer;
