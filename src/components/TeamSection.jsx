import React from 'react';
const TeamSection = () => {
  const teamMembers = [{
    name: 'Sarah Johnson',
    role: 'Founder & CEO',
    bio: 'Passionate about connecting young talent with opportunities. Former tech executive with 10+ years experience.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
  }, {
    name: 'Michael Chen',
    role: 'Community Lead',
    bio: 'Building bridges between professionals. Background in community management and event planning.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
  }, {
    name: 'Priya Patel',
    role: 'Head of Programs',
    bio: 'Curriculum developer and education specialist focused on skill-building for the modern workplace.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
  }, {
    name: 'David Wilson',
    role: 'Partnerships Director',
    bio: 'Connecting STEERPS with organizations that share our mission. Former business development executive.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80'
  }];
  return <section id="team" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#102141] mb-6">
            Meet the Team
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            The passionate individuals behind STEERPS who are dedicated to
            helping young professionals thrive.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => <div key={index} className="text-center">
              <div className="mb-4 relative mx-auto w-48 h-48 rounded-full overflow-hidden">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-[#102141]">
                {member.name}
              </h3>
              <p className="text-[#246BFF] font-medium mb-2">{member.role}</p>
              <p className="text-gray-600">{member.bio}</p>
            </div>)}
        </div>
      </div>
    </section>;
};
export default TeamSection;