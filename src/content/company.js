// Zomakarb, from the company prospectus (2026).
export const company = {
  headline: 'Built around your data, your people, your process.',
  statement: 'Zomakarb is an engineering company in New Delhi. We take on a problem, design the solution around the people who will use it, build it, deploy it, and stay on to support it.',
  intro: 'We do not sell an off-the-shelf AI product. From AI development and system architecture to orchestration, hardware and design, we build end to end for government and enterprise.',
  clients: ['Delhi Police', 'Bhashini', 'NCRB', 'My Bharat'],
  honours: [
    { place: 'Felicitated', name: 'and rewarded by the Commissioner of Police, Delhi, for CP Jan Sunwai' },
    { place: 'Runner-Up', name: 'Bhashini LEAP Hackathon 2025, for Soochna Sahayak' },
    { place: 'Third Place', name: 'Smart Delhi Ideathon 2025, for MBCL' },
    { place: 'Top 5', name: 'Bhashini Startup Velocity 2.0, for Speak4CV' },
  ],
  services: [
    ['AI development', 'End-to-end AI engineering, from predictive modelling and computer vision to natural language processing, turning data of any scale into structured information teams can act on.'],
    ['System architecture', 'Scalable, secure foundations built for enterprise and government deployment: complex underneath, simple for the people who use them.'],
    ['Orchestration', 'Data pipelines, third-party APIs, microservices and national portals connected so that a complex backend feels like a single step to the end user.'],
    ['Hardware and IoT', 'Embedded microcontrollers, sensors and radio communication that take software to the edge, for applications that have to work wherever they are needed.'],
    ['Web and app development', 'Fast, accessible interfaces for web and iOS, built with Next.js, React, Node.js and Swift and designed to need no training.'],
  ],
  police: {
    intro: 'Four systems, from the Commissioner’s office and the Economic Offences Wing to a citizen app downloaded 100,000+ times. Built on site, alongside the officers who use them every day. What began for me as an internship here now continues under the company’s own name.',
    systems: [
      { name: 'CP Jan Sunwai', full: 'Commissioner of Police Jan Sunwai', text: 'Citizens speak their grievance in their own language with the officer. The system transcribes it, drafts the 9-field form, maps BNS and IPC sections and routes it, with SMS tracking and a 15-day SLA.', note: 'Felicitated by the Commissioner of Police, Delhi' },
      { name: 'CP Secretariat', full: 'Commissioner of Police Secretariat', text: 'Tracks every reference the Commissioner’s office receives. OCR reads each letter to the CP and drafts its case form. The dashboard shows the department’s workload, and a daily report goes to the Commissioner.', note: 'Every letter read by OCR, ready for the CP' },
      { name: 'Tatpar', full: 'Delhi Police Citizen Services App', text: 'Delhi Police’s flagship app brings police, traffic and emergency services into one place. We built its new version: a decluttered home, quick-access tools, search, and navigation to the nearest police station or traffic pit.', note: '100,000+ downloads' },
    ],
    eow: { name: 'EOW', full: 'Economic Offences Wing Complaint Management System', text: 'The AI reads and scrutinises 300 to 600 page complaints, drafts a 41-field form with a summary, and assesses whether EOW should take the case up. A purpose-built algorithm assigns officers, with overdue surveillance.', note: '41-field form in 6.4 seconds. UAT complete.' },
  },
  bhashini: {
    intro: 'Built on India’s National Language Translation Mission, so that people can use public systems in the language they actually speak.',
    systems: [
      { name: 'Soochna Sahayak', full: 'Under NCRB', text: 'Smart FIR and transcription management for law enforcement. A complainant speaks; the system extracts the details and generates a structured digital FIR, with evidence attached in the same flow. It works offline first, and syncs when back online.', note: 'Runner-Up, Bhashini LEAP Hackathon 2025', to: '/bhashini#soochna-sahayak' },
      { name: 'Speak4CV', full: 'Under My Bharat Portal', text: 'A voice-first résumé builder: speak about your work in your own language and get an ATS-ready CV, with no typing. It has accessibility modes for blind and deaf users, and pre-fills the profile from My Bharat.', note: 'Top 5, Bhashini Startup Velocity 2.0', to: '/bhashini#speak4cv' },
    ],
  },
  ventures: 'Hardware and edge AI of our own, and work for clients.',
  mbcl: { name: 'MBCL', full: 'Mahila Bachao Chashma Lagao', text: 'Smart safety glasses for women. Three hidden cameras record a 270° view; a touch gesture or a custom wake-word starts recording, and footage streams to tamper-proof cloud storage that no one else can erase.', note: 'Phase 3 prototype, functional in testing. Patent under processing.', to: '/mbcl' },
  prahari: {
    name: 'PRAHARI', hindi: 'प्रहरी', full: 'Wake-word detection on a microcontroller, for ISRO at Smart India Hackathon 2026',
    text: 'A battery-powered device listens for the Hindi keyword प्रहरी, then streams the speech that follows over a secure connection for transcription. Detection runs entirely on the chip, in 256 KB of memory.',
    figures: [['64.7 ms', 'Inference per 980 ms window'], ['21.5 KB', 'Model size in flash (int8)'], ['0.9958', 'Accuracy (AUC)'], ['87.7%', 'Keyword detection rate']],
    note: 'Runs on an ESP32-S3. Working end to end, result awaited.',
  },
  tavira: { name: 'Tavira Jewels', full: 'Client work', text: 'A complete e-commerce platform for a fine-jewellery brand, from storefront and checkout to the dashboard the team runs it from, built to stay fast when a new collection drops.', to: '/ventures#tavira' },
  steps: [
    ['Understand', 'Sit with the people who will use it and map the real workflow.'],
    ['Prototype', 'A working demo on your own documents and data.'],
    ['Pilot', 'Run it with one unit; measure the time saved.'],
    ['Deploy', 'Your infrastructure or approved cloud, fully audited.'],
    ['Support', 'Training, iterations and handover documentation.'],
  ],
  team: {
    text: 'Four engineers across software, machine learning and IoT hardware. Every system here was designed and built by the four of us.',
    names: ['Avani Sehgal', 'Agam Dayal', 'Aryaman Sharma', 'Rajani Kant Jha'],
  },
  close: 'Tell us about the process that slows your team down. We’ll come back with a working prototype on your own documents.',
  email: 'zomakarb@gmail.com',
}
