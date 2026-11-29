import Link from "next/link";
import { ArrowUpRight, CalendarDays, ClipboardList, Clock3, Users } from "lucide-react";

const config = {
  admin: { title: "Hospital overview", greeting: "A clear view of today’s operations.", metrics: [["Patients", "1,284", "+8.2% this month"], ["Appointments", "48", "12 still to come"], ["Care team", "36", "Across 6 departments"], ["Open requests", "17", "Lab and front desk"]], activity: ["Appointments overview", "Patient records", "Staff and departments"] },
  doctor: { title: "Your day in care", greeting: "A quick look at your schedule and patients.", metrics: [["Today’s visits", "8", "3 completed"], ["Next patient", "10:30 am", "General consultation"], ["Lab requests", "3", "2 ready to review"], ["Follow-ups", "5", "This week"]], activity: ["Review today’s appointments", "Open patient list", "Manage your schedule"] },
  patient: { title: "Your care overview", greeting: "Your next steps, all in one place.", metrics: [["Next appointment", "Jun 18", "10:30 am · Dr. Chen"], ["Prescriptions", "2", "1 refill available"], ["Test results", "1", "Ready to view"], ["Open balance", "$45", "Due this month"]], activity: ["Book a new appointment", "View your care history", "Check prescriptions"] },
  receptionist: { title: "Front desk overview", greeting: "Keep today’s visits moving smoothly.", metrics: [["Today’s visits", "48", "12 checked in"], ["Waiting", "6", "Average wait 14 min"], ["New patients", "9", "Today"], ["Admissions", "3", "Awaiting room assignment"]], activity: ["Open appointment list", "Check in a patient", "Find a patient"] },
  pharmacist: { title: "Pharmacy overview", greeting: "A snapshot of stock and dispensing activity.", metrics: [["Items in stock", "486", "Across 72 medicines"], ["Low stock", "8", "Review reorder list"], ["Expiring soon", "5", "Within 60 days"], ["Dispensed today", "32", "From 21 prescriptions"]], activity: ["Review stock levels", "Browse medicines", "View today’s sales"] },
  laboratory: { title: "Laboratory overview", greeting: "Track tests from collection through verification.", metrics: [["Open requests", "17", "4 high priority"], ["Samples collected", "12", "Today"], ["Results to review", "5", "Awaiting verification"], ["Reports ready", "8", "Awaiting delivery"]], activity: ["Review test requests", "Enter a result", "Manage reports"] },
} as const;

type Role = keyof typeof config;

export function DashboardHome({ role }: { role: Role }) {
  const data = config[role];
  const hrefs = {
    admin: ["/dashboard/admin/appointments", "/dashboard/admin/patients", "/dashboard/admin/staff"],
    doctor: ["/dashboard/doctor/appointments", "/dashboard/doctor/patients", "/dashboard/doctor/schedule"],
    patient: ["/dashboard/patient/appointments", "/dashboard/patient/medical-history", "/dashboard/patient/prescriptions"],
    receptionist: ["/dashboard/receptionist/appointments", "/dashboard/receptionist/check-in", "/dashboard/receptionist/patients"],
    pharmacist: ["/dashboard/pharmacist/stock", "/dashboard/pharmacist/medicines", "/dashboard/pharmacist/sales"],
    laboratory: ["/dashboard/laboratory/requests", "/dashboard/laboratory/results", "/dashboard/laboratory/reports"],
  }[role];
  return <div className="dashboard-home"><div className="dash-title-row"><div><span className="eyebrow"><span className="eyebrow-dot" />{role.toUpperCase()} WORKSPACE</span><h1>{data.title}</h1><p>{data.greeting}</p></div><div className="dash-welcome"><CalendarDays size={15} /> Sample day</div></div><div className="dash-cards">{data.metrics.map(([label, value, note], index) => <article className="dash-card" key={label}><div className="dash-card-head"><span>{label}</span><span className="dash-icon">{index % 2 ? <Clock3 size={16} /> : <Users size={16} />}</span></div><strong>{value}</strong><span className="dash-change"><span>{note}</span></span></article>)}</div><div className="dashboard-overview-grid"><section className="dash-panel"><div className="dash-panel-head"><div><h2>Quick actions</h2><p>Common tasks for your workspace</p></div><ClipboardList size={17} /></div><div className="quick-action-list">{data.activity.map((activity, index) => <Link href={hrefs[index]} key={activity}><span className="quick-action-icon">{index + 1}</span><span>{activity}</span><ArrowUpRight size={16} /></Link>)}</div></section><section className="dash-panel"><div className="dash-panel-head"><div><h2>Today at a glance</h2><p>Example activity summary</p></div><Clock3 size={17} /></div><div className="activity-summary"><div><span className="summary-dot teal" /><span><strong>Morning care</strong><small>Visits and routine requests</small></span><b>9:00 am</b></div><div><span className="summary-dot peach" /><span><strong>Team check-in</strong><small>Coordinate today’s priorities</small></span><b>11:30 am</b></div><div><span className="summary-dot blue" /><span><strong>Afternoon follow-up</strong><small>Review open tasks</small></span><b>2:00 pm</b></div></div></section></div></div>;
}
