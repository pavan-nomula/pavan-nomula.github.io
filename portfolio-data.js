/* ==========================================================================
   PORTFOLIO DATA CONFIGURATION
   Basic profile, projects, skills, and experience populated from Pavan's resume.
   Edit this file anytime to update or add more details.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    monogram: "NP",
    name: "Nomula Pavan",
    fullName: "Nomula Pavan Durga Sai Charan",
    title: "Engineering <span>intelligent EV</span> &amp; embedded systems.",
    subtitle:
      "Electrical & Electronics Engineering undergraduate (2024–2028) focused on Power Electronics, Electrical Machines, Renewable Energy systems, MATLAB/Simulink modeling, and Industrial IoT — backed by a published Indian Patent.",
    availability: "EEE Undergrad (2024–2028) • Open to Internships & Projects",
    location: "Ganapavaram, Andhra Pradesh",
    role: "EEE • EV, Machines, Renewables & IoT",
    portraitImage: "pictures/pavan_latest_photho (2).png",
    portraitAlt: "Nomula Pavan Durga Sai Charan portrait",
    visualCaption: "Nomula Pavan • EEE '28",
    email: "nomulapavandurgasaicharan@gmail.com",
    whatsappNumber: "918179684997",
    web3formsKey: "df47de4e-7dfb-4ad1-8cf9-061efcaa8f81",
    year: "2026",
    heroStats: [
      { value: "1", label: "Published Indian Patent" },
      { value: "7.81", label: "B.Tech CGPA (Current)" }
    ]
  },

  stackStrip: [
    "Power Electronics",
    "Electrical Machines",
    "Renewable Energy Systems",
    "MATLAB R2026a",
    "Simulink",
    "Simscape Electrical",
    "EV Powertrain & BMS",
    "Raspberry Pi 4",
    "ESP32 & STM32",
    "Arduino",
    "ANSYS & CATIA V5",
    "Python & C",
    "IoT Web Telemetry",
    "Agentic AI Workflows"
  ],

  about: {
    lead: "Nomula Pavan Durga Sai Charan — driven by Power Electronics, Electrical Machines & MATLAB simulation for EV, Renewable Energy, and IoT systems.",
    body: "Pursuing B.Tech in EEE at Vishnu Institute of Technology (2024–2028), with core interests spanning Power Electronics converters, Electrical Machines, EV powertrains, and Renewable Energy systems modeled in MATLAB/Simulink. In the era of Agentic AI, I integrate agentic workflows with MATLAB and Python to improve simulation speed and prototyping efficiency without compromising core engineering rigor. Backed by a published Indian Patent (App. No. 202641119994), I am currently working on H-BAJA 2027 alongside 11+ technical challenges.",
    skills: [
      {
        group: "Core EEE, EV & Energy",
        items: [
          "Power Electronics",
          "Electrical Machines",
          "Power Systems",
          "EV Powertrain & BMS",
          "Renewable Energy Systems",
          "Control Systems"
        ]
      },
      {
        group: "Embedded IoT & Tools",
        items: [
          "MATLAB (R2026a)",
          "Simulink",
          "Simscape Electrical",
          "Raspberry Pi 4",
          "ESP32 / STM32",
          "Arduino",
          "ANSYS & CATIA V5",
          "Python & C",
          "IoT Web Dashboards & Telemetry",
          "Agentic AI Workflows"
        ]
      }
    ],
    metrics: [
      { value: 1, suffix: "", label: "Published Indian Patent" },
      { value: 2, suffix: "", label: "EV Domain Internships" },
      { value: 3, suffix: "+", label: "Top Podium Finishes" },
      { value: 11, suffix: "+", label: "Technical Challenges" }
    ]
  },

  projects: [
    {
      id: "transformerless-ev-charger",
      title: "Transformerless EV Charger Simulation",
      category: "EV & Simulation",
      year: "2026",
      image: "pictures/projects/Transformerless_EV_Charger_Circuit_Clean.png",
      gallery: [
        {
          label: "Circuit Model",
          src: "pictures/projects/Transformerless_EV_Charger_Circuit_Clean.png"
        },
        {
          label: "0.2s Waveforms",
          src: "pictures/projects/EV_Charger_Simulation_Waveforms.png"
        }
      ],
      summary:
        "Modular MATLAB/Simulink & Simscape Electrical baseline model of a single-phase transformerless EV charger (230 V RMS, 50 Hz AC → diode bridge → fixed-duty boost → DC link → CC buck) with automated waveform analysis identifying PFC, startup, and control limitations.",
      metrics: [
        { value: "396.10 V", label: "DC Link Mean (4.81 Vpp)" },
        { value: "3.09 A", label: "Avg Battery Current (4.82 A peak)" },
        { value: "0.745", label: "Input PF (82.78% THD)" },
        { value: "204.78 A", label: "Boost Startup Peak" }
      ],
      highlights: [
        "Automated MATLAB script logs grid V/I, input power, DC-link bus, inductor currents, and CC controller signals to compute PF, THD, ripple, and estimated efficiency.",
        "Waveform evaluation: sinusoidal grid voltage vs. pulsed input current yields 0.745 PF and 82.78% THD, proving closed-loop PFC control is required.",
        "Transient & control insights: 204.78 A boost-inductor startup surge flags inrush engineering needs, while buck current shows 4.82 A peak overshoot above 3.09 A mean."
      ],
      scope:
        "Simulation-only baseline using a fixed-OCV 240 V battery surrogate (SOC & CC-to-CV transition not modeled). Common-mode leakage current, closed-loop PFC, and totem-pole topology remain future work; efficiency is a simulation estimate, not a hardware measurement.",
      tags: ["MATLAB R2026a", "Simulink", "Simscape Electrical", "Power Electronics"],
      accent: "emerald",
      liveUrl: "#contact",
      repoUrl: "#contact"
    },
    {
      id: "hybrid-7level-chb-inverter",
      title: "Hybrid 7-Level CHB Multilevel Inverter",
      category: "Renewables & Power",
      year: "2026",
      image: "pictures/projects/MLI_MATLAB_CIRCUIT.jpg",
      gallery: [
        {
          label: "3-Cell CHB Circuit",
          src: "pictures/projects/MLI_MATLAB_CIRCUIT.jpg"
        },
        {
          label: "7-Level Waveform",
          src: "pictures/projects/MLI_MATLAB_GRAPH_clean.jpg"
        }
      ],
      summary:
        "Single-phase, 3-cell Cascaded H-Bridge (CHB) 7-level inverter modeled in MATLAB R2026a & Simscape Electrical with separate 24 V DC links (Solar PV, Wind & Battery cells) and PD-PWM switching — planned for ESP32 IoT energy-priority & net-metering automation.",
      metrics: [
        { value: "7 Levels", label: "±71.6 V Stepped AC" },
        { value: "3 × 24 V", label: "Isolated CHB DC Links" },
        { value: "PD-PWM", label: "10 Ω Load Response" },
        { value: "Simscape", label: "MATLAB R2026a Model" }
      ],
      highlights: [
        "Native Simscape Topology: Simulated a single-phase 3-cell Cascaded H-Bridge inverter using native Simscape Electrical blocks, with each H-bridge cell powered by a dedicated 24 V DC link.",
        "PD-PWM 7-Level Output: Under Phase-Disposition PWM switching across a 10 Ω load, the inverter generated clean stepped levels at approximately −71.6 V, −47.7 V, −23.9 V, 0 V, +23.9 V, +47.7 V, and +71.6 V.",
        "Planned IoT Automation Goal: Designed toward integrating Solar PV, Wind Turbine, and Battery Bank via an ESP32 web dashboard for source priority switching, battery coordination, net metering, and wind surplus dump-load braking."
      ],
      scopeLabel: "CURRENT SCOPE & ROADMAP",
      scope:
        "Current simulation baseline represents Solar, Wind, and Battery stages using fixed 24 V DC link sources (full dynamic renewable & battery models not yet integrated). ESP32 IoT web automation, priority switching, net metering, and wind dump-load braking are planned for upcoming phases.",
      tags: ["MATLAB R2026a", "Simscape Electrical", "7-Level CHB", "PD-PWM", "Renewable Energy", "ESP32 (Planned)"],
      accent: "emerald",
      liveUrl: "#contact",
      repoUrl: "#contact"
    },
    {
      id: "smart-attendance-power",
      title: "Track Smart — Smart Attendance System",
      category: "Embedded IoT",
      year: "2026",
      summary:
        "Multi-layer secure smart attendance system (Track Smart) on Raspberry Pi 4 integrating MFRC522 RFID authentication, 15-second PIR motion verification, OpenCV face recognition, and a React/Node/MongoDB dashboard.",
      metrics: [
        { value: "3 Layers", label: "RFID • PIR • Face ID" },
        { value: "15 sec", label: "PIR Entry Window" },
        { value: "MERN", label: "React • Node • MongoDB" },
        { value: "Patent", label: "App. No. 202641119994" }
      ],
      highlights: [
        "RFID & Entry/Exit Flow: Identifies students via unique MFRC522 RFID cards during entry and Arduino Uno exit tracking.",
        "15s PIR Motion + OpenCV Face Recognition: Validates physical classroom movement within a 15-second window and verifies identity via Pi Camera + OpenCV to block proxy attendance.",
        "Automated Management & Dashboard: Logs verified attendance and failed attempts into MongoDB through a React.js, Node.js, and Express.js web console."
      ],
      scopeLabel: "OBJECTIVE & STATUS",
      scope:
        "Objective: Scalable, intelligent attendance management minimizing manual intervention and improving authentication reliability. Status: Working Prototype / Development & Validation (Published Indian Patent • Innovit 2026 Semi-Finalist).",
      tags: ["Raspberry Pi 4", "OpenCV", "MFRC522 RFID", "PIR Sensor", "React & Node.js", "MongoDB"],
      image: "pictures/projects/smart_attendance.jpeg",
      accent: "sage",
      liveUrl: "#contact",
      repoUrl: "#contact"
    },
    {
      id: "iot-water-motor-control",
      title: "Wireless IoT Water & Self-Powered Automation",
      category: "Embedded IoT",
      year: "2025",
      summary:
        "IoT-based smart water management system combining HC-SR04 ultrasonic level sensing, NRF24L01 wireless communication, and ESP32 NodeMCU control for automated tank monitoring and energy-conscious operation.",
      metrics: [
        { value: "HC-SR04", label: "Ultrasonic Level Sensor" },
        { value: "NRF24L01", label: "Wireless RF Link" },
        { value: "ESP32", label: "NodeMCU Acquisition" },
        { value: "Working", label: "Prototype & Testing" }
      ],
      highlights: [
        "Real-Time Ultrasonic Sensing & Wireless Link: Measures tank water levels continuously with HC-SR04 and transmits data between monitoring and control units via NRF24L01.",
        "ESP32 Smart Water Management: Acquires level telemetry on ESP32 NodeMCU (Embedded C / Arduino IDE) to automate pump control based on predefined thresholds.",
        "Self-Powered & Remote Monitoring Concept: Explores energy-efficient, self-powered automation and centralized level tracking to minimize water wastage."
      ],
      scopeLabel: "OBJECTIVE & STATUS",
      scope:
        "Objective: Continuous water-level monitoring, wireless communication, and automated control to minimize water wastage and improve resource utilization. Status: Working Prototype / Development & Testing.",
      tags: ["ESP32 NodeMCU", "HC-SR04 Ultrasonic", "NRF24L01", "Embedded C", "Self-Powered IoT"],
      image: "pictures/projects/iot_water_auto_motor_montrol.jpeg",
      accent: "forest",
      liveUrl: "#contact",
      repoUrl: "#contact"
    },
    {
      id: "smart-oxygen-cylinder-monitor",
      title: "Smart Dual Oxygen Cylinder Monitor",
      category: "Embedded IoT",
      year: "2026",
      summary:
        "IoT-based dual oxygen cylinder monitoring and automatic primary-to-backup changeover system with a live telemetry console — preventing sudden oxygen depletion without manual checking.",
      highlights: [
        "Tracks Cylinder C1 (active) & C2 (standby) weights in real time using ESP32 and HX711 load cells, triggering automatic servo-valve changeover at low threshold.",
        "Includes a live telemetry dashboard (/api/telemetry) with 1 Hz weight trends, low-level/leakage alerts, auto/manual valve override, and dual-valve failsafe."
      ],
      tags: ["ESP32", "HX711 Load Cells", "Servo Valves", "IoT Dashboard"],
      image: "pictures/projects/smart_oxygen_monitoring.jpeg",
      accent: "mint",
      liveUrl: "#contact",
      repoUrl: "#contact"
    }
  ],

  services: [
    {
      index: "01",
      title: "EV, Machines & Powertrain Simulation",
      description:
        "System-level modeling of EV powertrains, electric machines, Battery Management Systems (BMS), and energy storage workflows using MATLAB, Simulink, and Simscape Electrical."
    },
    {
      index: "02",
      title: "Embedded & Industrial IoT",
      description:
        "Hardware-to-software prototyping with Raspberry Pi 4, ESP32, STM32, and Arduino for automated sensing, smart energy control, and motor drives."
    },
    {
      index: "03",
      title: "Power Electronics, Renewables & CAD",
      description:
        "Hands-on converter control, power systems & renewable energy integration fundamentals alongside structural/thermal simulation basics in ANSYS and CATIA V5."
    },
    {
      index: "04",
      title: "IoT Web Dashboards & AI Workflows",
      description:
        "Using AI-assisted engineering workflows to rapidly build live web consoles and telemetry APIs that stream, visualize, and control real-time ESP32 and Raspberry Pi sensor data."
    }
  ],

  experience: [
    {
      period: "2026 — PRESENT",
      role: "BAJA Team Member — Powertrain & Braking",
      company: "H-BAJA & mBAJA • Vishnu Institute of Technology",
      summary:
        "Actively working across both H-BAJA and mBAJA ATV teams in the Powertrain and Braking departments — supporting drivetrain & propulsion analysis, braking subsystem integration, track testing, and event operations."
    },
    {
      period: "SEP 2026 — OCT 2026",
      role: "Electric Vehicle Design & Simulation Intern",
      company: "EduSkills Academy • AICTE (8 Weeks • Grade O)",
      summary:
        "Completed an 8-week virtual internship covering EV powertrain architecture, electric machines, regenerative braking, power electronics simulation, battery systems, SoC estimation, and BMS integration.",
      certificates: [
        {
          label: "AICTE–EduSkills (Grade O)",
          title: "Certificate of Virtual Internship — Grade O (Outstanding)",
          issuer: "AICTE & EduSkills Academy",
          certId: "4bf681217ac5827ada49",
          issued: "03 Oct 2026",
          src: "pictures/Internships/Electric Vehicle Design & Simulation Virtual Internship.jpg"
        },
        {
          label: "8-Week Credential",
          title: "EduSkills Academy — 8-Week Internship Credential",
          issuer: "EduSkills Academy",
          certId: "E50DE896801649E",
          issued: "29 Nov 2026",
          src: "pictures/Internships/Electric Vehicle Design & Simulation_8week internship.jpg"
        }
      ]
    },
    {
      period: "07 MAY 2026 — 10 JUL 2026",
      role: "Electric Vehicle Technology Intern",
      company: "SkillDzire • APSCHE (AICTE)",
      summary:
        "Completed short-term internship in collaboration with APSCHE studying EV architecture, Battery Management Systems (BMS), electric motors, power electronics converters, and charging infrastructure.",
      certificates: [
        {
          label: "SkillDzire × APSCHE",
          title: "Certificate of Internship — Electric Vehicle Technology",
          issuer: "SkillDzire & APSCHE",
          certId: "eis6avcaf4",
          issued: "10 Jul 2026",
          src: "pictures/Internships/ev_virtual Internship_skilldzire.jpg"
        }
      ]
    },
    {
      period: "2024 — 2028",
      role: "B.Tech in Electrical & Electronics Engineering",
      company: "Vishnu Institute of Technology • 7.81 / 10 CGPA (Current)",
      summary:
        "Core coursework in Power Electronics, Electrical Machines, Power Systems, and Control Systems. Student Coordinator for ISTE Student Chapter & mBAJA 2026 Volunteer."
    }
  ],

  certifications: [
    {
      id: "mathworks-power-electronics",
      period: "DEC 2026",
      badge: "100% COMPLETED",
      credentialType: "MATHWORKS CERTIFICATION",
      title: "Power Electronics Simulation Onramp",
      issuer: "MathWorks Training Services",
      summary:
        "Completed 100% of the MathWorks self-paced Power Electronics Simulation Onramp (1 hr 20 min), focused on modeling switching power converters, PWM control, and Simscape Electrical simulation workflows.",
      meta: "1h 20m • Issued 20 Dec 2026",
      image: "pictures/Certificates/powerelectronics_certificate.jpg",
      metrics: [
        { value: "100%", label: "Course Completion" },
        { value: "1h 20m", label: "Training Duration" },
        { value: "Simscape", label: "Power Electronics" },
        { value: "Dec 2026", label: "Issued 20 Dec 2026" }
      ],
      highlights: [
        "Course Completion Certificate — Power Electronics Simulation Onramp (MathWorks Training Services).",
        "Achieved 100% completion across self-paced Simscape Electrical converter modeling modules (20 Dec 2026)."
      ],
      tags: ["MathWorks", "Power Electronics", "Simscape Electrical", "DEC 2026"]
    },
    {
      id: "nptel-iot-iitkgp",
      period: "JUL — OCT 2026",
      badge: "ELITE • 62%",
      credentialType: "NPTEL ELITE CERTIFICATION",
      title: "Introduction to Internet of Things",
      issuer: "IIT Kharagpur • NPTEL / SWAYAM (MoE)",
      summary:
        "Completed the 12-week proctored certification by IIT Kharagpur (MoE, Govt. of India) covering IoT architecture, sensors, communication protocols, and embedded connectivity — scoring 24.28/25 in assignments among 82,864 candidates.",
      meta: "Roll No: NPTEL26CS161S372000160 • 4 Credits",
      image: "pictures/Internships/pavan_nptel_certificate.jpg",
      metrics: [
        { value: "62%", label: "Consolidated (Elite)" },
        { value: "24.28/25", label: "Online Assignments" },
        { value: "37.5/75", label: "Proctored Exam" },
        { value: "4 Credits", label: "12 Weeks • 82,864 Peers" }
      ],
      highlights: [
        "NPTEL Online Certification (Elite) — Introduction to Internet of Things by IIT Kharagpur.",
        "Roll No: NPTEL26CS161S372000160 • Jul–Oct 2026 (12 weeks, 4 recommended credits)."
      ],
      tags: ["IIT Kharagpur", "NPTEL Elite", "IoT Architecture", "4 Credits"]
    },
    {
      id: "isro-iirs-python-ml",
      period: "FEB — MAR 2025",
      badge: "GRADE A+ (>80%)",
      credentialType: "ISRO / IIRS MERIT CERTIFICATE",
      title: "Geodata Processing using Python & Machine Learning",
      issuer: "ISRO • Indian Institute of Remote Sensing (IIRS), Dehradun",
      summary:
        "Awarded Certificate of Merit by IIRS, ISRO (Department of Space, Govt. of India) for completing the online course (17–28 Feb 2025, 9 hrs) with an A+ online exam grade (>80%) and 100% attendance.",
      meta: "Enrolment: 20251562698266 • Issued 24 Mar 2025",
      image: "pictures/Certificates/ISRO  PYTHON COURSE COMPLETION.jpg",
      metrics: [
        { value: "Grade A+", label: "Online Exam (>80%)" },
        { value: "100%", label: "Course Attendance" },
        { value: "9 Hours", label: "17–28 Feb 2025" },
        { value: "ISRO IIRS", label: "Issued 24 Mar 2025" }
      ],
      highlights: [
        "Certificate of Merit — Geodata Processing using Python and Machine Learning (IIRS, ISRO, Dehradun).",
        "Enrolment No: 20251562698266 • UID: d6712d43e88a0b9a074f9c6e551b68e • Online Exam Grade: A+ (>80%), Attendance: 100%."
      ],
      tags: ["ISRO / IIRS", "Python", "Machine Learning", "Grade A+"]
    }
  ],

  achievements: [
    {
      badge: "1ST PRIZE",
      year: "2026",
      title: "Researchers Day 2026",
      description: "Won First Prize in Poster Presentation for technical research and engineering presentation."
    },
    {
      badge: "2ND PRIZE",
      year: "2026",
      title: "ELECTRAVIT 2026",
      description: "Secured 2nd Prize for the Nirvana innovation idea (Smart Dual Oxygen Cylinder Monitor)."
    },
    {
      badge: "3RD PRIZE",
      year: "2026",
      title: "Space Day 2026 • IIT Tirupati",
      description: "Secured 3rd Prize in the Space Day 2026 technical event conducted under IIT Tirupati."
    },
    {
      badge: "SEMI-FINALIST",
      year: "2026",
      title: "Innovit 2026",
      description: "Reached the semi-finals presenting the Smart Attendance & Automated Power Management System."
    },
    {
      badge: "COMPETITIONS",
      year: "2026–27",
      title: "H-BAJA 2027 & 11+ Challenges",
      description: "Competing in H-BAJA 2027 and participated in 11+ technical events across Hyderabad & Bengaluru."
    },
    {
      badge: "LEADERSHIP",
      year: "2026",
      title: "ISTE Coordinator & mBAJA Volunteer",
      description: "ISTE Student Chapter Coordinator and mBAJA 2026 Volunteer supporting maneuverability track & event safety."
    }
  ],

  testimonial: {
    quote:
      "“Published Indian Patent (App. No. 202641119994): Multi-Layer Secure Smart Attendance System Using RFID, Motion Detection and Face Recognition.”",
    author: "Indian Patent Published",
    role: "Intellectual Property • Patent Application No. 202641119994"
  },

  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/nomula-pavan-durga-sai-charan"
    },
    {
      label: "Email",
      url: "mailto:nomulapavandurgasaicharan@gmail.com"
    },
    {
      label: "Phone: +91 81796 84997",
      url: "tel:+918179684997"
    }
  ]
};
