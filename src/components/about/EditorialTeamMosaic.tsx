import Image from "next/image";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "rizwan",
    name: "Mr. Rizwan Nasir",
    role: "Managing Director",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "tariq",
    name: "Tariq Al Hashimi",
    role: "Technical Operations Lead",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "amina",
    name: "Amina Al Mansoor",
    role: "Senior Automation Engineer",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "karim",
    name: "Karim Haddad",
    role: "SIRA Security Specialist",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "lina",
    name: "Lina Farooq",
    role: "Care & Dispatch Coordinator",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80&auto=format&fit=crop",
  },
];

export function EditorialTeamMosaic() {
  return (
    <section
      aria-label="Our Team"
      className="relative bg-[#D4E6FA] pt-8 sm:pt-12 pb-20 sm:pb-28 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="reveal text-center max-w-xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-bitter text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#10254D] tracking-tight leading-[1.08]">
            Our Team
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-5 xl:gap-7">
          {TEAM_MEMBERS.map((member, idx) => {
            const delays = ["delay-75", "delay-100", "delay-150", "delay-200", "delay-300"];
            return (
              <div
                key={member.id}
                className={`reveal ${delays[idx] ?? ""} group flex flex-col items-center text-center min-w-0`}
              >
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden shadow-[0_14px_30px_-14px_rgba(16,37,77,0.35)] shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="144px"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-5 font-bitter text-2xl lg:text-[18px] xl:text-[21px] font-bold text-[#10254D] leading-tight tracking-tight lg:whitespace-nowrap">
                  {member.name}
                </h3>

                <p className="mt-1.5 font-raleway text-sm sm:text-[15.5px] font-medium text-[#1E3354]">
                  {member.role}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
