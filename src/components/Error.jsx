import { Link, useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();

  return (
    <main className="error-page">
      <section className="error-card" aria-labelledby="error-title">
        <div className="error-illustration" aria-hidden="true">
          <span className="fork">|||</span>
          <span className="plate"><span>404</span></span>
          <span className="knife">I</span>
        </div>

        <p className="error-code">{error?.status || "404"} Error</p>
        <h1 id="error-title">This dish is not on the menu</h1>
        <p className="error-message">
          The page you are looking for does not exist or has been moved.
        </p>

        <Link className="error-button" to="/">
          Back to home
        </Link>
      </section>
    </main>
  );
};

export default Error;