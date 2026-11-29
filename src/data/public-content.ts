export const doctors = [
  { id: "amelia-chen", name: "Dr. Amelia Chen", specialty: "Cardiology", department: "Heart & Vascular", experience: "12 years", fee: "$120", image: "photo-1559839734-2b71ea197ec2", bio: "Dr. Chen helps patients understand their heart health with clear guidance, thoughtful follow-up, and a focus on everyday wellbeing." },
  { id: "marcus-williams", name: "Dr. Marcus Williams", specialty: "Family Medicine", department: "Primary Care", experience: "9 years", fee: "$85", image: "photo-1612349317150-e413f6a5b16d", bio: "Dr. Williams cares for people through every stage of life, building long-term relationships around practical, personal care." },
  { id: "sofia-patel", name: "Dr. Sofia Patel", specialty: "Neurology", department: "Neurosciences", experience: "14 years", fee: "$135", image: "photo-1594824476967-48c8b964273f", bio: "Dr. Patel combines specialist neurological care with a calm, collaborative approach to diagnosis and treatment." },
  { id: "james-okafor", name: "Dr. James Okafor", specialty: "Pediatrics", department: "Children’s Health", experience: "11 years", fee: "$95", image: "photo-1622253692010-333f2da6031d", bio: "Dr. Okafor partners with families to support healthy beginnings and confident care for children." },
  { id: "elena-rossi", name: "Dr. Elena Rossi", specialty: "Women’s Health", department: "Women’s Health", experience: "10 years", fee: "$110", image: "photo-1594824476967-48c8b964273f", bio: "Dr. Rossi provides respectful, evidence-informed care through every chapter of women’s health." },
  { id: "david-kim", name: "Dr. David Kim", specialty: "Orthopedics", department: "Bone & Joint", experience: "16 years", fee: "$125", image: "photo-1622902046580-2b47f47f5471", bio: "Dr. Kim helps patients move with more comfort through careful evaluation and personalized treatment plans." },
];

export const departments = [
  { slug: "heart-vascular", name: "Heart & Vascular", icon: "♡", description: "Preventive heart care, diagnostics, and ongoing support for cardiovascular health.", color: "mint", services: ["Cardiology consultation", "Heart health screening", "ECG assessment"] },
  { slug: "primary-care", name: "Primary Care", icon: "✚", description: "A trusted first stop for checkups, everyday concerns, and long-term wellness.", color: "peach", services: ["Annual checkups", "Same-week visits", "Preventive care"] },
  { slug: "womens-health", name: "Women’s Health", icon: "✿", description: "Personal care and guidance through every stage of life.", color: "lavender", services: ["Wellness visits", "Preventive screening", "Care planning"] },
  { slug: "family-medicine", name: "Family Medicine", icon: "⌂", description: "Connected care for children, adults, and the people who care for them.", color: "blue", services: ["Family checkups", "Vaccinations", "Chronic care"] },
  { slug: "neurosciences", name: "Neurosciences", icon: "◎", description: "Specialist evaluation and treatment for conditions affecting the brain and nerves.", color: "mint", services: ["Neurology consultation", "Memory assessment", "Follow-up care"] },
  { slug: "bone-joint", name: "Bone & Joint", icon: "⌁", description: "Care that helps you recover movement and return to what you enjoy.", color: "peach", services: ["Orthopedic consultation", "Joint assessment", "Rehabilitation planning"] },
];

export const faqs = [
  { question: "How do I book an appointment?", answer: "Choose a department and doctor, then use the appointment form to request a visit. Our team will confirm the available time with you." },
  { question: "What should I bring to my first visit?", answer: "Bring a photo ID, your insurance details if applicable, a list of current medicines, and any relevant records you would like your care team to review." },
  { question: "Can I change or cancel an appointment?", answer: "Yes. Contact our front desk as early as possible so we can help update your appointment and offer the time to another patient." },
  { question: "Where can I find my test results?", answer: "Once the patient portal is available, verified results will appear in your account. For now, our care team can help you by phone." },
  { question: "Do you accept walk-in visits?", answer: "Availability can vary by department. Please call before visiting so we can guide you to the best option." },
];

export const services = [
  { title: "Primary care visits", description: "Checkups, everyday health concerns, and a care plan shaped around you.", icon: "01" },
  { title: "Preventive screenings", description: "Recommended screenings and practical steps to help you stay well.", icon: "02" },
  { title: "Diagnostic services", description: "Thoughtful testing and clear next steps from your care team.", icon: "03" },
  { title: "Specialist consultations", description: "Connect with experienced clinicians across our hospital departments.", icon: "04" },
  { title: "Family health", description: "Coordinated care for children, adults, and the whole family.", icon: "05" },
  { title: "Care coordination", description: "Support navigating referrals, follow-ups, and your next visit.", icon: "06" },
];
