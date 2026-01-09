import React from 'react';
import { Spinner } from 'react-bootstrap';

const Loading = ({ text = 'Loading...' }) => {
  return (
    <div className="loading-wrapper">
      <div className="text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted">{text}</p>
      </div>
    </div>
  );
};

export default Loading;