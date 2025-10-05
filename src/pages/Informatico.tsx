import React from "react";

const Informatico: React.FC = () => {
  return (
    <div className="min-h-screen w-full">
      <iframe
        title="Servicios Informático"
        src="/servicios/"
        className="w-full"
        style={{ minHeight: "100vh", border: "none" }}
      />
    </div>
  );
};

export default Informatico;


