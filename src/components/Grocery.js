import React, { use, useState } from "react";

const Section = ({ title, Description, isVisible, setIsVisible}) => {

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-lg font-semibold text-gray-800">{title}</p>

        <button
          onClick={() => setIsVisible()}
          className="text-blue-600 font-medium hover:underline"
        >
          {isVisible ? "Hide" : "Show"}
        </button>
      </div>

      {/* Description */}
      {isVisible && (
        <p className="mt-3 text-gray-600 leading-relaxed">{Description}</p>
      )}
    </div>
  );
};

const Grocery = () => {

  const [controlVisible, setControlVisible] = useState("Team")
  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Grocery Component
      </h1>

      <Section
        title="Team"
        Description="This is the section which has the team component"
        isVisible={controlVisible === "Team"}
        setIsVisible={() => {setControlVisible("Team")}}
      />

      <Section
        title="Profile"
        Description="This is the section which has the Profile component"
        isVisible={controlVisible === "Profile"}
        setIsVisible={() => {setControlVisible("Profile")}}
      />

      <Section
        title="Careers"
        Description="This is the section which has the Careers component"
        isVisible={controlVisible === "Careers"}
        setIsVisible={() => {setControlVisible("Careers")}}
      />
    </div>
  );
};

export default Grocery;
