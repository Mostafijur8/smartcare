import Link from "next/link";
import { ArrowUpRight, FlaskConical, HeartPulse, Pill, ShieldCheck, Stethoscope, Users } from "lucide-react";

const workspaces = [
  { name: "Administrator", role: "admin", description: "Hospital operations, teams, and reporting.", icon: ShieldCheck },
  { name: "Doctor", role: "doctor", description: "Your visits, patients, and schedule.", icon: Stethoscope },
  { name: "Patient", role: "patient", description: "Appointments and your care information.", icon: HeartPulse },
  { name: "Receptionist", role: "receptionist", description: "Appointments, check-in, and patient support.", icon: Users },
  { name: "Pharmacist", role: "pharmacist", description: "Medicines, dispensing, and stock activity.", icon: Pill },
  { name: "Laboratory", role: "laboratory", description: "Test requests, results, and reports.", icon: FlaskConical },
];

export default function DashboardIndexPage() {
  return <section className="workspace-index"><span className="eyebrow"><span className="eyebrow-dot" />SMARTCARE PREVIEW</span><h1>Choose a workspace</h1><p>Explore the sample dashboard for each hospital role. These demo screens do not enforce real access permissions.</p><div className="workspace-grid">{workspaces.map(({ name, role, description, icon: Icon }) => <Link className="workspace-card" href={`/dashboard/${role}`} key={role}><span className="workspace-icon"><Icon size={21} /></span><span><strong>{name}</strong><small>{description}</small></span><ArrowUpRight size={17} /></Link>)}</div></section>;
}
