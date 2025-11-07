import React from "react";

const RightContainer = () => {
  return (
    <div className="bg-white w-full p-13 ml-0 rounded-lg rounded-t-none border border-[#e4ebe4] border-t-0 border-l-0 text-[#181818] font-light">
      {/* === Title and Rate === */}
      <div className="flex justify-between items-start mb-15">
        <h2 className="text-[24px] tracking-tight font-medium leading-[26px] text-[#242424]">
          Expert Full Stack Web Developer | Custom Development | React, Node.js
        </h2>
        <span className="text-[20px] font-medium leading-[26px] text-[#242424]">
          $30.00/hr
        </span>
      </div>

      {/* === Short Intro === */}
      <p className="text-[16px] font-normal text-[#242424] mb-4">
        Expert in Custom Websites, Web Applications, Backend Systems, Databases,
        Cloud Solutions, and AI/ML Integrations.
      </p>

      {/* === Tech Stack === */}
      <div className="space-y-1 text-[16px] font-light text-[#181818]">
        <p>
          <strong>𝐖𝐞𝐛 𝐃𝐞𝐯𝐞𝐥𝐨𝐩𝐦𝐞𝐧𝐭:</strong> React.js, Vue.js, Next.js, Tailwind,
          Bootstrap, jQuery, TypeScript, JavaScript
        </p>
        <p>
          <strong>Backend Development:</strong> Node.js, Express.js, PHP, Laravel
        </p>
        <p>
          <strong>Database Management:</strong> MySQL, PostgreSQL, MongoDB, Redis, Firebase
        </p>
        <p>
          <strong>AI/ML Integration:</strong> TensorFlow, PyTorch, Scikit-learn, OpenAI API, Deepseek
        </p>
        <p>
          <strong>Other Tools:</strong> Git, Docker, AWS, Firebase, WebSockets, REST APIs, GraphQL
        </p>
      </div>

      {/* === Description === */}
      <p className="mt-4 text-[16px] font-normal text-[#181818]">
        Full stack web developer with 6+ years of experience in building custom
        websites, web applications, and AI/ML-powered solutions. Skilled in
        frontend and backend development with a focus on performance,
        scalability, and security.
      </p>

      {/* === What I Deliver === */}
      <div className="mt-5">
        <h3 className="text-[16px] font-semibold text-[#181818] mb-2">
          What I Deliver:
        </h3>
        <ol className="list-decimal list-inside text-[16px] font-normal text-[#181818] space-y-1">
          <li>Custom websites tailored to business needs</li>
          <li>Full stack web applications built from scratch</li>
          <li>Secure backend systems and API integrations</li>
          <li>
            AI/ML features such as chatbots, recommendation engines, predictive
            models
          </li>
          <li>Responsive, optimized, and mobile-friendly frontends</li>
        </ol>
      </div>
    </div>
  );
};

export default RightContainer;
