"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Activity, Bell, CalendarDays, ClipboardList, FileText, FlaskConical, HeartPulse, Home, Menu, Pill, Settings, Users, X } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";

const roles = {
  admin: { label: "Administrator", links: [["Overview", "/dashboard/admin", Home], ["Appointments", "/dashboard/admin/appointments", CalendarDays], ["Doctors", "/dashboard/admin/doctors", Users], ["Patients", "/dashboard/admin/patients", HeartPulse], ["Reports", "/dashboard/admin/reports", FileText], ["Settings", "/dashboard/admin/settings", Settings]] },
  doctor: { label: "Doctor", links: [["Overview", "/dashboard/doctor", Home], ["Appointments", "/dashboard/doctor/appointments", CalendarDays], ["Patients", "/dashboard/doctor/patients", Users], ["Schedule", "/dashboard/doctor/schedule", ClipboardList], ["Prescriptions", "/dashboard/doctor/prescriptions", FileText]] },
  patient: { label: "Patient", links: [["Overview", "/dashboard/patient", Home], ["Appointments", "/dashboard/patient/appointments", CalendarDays], ["Medical history", "/dashboard/patient/medical-history", HeartPulse], ["Prescriptions", "/dashboard/patient/prescriptions", FileText], ["Notifications", "/dashboard/patient/notifications", Bell]] },
  receptionist: { label: "Receptionist", links: [["Overview", "/dashboard/receptionist", Home], ["Appointments", "/dashboard/receptionist/appointments", CalendarDays], ["Patients", "/dashboard/receptionist/patients", Users], ["Check-in", "/dashboard/receptionist/check-in", ClipboardList], ["Admissions", "/dashboard/receptionist/admissions", FileText]] },
  pharmacist: { label: "Pharmacist", links: [["Overview", "/dashboard/pharmacist", Home], ["Medicines", "/dashboard/pharmacist/medicines", Pill], ["Stock", "/dashboard/pharmacist/stock", ClipboardList], ["Purchases", "/dashboard/pharmacist/purchases", FileText], ["Sales", "/dashboard/pharmacist/sales", Activity]] },
  laboratory: { label: "Laboratory", links: [["Overview", "/dashboard/laboratory", Home], ["Requests", "/dashboard/laboratory/requests", ClipboardList], ["Tests", "/dashboard/laboratory/tests", FlaskConical], ["Results", "/dashboard/laboratory/results", FileText], ["Reports", "/dashboard/laboratory/reports", FileText]] },
} as const;

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const roleKey = pathname.split("/")[2] as keyof typeof roles;
  const role = roles[roleKey];
  const activeLink = role?.links.find(([, href]) => pathname === href) ?? role?.links.find(([, href]) => href !== `/dashboard/${roleKey}` && pathname.startsWith(`${href}/`));
  const pageTitle = activeLink?.[0] ?? (role ? "Overview" : "Choose a workspace");
  const isActive = (href: string) => pathname === href || (href !== `/dashboard/${roleKey}` && pathname.startsWith(`${href}/`));
  return <div className="dashboard-app"><aside className={`dashboard-sidebar ${menuOpen ? "sidebar-open" : ""}`}><Link className="brand brand-light" href="/"><span className="brand-mark"><HeartPulse size={21} /></span><span>smart<span>care</span><small>HEALTH, WITH HEART</small></span></Link>
    <div className="sidebar-label">{role?.label.toUpperCase() ?? "DEMO WORKSPACES"}</div>
    {role ? <nav className="dashboard-nav" aria-label={`${role.label} navigation`}>{role.links.map(([label, href, Icon]) => <Link className={isActive(href) ? "active" : ""} href={href} key={href} onClick={() => setMenuOpen(false)}><Icon size={17} /><span>{label}</span></Link>)}</nav> : <nav className="dashboard-nav" aria-label="Demo workspaces">{Object.entries(roles).map(([key, item]) => <Link href={`/dashboard/${key}`} key={key}><Users size={17} /><span>{item.label}</span></Link>)}</nav>}
    <div className="sidebar-bottom"><div className="sidebar-help"><strong>Need a hand?</strong><p>This is a sample dashboard with demo data.</p><Link href="/contact">Contact the team ↗</Link></div><div className="sidebar-profile"><span className="profile-avatar">SC</span><div><strong>Demo account</strong><small>{role?.label ?? "SmartCare preview"}</small></div></div></div>
  </aside><div className="dashboard-main"><header className="dashboard-topbar"><div className="topbar-start"><button className="dashboard-menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button><span className="breadcrumb">SmartCare <span>/</span> <strong>{pageTitle}</strong></span></div><div className="dashboard-tools"><Badge className="demo-badge"><span /> Demo data</Badge><span className="dashboard-notification" aria-label="Notifications preview"><Bell size={18} /></span><span className="topbar-avatar">SC</span></div></header><main className="dashboard-content">{children}<p className="dashboard-demo-note">Sample interface · Data shown here is for demonstration only.</p></main></div></div>;
}
