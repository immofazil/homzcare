"use client";

import Image from "next/image";

interface TeamMember {
  name: string;
  role: string;
  division: string;
  location: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Mr. Rizwan Nasir",
    role: "Managing Director",
    division: "Homzcare Technical Services",
    location: "Dubai, United Arab Emirates",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&auto=format&fit=crop",
  },
  {
    name: "Tariq Al Hashimi",
    role: "Technical Operations Lead",
    division: "AC & MEP Engineering Division",
    location: "Palm Jumeirah & Marina Dispatch",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&auto=format&fit=crop",
  },
  {
    name: "Amina Al Mansoor",
    role: "Senior Automation Engineer",
    division: "Smart Home Controls & Systems",
    location: "Dubai, United Arab Emirates",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80&auto=format&fit=crop",
  },
  {
    name: "Karim Haddad",
    role: "SIRA Security Specialist",
    division: "Surveillance & Access Control",
    location: "Dubai, United Arab Emirates",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80&auto=format&fit=crop",
  },
  {
    name: "Lina Farooq",
    role: "Maintenance & Cleaning Coordinator",
    division: "Residential Care & Rapid Dispatch",
    location: "Dubai Springs & Villa Communities",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80&auto=format&fit=crop",
  },
];

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group bg-white border border-line/90 shadow-xs hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col sm:flex-row">
      <div className="relative w-full sm:w-40 md:w-44 aspect-[4/3] sm:aspect-auto sm:min-h-[168px] bg-slate-100 shrink-0 overflow-hidden">
        <Image
          src={member.image}
          alt={`${member.name}, ${member.role}`}
          fill
          sizes="(max-width: 640px) 100vw, 180px"
          className="object-cover object-center"
        />
      </div>

      <div className="flex-1 min-w-0 p-5 sm:p-6 flex flex-col justify-center bg-white">
        <p className="text-xs font-bold uppercase tracking-wider text-green font-heading mb-1">
          {member.role}
        </p>
        <h3 className="text-lg sm:text-xl font-bold font-heading text-navy leading-snug">
          {member.name}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1.5 font-sans">
          {member.division}
        </p>
        <p className="text-xs text-slate-500 mt-0.5 font-sans">
          {member.location}
        </p>
      </div>
    </article>
  );
}

export function EditorialTeamMosaic() {
  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC] border-t border-line/70">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-navy tracking-tight leading-tight">
              A team built for quality work and clean handovers.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
              Led by Managing Director Mr. Rizwan Nasir, our certified engineers, HVAC technicians, and cleaning specialists deliver accountable service across Dubai.
            </p>
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-navy font-heading shrink-0">
            Licensed Technical Operations in Dubai
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {teamMembers.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
