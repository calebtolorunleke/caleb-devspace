const Preloader = ({ isExiting }) => {
  return (
    <div
      className={`preloader ${isExiting ? "preloader--exit" : ""}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <svg
        className="preloader__logo"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        {/* C — flowing outer letter */}
        <path
          className="preloader__path preloader__path--c"
          d="M68 23 C58 14 47 11 36 14 C18 18 9 33 11 51 C13 69 27 83 45 82 C54 82 63 78 69 71"
        />

        {/* A — geometric inner letter */}
        <path
          className="preloader__path preloader__path--a"
          d="M37 73 L57 29 L79 73 M47 55 H69"
        />
      </svg>
    </div>
  );
};

export default Preloader;
