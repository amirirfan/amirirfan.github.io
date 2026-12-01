export const profile = {
  name: "Amir Irfan bin Azri",
  role: "Information Security Practitioner",
  location: "Petaling Jaya, Selangor, Malaysia",
  email: "amirirfan0912@gmail.com",
  linkedin: "https://linkedin.com/in/amir-irfan-azri",
  github: "https://github.com/amirirfan",
  about:
    "I work in enterprise IT support and security administration at Uzma Berhad. I resolve L1/L2 issues daily and lead security work: moving endpoints from Bitdefender to Microsoft Intune, deploying Entra Hybrid Join, handling ransomware response, and supporting ISO 27001:2022 governance. I'm moving toward a dedicated cybersecurity role.",
};

export const board = [
  { label: "Bitdefender to Intune migration", state: "Delivered" },
  { label: "Entra Hybrid Join rollout", state: "Delivered" },
  { label: "Ransomware containment and recovery", state: "Handled" },
  { label: "ISO 27001:2022 governance", state: "Ongoing" },
];

export const experience = [
  {
    title: "IT Executive", org: "Uzma Berhad", period: "Sept 2025 – Present",
    points: [
      "Led the enterprise migration from Bitdefender EDR to Microsoft Intune for centralised endpoint management and compliance.",
      "Implemented Microsoft Entra Hybrid Join across domain-joined Windows devices, syncing on-premises AD with Entra ID.",
      "Built and ran containment, network isolation and data recovery workflows during ransomware mitigation.",
      "Configured Bitdefender GravityZone EDR policies, exclusions and agent deployments on endpoints and Domain Controllers.",
      "Administered Active Directory, cloud account sync and Microsoft 365 outbound email security.",
      "Wrote internal alerts on MFA phishing, credential protection and emergency procedures.",
      "Ran patch deployments, health checks and IT inventory tracking; gave daily L1/L2 support.",
    ],
  },
  {
    title: "IT Support Intern", org: "Uzma Berhad", period: "2025",
    points: [
      "Diagnosed and resolved hardware, software and network incidents across departments.",
      "Documented all IT equipment in a centralised inventory list.",
    ],
  },
];

export const projects = [
  { name: "Firewall and Switch Configuration", year: "2025", tags: ["FortiGate", "VLAN", "Link aggregation"],
    text: "Integrated a FortiGate firewall with a USW Enterprise 48 PoE switch using VLAN segmentation and link aggregation, then tested firewall policies for secure, highly available traffic." },
  { name: "Disaster Recovery: Server Replication", year: "2025", tags: ["Backup", "Failover", "Continuity"],
    text: "Replicated server infrastructure from Uzma Tower to Uzma Lab by coordinating backups, checking data integrity and setting up failover protocols." },
  { name: "Voice Cancellation Device (FYP)", year: "2024", tags: ["IoT", "Privacy", "Mobile app"],
    text: "An IoT device that emits counter-sound to disrupt audio eavesdropping, with a mobile app for monitoring, control and alerts." },
  { name: "Event Tracker Calendar", year: "2023", tags: ["System design"],
    text: "Designed an event-tracking system with reminders, notifications, recurring events and collaboration for students, staff and organisations." },
];

export const skills = [
  { group: "Security and incident response", items: ["ISO 27001:2022", "Ransomware containment", "Bitdefender GravityZone", "Phishing mitigation", "Microsoft Intune", "Microsoft Defender", "Wireshark", "Kali Linux"] },
  { group: "Systems and network", items: ["Active Directory", "Microsoft 365 Admin", "Entra Admin", "Exchange Admin", "Azure Admin", "Windows Server", "Event Viewer analysis", "FortiGate", "Ubiquiti", "FortiClient VPN"] },
  { group: "Command line", items: ["PowerShell", "Bash", "CMD", "Cisco CLI", "PuTTY"] },
];

export const certs: { name: string; date: string; file?: string }[] = [
  { name: "ISACA CISM Training (Completed)", date: "Oct 2025", file: "/certs/Trainocate-Certificate-UTC-11_4_2025 6_47_53 AM.pdf" },
  { name: "ISC² Certified in Cybersecurity (CC)", date: "Mar 2026", file: "certs/Certied in Cybersecurity.pdf" },
  { name: "CompTIA Security+", date: "Aug 2025", file: "certs/CompTIA Security+ ce certificate.pdf" },
  { name: "Cybersecurity Awareness Learner, CertiProf", date: "Apr 2025" },
  { name: "Social Engineering & Phishing Workshop, 0Day Academy", date: "Apr 2025" },
  { name: "Career in Cybersecurity, CCoE Malaysia", date: "Mar 2025" },
  { name: "Microsoft AI for All", date: "Feb 2025" },
  { name: "Operating Systems Basics, Cisco", date: "Oct 2024" },
];

export const education = [
  { name: "Universiti Sains Islam Malaysia (USIM)", detail: "BSc (Hons.) Computer Science, Information Security and Assurance. CGPA: 3.43", period: "2021 – 2025" },
  { name: "Universiti Sains Islam Malaysia (USIM)", detail: "Foundation in Science and Technology. CGPA: 3.26", period: "2020 – 2021" },
  { name: "Sekolah Izzuddin Shah, Ipoh, Perak.", detail: "Sijil Pelajaran Malaysia (SPM). 6A 3B 2C", period: "2019" },
  { name: "Malaysian University English Test (MUET)", detail: "BAND: 4", period: "2021"}
];

export const activities = [
  { name: "Pie & AI: Kuala Lumpur #1 x GDG Meetup #10", year: "2025", text: "Joined discussions on applying AI and machine learning in tech." },
  { name: "Sharing MyDigital ID: Secure Futures", year: "2024", text: "Analysed the role of digital identity in cybersecurity and entrepreneurship opportunities in the digital economy." },
  { name: "Information Security and Assurance Seminar, Protocol Unit", year: "2024", text: "Coordinated with the team to meet protocol requirements." },
  { name: "ATURKREATIF Workshop 23", year: "2023", text: "Took part in Capture The Flag (CTF) and hackathon challenges as a team." },
];
