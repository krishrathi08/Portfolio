const projects = {
    heading: `Things I've Worked on`,
    list: [
        {
            image: '/assets/projects/ledger_bank.png',
            label: 'Featured Project',
            title: 'Ledger Bank – Digital Transaction Console',
            bgColor: '#C3B1FF',
            accentColor: '#7b60f4',
            imageFit: 'cover',
            imagePosition: 'center',
            description: 'Ledger Bank is a high-polish, full-stack digital banking workspace designed to manage retail accounts, manual transfers, automated payment schedules, and administrative controls. The application combines a premium, glassmorphic cybersecurity-themed dashboard with deep transactional audit trails and advanced verification layers, making everyday financial operations highly secure, visible, and responsive.',
            whatItDoes: 'The mission of Ledger Bank is to secure and simplify digital wealth management by providing users with reliable transaction execution, real-time risk monitoring, and automated recurring payment rails. By leveraging a double-entry ledger database architecture, real-time email verification codes, and robust security middleware, Ledger Bank keeps balances consistent, protects sensitive endpoints, and gives users a polished experience.',
            features: [
                'Double-entry ledger model: every transfer writes matching debit and credit entries.',
                'Glassmorphic dashboard with smooth, animated transitions.',
                '6-Digit Email OTP Verification securing manual transfer operations.',
                'Collapsible Timeline Audit Filters searching history by date and amount ranges.',
                'Dynamic PDF Passbook Generator streaming custom styled bank statements on-the-fly.',
                'Automated Recurring Payments managing scheduled weekly/monthly transaction queues.',
                'Brute-Force Rate Limiting Middleware shielding critical auth and payment endpoints.',
                'Role-Based Onboarding Dashboard separating Customer, Admin, and Operator panels.'
            ],
            techs: [
                'React.js',
                'Node.js',
                'Express.js',
                'MongoDB Atlas',
                'Mongoose',
                'Vanilla CSS',
                'Nodemailer',
                'PDFKit',
                'Google OAuth',
                'Vite',
                'Render',
                'Vercel'
            ],
            link: 'https://github.com/krishrathi08/Bank_Transaction_System',
            whyItMatters: 'Ledger Bank addresses the visibility and trust gaps of standard personal finance platforms. By packing database-enforced double-entry safety, visual history audit filters, and multi-factor transaction authorization into an engaging desktop dashboard, it makes managing personal money movement secure, transparent, and accessible.'
        },
        {
            image: '/assets/projects/loan_app.svg',
            label: 'Featured Project',
            title: 'CreditSea – Loan Application App',
            bgColor: '#99F6E4',
            accentColor: '#0F766E',
            imageFit: 'cover',
            imagePosition: 'center',
            description: 'CreditSea is a Flutter loan-application demo backed by an Express REST API and MongoDB. Users verify a phone number, set up a password, complete a profile, check eligibility, submit an application, follow its status and try a simulated EMI repayment. It is a demo: no real loans or payments are processed.',
            whatItDoes: 'The app walks a user through the full loan journey: phone OTP and password sign-in, profile completion, a loan calculator (₹5,000 to ₹5,00,000 over 3 to 36 months), rule-based eligibility checks, application tracking with status history, and simulated disbursal and repayment.',
            features: [
                'Phone OTP registration plus password sign-in with JWT-authenticated API calls.',
                'Passwords stored as salted scrypt hashes; rate limiting on the API.',
                'Loan calculator with EMI estimate and rule-based eligibility checks.',
                'Application list and detail view with status history.',
                'Simulated disbursal and EMI repayment flow.',
                'Optional MSG91 SMS OTP and Firebase Cloud Messaging integrations.'
            ],
            techs: [
                'Flutter',
                'Dart',
                'GetX',
                'Node.js',
                'Express.js',
                'MongoDB',
                'Mongoose',
                'JWT',
                'MSG91',
                'Render'
            ],
            link: 'https://github.com/krishrathi08/Loan_App_CreditSea',
            whyItMatters: 'CreditSea shows an end-to-end mobile and backend product: authentication, validation rules, a state-driven application workflow and a deployed API, with the demo limits stated openly.'
        },
        {
            image: '/assets/projects/gooddeed.png',
            label: 'Featured Project',
            title: 'GoodDeed – Community Volunteering Platform',
            bgColor: '#FFE566',
            accentColor: '#3b82f6',
            imageFit: 'cover',
            imagePosition: 'center',
            description: 'GoodDeed is a full-stack Android application that bridges the gap between volunteers and organizations by creating a unified platform for social impact initiatives. The application enables organizations to create and manage community events while allowing volunteers to discover opportunities, register for activities, track contributions, and earn recognition through a gamified engagement system.',
            whatItDoes: 'The mission of GoodDeed is to encourage social responsibility by connecting individuals with organizations that are working toward meaningful causes. The platform simplifies volunteer management, event participation, community engagement, and impact tracking through an intuitive mobile experience.',
            features: [
                'Role-Based Authentication (Volunteer & Organization)',
                'Event Creation & Management',
                'Community Feed with CRUD Operations',
                'Real-Time Notifications',
                'Google Maps Integration',
                'Volunteer Participation Tracking',
                'Badge & Achievement System',
                'Image Upload & Management'
            ],
            techs: [
                'Kotlin',
                'Jetpack Compose',
                'Firebase',
                'Cloud Firestore',
                'Firebase Storage',
                'Google Maps API',
                'MVVM'
            ],
            link: 'https://github.com/krishrathi08/GoodDeedApp',
            whyItMatters: 'GoodDeed empowers local communities by turning volunteering into an interactive and rewarding experience. By simplifying the management overhead for organizations, it helps them focus on making a real difference.'
        },
        {
            image: '/assets/projects/vaidya.png',
            label: 'Featured Project',
            title: 'Vaidya – Smart Health Manager',
            bgColor: '#FF8AB0',
            accentColor: '#005014',
            imageFit: 'cover',
            imagePosition: 'center',
            description: 'Vaidya is an AI-powered healthcare management platform designed to help patients, caregivers, and healthcare professionals manage medicines, appointments, and emergency situations through a unified digital experience. The application combines intelligent health assistance, medication tracking, emergency response features, and digital patient records to make healthcare more accessible, organized, and proactive.',
            whatItDoes: 'The mission of Vaidya is to simplify healthcare management by providing users with smart medicine reminders, AI-powered health guidance, emergency assistance, and secure access to patient records. By leveraging modern mobile technologies and artificial intelligence, Vaidya helps users stay consistent with treatments, make informed health decisions, and access critical medical information whenever needed.',
            features: [
                'AI Health Assistant powered by Gemini/OpenAI',
                'Smart Medicine Reminders & Dose Tracking',
                'Refill & Medication Management',
                'Appointment Tracking Dashboard',
                'One-Tap Emergency SOS System',
                'Digital Patient Profile with Secure Patient ID',
                'Role-Based Patient & Doctor Experience',
                'Cloud-Synced Healthcare Records',
                'Voice-Assisted & Elderly-Friendly Interface'
            ],
            techs: [
                'Flutter',
                'Dart',
                'Firebase Auth',
                'Cloud Firestore',
                'GetX',
                'Gemini API',
                'OpenAI API',
                'Local Notifications',
                'SharedPreferences',
                'Lottie'
            ],
            link: 'https://github.com/krishrathi08/Vaidya-App',
            whyItMatters: 'Vaidya addresses the fragmentation of personal healthcare management. By packing critical clinical tracking tools, smart AI guidance, and one-tap emergency services into an elderly-friendly interface, it makes managing personal health accessible to everyone.'
        },
        {
            image: '/assets/projects/meditation_mind.png',
            label: 'Open-Source Fork',
            title: 'Meditation Mind – Fork & Documentation',
            bgColor: '#9FD6C5',
            accentColor: '#004D40',
            imageFit: 'cover',
            imagePosition: 'center',
            description: 'A fork of the open-source Meditation Mind Android app (MIT licence, originally by anand2026), a mindfulness and wellness app with audio streaming, wellness calendars and PIN/biometric protected logs. My contribution is documentation and KDoc comments across the codebase while studying its architecture.',
            whatItDoes: 'The upstream app streams relaxation tracks, tracks meditation streaks on a wellness calendar, schedules reminders and protects personal logs behind PIN or biometric authentication. I forked it to study a modern Compose and Mavericks codebase and to improve its documentation.',
            features: [
                'Audio streaming with Media3 ExoPlayer.',
                'Wellness calendar with streak tracking.',
                'PIN and biometric protection for personal logs.',
                'Scheduled reminders using WorkManager and AlarmManager.',
                'My work: KDoc and README documentation of the existing code.'
            ],
            techs: [
                'Kotlin',
                'Jetpack Compose',
                'Mavericks (MvRx)',
                'Room DB',
                'Media3 ExoPlayer',
                'WorkManager & AlarmManager',
                'Firebase Core & Auth',
                'Retrofit & OkHttp',
                'Coil'
            ],
            link: 'https://github.com/krishrathi08/Meditation-Mind',
            whyItMatters: 'Reading and documenting a production-style Compose codebase is a fast way to learn its architecture. Original authorship belongs to the upstream project.'
        }
    ]
}

export default projects