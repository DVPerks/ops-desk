import React from "react";
import ReactDOM from "react-dom/client";
import './index.css'
import App from './App.tsx'
import { DirectoryProvider } from 
  "./features/directory/context/DirectoryProvider";

const rootElement = document.getElementById("root");

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <DirectoryProvider>
        <App />
      </DirectoryProvider>
    </React.StrictMode>
  );
}
