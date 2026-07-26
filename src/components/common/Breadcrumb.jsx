import React from 'react';
import { Link } from 'react-router-dom';

const Breadcrumb = ({ title, description, paths = [] }) => {
  return (
    <div className="page-title" data-aos="fade-down">
      <div className="heading">
        <div className="container">
          <div className="row d-flex justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="heading-title">{title}</h1>
              {description && <p className="mb-0">{description}</p>}
            </div>
          </div>
        </div>
      </div>
      <nav className="breadcrumbs">
        <div class="container">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            {paths.map((path, idx) => (
              <li 
                key={idx} 
                className={idx === paths.length - 1 ? 'current' : ''}
              >
                {idx === paths.length - 1 ? (
                  path.name
                ) : (
                  <Link to={path.url}>{path.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </div>
  );
};

export default Breadcrumb;
