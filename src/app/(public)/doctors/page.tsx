import type { Metadata } from "next";
import { PageIntro } from "@/components/public/PageIntro";
import { DoctorDirectory } from "@/components/public/DoctorDirectory";

export const metadata: Metadata = { title: "Our doctors", description: "Find a SmartCare doctor by name, specialty, or department." };

export default async function DoctorsPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const rawDepartment = (await searchParams).department;
  const department = Array.isArray(rawDepartment) ? rawDepartment[0] : rawDepartment;
  return <main><PageIntro eyebrow="GOOD PEOPLE. GREAT DOCTORS." title="Meet your care" accent="team." description="Find a clinician who listens, explains, and helps you feel at home in your care." /><section className="content-section directory-section [max-width:1196px] [margin:auto] [padding:76px_0] [padding-top:84px] [padding-bottom:84px] max-[1200px]:[margin-left:30px] max-[1200px]:[margin-right:30px] max-[760px]:[margin-left:20px] max-[760px]:[margin-right:20px] max-[760px]:[padding:53px_0] max-[760px]:[padding-top:60px] max-[760px]:[padding-bottom:60px] [padding-top:55px]"><DoctorDirectory initialDepartment={department} /></section></main>;
}
