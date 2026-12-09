const Preloader = ({ isExiting }) => {
  return (
    <div
      className={`preloader ${isExiting ? "preloader--exit" : ""}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <svg
        className="preloader__logo"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <g
          stroke="currentColor"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="preloader__path preloader__path--c"
            d="M 142 52 A 64 64 0 1 0 142 148"
          />
          <path
            className="preloader__path preloader__path--a"
            d="M 62 156 L 104 42 L 146 156 M 78 122 L 130 122"
          />
        </g>
      </svg>
    </div>
  );
};

export default Preloader;
