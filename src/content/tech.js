// The Tech Brief. Every line here restates something in the project write-ups,
// the repositories' own descriptions on the old site, or the résumé.
import { delhiPolice, zomakarb, alcontcitic } from './experience'

export const AREAS = ['AI and ML', 'Web and cloud', 'Mobile', 'IoT and hardware', 'Data', 'Design']

const area = {
  'AI and ML': ['Bhashini', 'ASR', 'NER', 'RAG', 'Ollama', 'Qwen2.5', 'LLaVA', 'mxbai-embed', 'OCR', 'OpenCV', 'YOLO', 'scikit-learn', 'Hugging Face', 'Multi-modal AI', 'TFLite Micro'],
  'Web and cloud': ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'React', 'Vite', 'Node.js', 'Express.js', 'Java Spring Boot', 'Flask', 'FastAPI', 'JWT', 'AES-256', 'AWS', 'Azure', 'Google Cloud', 'Vercel', 'Ngrok', 'Git', 'REST APIs', 'API security', 'Kafka', 'Razorpay', 'Cashfree'],
  Mobile: ['Swift', 'SwiftUI', 'Xcode', 'Mobile apps'],
  'IoT and hardware': ['ESP32', 'Arduino', 'Raspberry Pi 5', 'C++', '433MHz RF', 'GP-02 GPS', 'DFPlayer Mini', 'LittleFS', 'MQ-3 sensor', 'Ultrasonic, radar and mmWave'],
  Data: ['Python', 'Supabase', 'MongoDB', 'PostgreSQL', 'pandas', 'NumPy', 'netCDF4', 'SpacePy', 'Web scraping', 'Data cleaning'],
  Design: ['Fusion CAD'],
}
export const areaOf = Object.fromEntries(Object.entries(area).flatMap(([a, list]) => list.map((t) => [t, a])))

export const briefs = [
  {
    id: 'delhi-police', name: 'Delhi Police', path: '/delhi-police', tech: delhiPolice.tech,
    problem: 'Internal workflows and codal formalities handled by hand, and public-facing apps and APIs that needed hardening.',
    parts: [
      ['AI systems', 'End-to-end multi-modal AI systems running on AWS.'],
      ['Software', 'CP Jan Sunwai, CP Secretariat, EOW and the Tatpar overhaul.'],
      ['Security', 'A fortified API architecture, secured against vulnerabilities.'],
    ],
  },
  {
    id: 'mbcl', name: 'MBCL smart glasses', path: '/mbcl',
    tech: ['Arduino', 'ESP32', 'Fusion CAD', 'Python', 'Azure', 'Swift', 'Xcode', 'Supabase'],
    problem: 'Evidence of an attack is hard to gather in the moment, and harder to keep safe afterwards.',
    parts: [
      ['Glasses', 'ESP32 and Arduino hardware with camera, audio and an SOS button, in a frame modelled in Fusion CAD.'],
      ['Cloud', 'A tamper-proof pipeline into a database whose contents cannot be deleted.'],
      ['App', 'The MBCL mobile app in Swift hosts the safety features and is the front end of the glasses.'],
    ],
    flow: ['Button press', 'Video, audio and GPS recorded', 'Real-time upload', 'Police and emergency contacts alerted'],
  },
  {
    id: 'soochna-sahayak', name: 'Soochna Sahayak', path: '/bhashini',
    tech: ['Swift', 'SwiftUI', 'Xcode', 'JavaScript', 'CSS', 'Node.js', 'Express.js', 'Java Spring Boot', 'JWT', 'AES-256', 'Bhashini', 'ASR', 'NER', 'RAG', 'Ollama', 'Qwen2.5', 'mxbai-embed', 'Supabase', 'Vercel', 'Git'],
    problem: 'Officers document cases by hand, in many languages, away from the station.',
    parts: [
      ['Field app', 'Swift 6 and SwiftUI on iOS. Officers record and transcribe FIRs using Bhashini AI.'],
      ['Station hub', 'A Vanilla JS dashboard on Node.js and Express.js, deployed on Vercel, for managing the evidence vault.'],
      ['Backend', 'Java Spring Boot with stateless JWT authentication. Evidence is AES-256 encrypted at rest.'],
      ['Language', 'A local Qwen model through Ollama with mxbai embeddings, forming a RAG pipeline for entity extraction.'],
    ],
    flow: ['Officer speaks', 'Bhashini transcribes', 'Entities extracted', 'FIR generated', 'Stored in the vault'],
  },
  {
    id: 'speak4cv', name: 'Speak4CV', path: '/bhashini',
    tech: ['Swift', 'Xcode', 'React', 'JavaScript', 'Node.js', 'Bhashini', 'ASR', 'NER', 'Ollama', 'Qwen2.5', 'mxbai-embed', 'Ngrok', 'Google Cloud'],
    problem: 'Writing a résumé assumes literacy, English and a keyboard.',
    parts: [
      ['Modes', 'A guided AI interview with full audio feedback, or a free narrative told in one go.'],
      ['Speech', 'Bhashini speech recognition across over 11 Indian languages, with a code-mixed parser for Hinglish.'],
      ['Language', 'Qwen2.5 through Ollama on a dedicated Mac server, for privacy.'],
    ],
    flow: ['Person speaks', 'Speech recognised', 'CV entities extracted', 'ATS-optimised résumé'],
  },
  {
    id: 'odr', name: 'Online Dispute Resolution', path: '/ventures',
    tech: ['Python', 'Flask', 'JavaScript', 'HTML', 'CSS', 'RAG', 'NER', 'OCR', 'Bhashini', 'ASR', 'Ollama', 'Qwen2.5', 'LLaVA', 'Ngrok'],
    problem: 'Small businesses struggle to file a legal Statement of Claim.',
    parts: [
      ['Services', 'A distributed micro-architecture: a Python Flask main server, a Bhashini proxy for ASR, and Ollama for inference.'],
      ['Extraction', 'Udyam numbers, PAN, GST and amounts pulled from natural speech in 10+ Indian languages. LLaVA handles OCR.'],
      ['Prediction', 'A probability engine gives win/loss odds and a fair settlement range based on the MSMED Act.'],
      ['Assistant', 'Nyaya, an AI virtual lawyer, automates evidence extraction and calculates statutory interest.'],
    ],
    flow: ['Claim spoken', 'Entities extracted', 'Form filled', 'Claim strength analysed', 'Settlement range'],
  },
  {
    id: 'ondc', name: 'ONDC onboarding agent', path: '/ventures',
    tech: ['React', 'Vite', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'RAG', 'NER', 'Ollama', 'Qwen2.5', 'LLaVA', 'mxbai-embed', 'Ngrok'],
    problem: 'Merchants face too much technical friction to join the Open Network for Digital Commerce.',
    parts: [
      ['Frontend', 'React 18, voice first.'],
      ['Backend', 'FastAPI, with PostgreSQL for structured data and MongoDB for catalogs.'],
      ['Cataloging', 'LLaVA analyses product images to generate ONDC-compliant catalog schemas.'],
      ['Matching', 'Vector embeddings match merchants with the right Seller Network Participants.'],
    ],
    flow: ['Merchant speaks', 'Business data extracted', 'Catalog generated', 'Partner matched'],
  },
  {
    id: 'astra', name: 'ASTra', path: '/ventures',
    tech: ['ESP32', 'Arduino', 'C++', '433MHz RF', 'GP-02 GPS', 'DFPlayer Mini', 'LittleFS', 'Python', 'JavaScript', 'Swift', 'Ngrok'],
    problem: 'People get separated in huge crowds, where cellular networks become unreliable.',
    parts: [
      ['Wearable', 'ESP32 with GP-02 GPS, RF transceiver and DFPlayer Mini for spoken directions. Offline maps on LittleFS.'],
      ['Network', 'An independent 433MHz mesh. Pole devices relay distress messages.'],
      ['Oversight', 'Guardian apps in Swift and a central command dashboard.'],
    ],
    flow: ['Person is lost', 'Distress sent over 433MHz', 'Poles relay it', 'Voice guides them to safety', 'Guardians notified'],
  },
  {
    id: 'dramas', name: 'DRAMAS', path: '/ventures',
    tech: ['Raspberry Pi 5', 'Python', 'OpenCV', 'YOLO', 'MQ-3 sensor', 'Ultrasonic, radar and mmWave', 'Supabase', 'MongoDB', 'Vercel', 'JavaScript'],
    problem: 'Vehicles warn drivers about violations. They do not prevent them.',
    parts: [
      ['In the car', 'Raspberry Pi 5 with an OpenCV vision pipeline and YOLO for traffic offences.'],
      ['Sensors', 'MQ-3 for alcohol, vibration for crashes, and ultrasonic, radar and mmWave fused to reduce inaccuracy.'],
      ['Identity', 'Face-matching stops unlicensed driving, with continuous re-authentication.'],
      ['Backend', 'Supabase, feeding a national driver rating system.'],
    ],
    flow: ['Driver verified', 'Sobriety checked', 'Driving monitored', 'Violation prevented or recorded'],
  },
  {
    id: 'formula-solar', name: 'Formula Solar', path: '/ventures',
    tech: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'Hugging Face', 'netCDF4', 'SpacePy', 'React', 'MongoDB'],
    problem: 'Solar storms threaten infrastructure, and existing detection relies on delayed or remote data.',
    parts: [
      ['Data', 'SWIS plasma and MAG files from Aditya-L1, with invalid readings masked.'],
      ['Detection', 'Quiet solar wind sets dynamic percentile thresholds. Readings that break them are flagged.'],
      ['Validation', 'Intensity from Bz orientation, cross-checked against CACTUS.'],
      ['Dashboard', 'React with MongoDB.'],
    ],
    flow: ['Ingest', 'Mask', 'Set thresholds', 'Flag', 'Assess', 'Cross-validate'],
  },
  {
    id: 'prahari', name: 'PRAHARI', path: '/zomakarb', tech: ['ESP32', 'TFLite Micro'],
    problem: 'Listening for one Hindi word all day, on a battery, without sending everything to the cloud.',
    parts: [
      ['Detection', 'Runs entirely on an ESP32-S3 in 256 KB of memory: 64.7 ms per 980 ms window, with a 21.5 KB int8 model.'],
      ['Accuracy', '0.9958 AUC, with an 87.7% keyword detection rate.'],
      ['After the word', 'The speech that follows is streamed over a secure connection for transcription.'],
    ],
    flow: ['Microphone', 'Log-mel', 'int8', 'TFLite Micro', 'Trigger'],
  },
  {
    id: 'tavira', name: 'Tavira Jewels', path: '/ventures', tech: ['Kafka', 'Razorpay', 'Cashfree'],
    problem: 'A jewellery brand that needed to sell online and run the shop itself, without a developer for every change.',
    parts: [
      ['Storefront', 'A 152-piece catalogue across eight categories, on server-rendered, SEO-optimised pages.'],
      ['Dashboard', 'Products, inventory, orders and collections managed from one place.'],
      ['Payments', 'Razorpay and Cashfree, with webhook-verified order confirmation.'],
      ['Orders', 'Event-driven order and inventory handling with Kafka, for high concurrency.'],
    ],
  },
  {
    id: 'zomakarb', name: 'Zomakarb platform', path: '/zomakarb', tech: zomakarb.tech,
    problem: 'Speech processing that works across many languages, at scale.',
    parts: [
      ['Speech', 'Real-time ASR and NER transcription systems using Bhashini APIs.'],
      ['Infrastructure', 'Secure backends for web and mobile, with Azure tunneling.'],
    ],
  },
  {
    id: 'alcontcitic', name: 'Alcontcitic', path: '/ventures', tech: alcontcitic.tech,
    problem: 'A company without a reliable online presence, and financial data that had to be gathered.',
    parts: [
      ['Web', 'Two company websites, with hosting and maintenance by Retrovolition.'],
      ['Data', 'Cleaning, manipulation and web scraping to extract financial data.'],
    ],
  },
]

export const alsoWorkWith = {
  Languages: ['C', 'Kotlin', 'Bash', 'LaTeX'],
  'AI and ML': ['TensorFlow', 'Keras', 'Matplotlib', 'SciPy', 'NLP', 'TTS', 'Predictive modeling', 'Multi-agent architectures'],
  'Web and cloud': ['React Native', 'Tailwind CSS', 'Neon', 'Firebase', 'Docker', 'Postman', 'Netlify', 'n8n', 'MySQL', 'Microsoft SQL Server', 'FFmpeg'],
  'Mobile and hardware': ['Android', 'JVM Design', 'Embedded systems'],
  Design: ['Figma', 'Framer', 'Canva', '3D modelling', 'DaVinci Resolve'],
}

const usage = {}
for (const b of briefs) for (const t of b.tech) (usage[t] ??= []).push({ id: b.id, name: b.name })
export const techIndex = Object.entries(usage)
  .map(([name, used]) => ({ name, area: areaOf[name], used }))
  .sort((a, b) => b.used.length - a.used.length || a.name.localeCompare(b.name))
export const techFor = (id) => briefs.find((b) => b.id === id)?.tech ?? []
