export interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdullahi Abdi Mohamed",
  location: "Dagahaley, Dadaab, Garissa County, Kenya",
  goals: [
    "Build resilient full-stack web applications",
    "Strengthen cloud hosting and data security practices",
    "Ship community and operations platforms like TalentLink and MizaniOps",
  ],
  githubUrl: "https://github.com/Dev-binabdallah",
};

export function introduce(person: CohortMember): string {
  const goalSummary = person.goals.join(", ");
  return `Hi, I'm ${person.name} from ${person.location}, and my goals are to ${goalSummary.toLowerCase()}.`;
}

console.log(introduce(member));