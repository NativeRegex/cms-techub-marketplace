export const BOT_KNOWLEDGE = [
  {
    id: 'services',
    question: 'What services do you offer?',
    keywords: ['service', 'offer', 'do you do', 'help with', 'what do you', 'can you'],
    answer: 'We offer 8 IT services: web development, networking setup, hardware repair, software installation, cybersecurity, database design, IT tutoring, and IT consultancy.',
    link: '/services',
    linkLabel: 'View all services →',
  },
  {
    id: 'pricing',
    question: 'How much does it cost?',
    keywords: ['price', 'cost', 'how much', 'pricing', 'rate', 'fee', 'charge', 'quote'],
    answer: 'Prices start from KES 1,000 for software work, KES 1,500 for hardware repair, KES 8,000 for networking, and KES 15,000 for web development. Final price depends on scope.',
    link: '/services',
    linkLabel: 'See all prices →',
  },
  {
    id: 'book',
    question: 'How do I book a service?',
    keywords: ['book', 'booking', 'schedule', 'appointment', 'reserve', 'request service', 'hire'],
    answer: 'Click "Book Now" in the top navigation, choose the service you need, fill in the form, and we will contact you within 24 hours.',
    link: '/book',
    linkLabel: 'Go to booking form →',
  },
  {
    id: 'location',
    question: 'Where are you located?',
    keywords: ['where', 'location', 'based', 'kakamega', 'kenya', 'address', 'office', 'near me'],
    answer: 'We are based in Kakamega, Kenya, and serve clients across the country remotely. For hardware and networking in Western Kenya, in-person visits are available.',
    link: '/contact',
    linkLabel: 'Contact us →',
  },
  {
    id: 'products',
    question: 'Can I order software licenses?',
    keywords: ['product', 'license', 'licence', 'software', 'windows', 'office', 'antivirus', 'buy'],
    answer: 'Yes — we sell genuine Windows 11 Pro, Windows 10 Pro, Microsoft Office 365, Antivirus licenses, and Linux support packages. All delivered by email within 24 hours of payment.',
    link: '/products',
    linkLabel: 'Browse products →',
  },
  {
    id: 'cybersecurity',
    question: 'Do you offer cybersecurity?',
    keywords: ['cyber', 'security', 'hacking', 'penetration', 'pentest', 'kali', 'audit', 'vulnerability'],
    answer: 'Yes — we do vulnerability assessments, penetration testing, and security audits using Kali Linux tools (nmap, Metasploit, Wireshark, Burp Suite).',
    link: '/services',
    linkLabel: 'See security services →',
  },
  {
    id: 'contact',
    question: 'How do I contact you?',
    keywords: ['contact', 'email', 'phone', 'call', 'reach', 'whatsapp', 'talk'],
    answer: 'Email: masindecalistus411@gmail.com · Phone: 0702 932 974 · Or use the contact form for a formal request.',
    link: '/contact',
    linkLabel: 'Open contact page →',
  },
  {
    id: 'housecall',
    question: 'Do you do house calls?',
    keywords: ['house call', 'housecall', 'home visit', 'onsite', 'come to', 'visit', 'in person'],
    answer: 'For hardware repair and networking in Kakamega, yes — we can visit. For web development, cybersecurity, and tutoring, we work remotely via video calls.',
    link: '/contact',
    linkLabel: 'Book a visit →',
  },
  {
    id: 'tutoring',
    question: 'Do you offer IT tutoring?',
    keywords: ['tutor', 'tutoring', 'teaching', 'learn', 'training', 'lessons', 'course', 'student'],
    answer: 'Yes — one-on-one tutoring for Java, Python, C/C++, Linux basics, web development, and cybersecurity. Beginner to intermediate levels. Starts at KES 2,000/hour.',
    link: '/book',
    linkLabel: 'Book a session →',
  },
  {
    id: 'who',
    question: 'Who runs CMS Techub?',
    keywords: ['who', 'owner', 'founder', 'you', 'about', 'calistus', 'sirucha'],
    answer: 'CMS Techub is founded by Calistus Masinde Sirucha — a third-year IT student at Kaimosi Friends University, full-stack developer, and IT services provider based in Kakamega, Kenya.',
    link: '/about',
    linkLabel: 'Read more about me →',
  },
];

export function findAnswer(query) {
  if (!query || query.trim().length < 2) return null;
  const q = query.toLowerCase().trim();
  let bestMatch = null;
  let bestScore = 0;
  for (const entry of BOT_KNOWLEDGE) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (q.includes(keyword)) score += keyword.length;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }
  return bestMatch;
}

export const GREETING = "Hi! I'm the CMS Techub assistant. How can I help you today?";
export const FALLBACK_ANSWER = "I'm not sure about that. For a quick answer, email masindecalistus411@gmail.com — we respond within 24 hours.";
