import React from 'react';
import ReactDOM from 'react-dom/client'; 
const heading = React.createElement("div", 
    { className: "App" },
  React.createElement("header", { className: "App-header" },
    React.createElement("h1", null, "Welcome to My App1")));

    ReactDOM.createRoot(document.getElementById('root')).render(heading);
