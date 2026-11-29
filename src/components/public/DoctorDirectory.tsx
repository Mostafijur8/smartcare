"use client";

import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { doctors } from "@/data/public-content";

export function DoctorDirectory({ initialDepartment }: { initialDepartment?: string }) {
  const [query, setQuery] = useState("");
  const departments = ["All departments", ...new Set(doctors.map((doctor) => doctor.department))];
  const [department, setDepartment] = useState(departments.includes(initialDepartment ?? "") ? initialDepartment! : "All departments");
  const results = useMemo(() => doctors.filter((doctor) => {
    const matchesDepartment = department === "All departments" || doctor.department === department;
    const searchable = `${doctor.name} ${doctor.specialty} ${doctor.department}`.toLowerCase();
    return matchesDepartment && searchable.includes(query.trim().toLowerCase());
  }), [department, query]);
  return <>
    <div className="directory-controls"><label className="search-control"><Search size={18} /><span className="sr-only">Search doctors</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or specialty" /></label><label className="select-control"><span className="sr-only">Filter by department</span><select value={department} onChange={(event) => setDepartment(event.target.value)}>{departments.map((item) => <option key={item}>{item}</option>)}</select></label></div>
    <p className="results-count" aria-live="polite">{results.length} care team {results.length === 1 ? "member" : "members"}</p>
    {results.length ? <div className="directory-grid">{results.map((doctor) => <Link className="directory-doctor" href={`/doctors/${doctor.id}`} key={doctor.id}>
      <div className="directory-photo" style={{ backgroundImage: `url(https://images.unsplash.com/${doctor.image}?auto=format&fit=crop&w=700&q=85)` }}><span className="doctor-tag">{doctor.department}</span><span className="doctor-rating">Sample profile</span></div>
      <div className="directory-doctor-info"><div><h2>{doctor.name}</h2><p>{doctor.specialty} · {doctor.experience}</p><small>Consultation {doctor.fee}</small></div><span className="round-arrow"><ArrowUpRight size={17} /></span></div>
    </Link>)}</div> : <div className="empty-state"><span>⌕</span><h2>No doctors found</h2><p>Try another name, specialty, or department.</p><button type="button" className="text-button" onClick={() => { setQuery(""); setDepartment("All departments"); }}>Clear filters</button></div>}
  </>;
}
