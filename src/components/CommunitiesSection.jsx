import React from 'react';
const CommunitiesSection = () => {
  return <section id="communities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#102141] mb-6">
            Join Our Communities
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Connect with like-minded professionals in our thriving online
            communities.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Discord Community */}
          <div className="bg-[#F5F9FF] p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-[#A8C7FF]">
            <div className="flex items-center mb-4">
              <img src="https://assets-global.website-files.com/6257adef93867e50d84d30e2/636e0a69f118df70ad7828d4_icon_clyde_blurple_RGB.png" alt="Discord Logo" className="h-10 w-auto mr-3" />
              <h3 className="text-2xl font-bold text-[#102141]">Discord</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Join channels for UI/UX, Frontend, Backend, Writing, Public
              Speaking, Podcasting, Cybersecurity, and more specialized topics.
            </p>
            <a href="#" className="bg-[#246BFF] text-white px-6 py-3 rounded-md inline-block font-medium hover:bg-[#A8C7FF] transition-colors duration-300">
              Join Discord
            </a>
          </div>
          {/* WhatsApp Community */}
          <div className="bg-[#F5F9FF] p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-[#A8C7FF]">
            <div className="flex items-center mb-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/1200px-WhatsApp.svg.png" alt="WhatsApp Logo" className="h-10 w-auto mr-3" />
              <h3 className="text-2xl font-bold text-[#102141]">WhatsApp</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Get updates, news, and opportunities directly in our general
              group. Stay connected with the community on the go.
            </p>
            <a href="#" className="bg-[#246BFF] text-white px-6 py-3 rounded-md inline-block font-medium hover:bg-[#A8C7FF] transition-colors duration-300">
              Join WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>;
};
export default CommunitiesSection;