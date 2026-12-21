/* =========================================================================
   DEEP MATHS ACADEMY — CONTENT DATA FILE
   Edit only this file to update your website.
   ========================================================================= */

/* -------------------------------------------------------------------------
   1. PREVIOUS YEAR QUESTION PAPERS (PYQs)
   Exam options: "IIT JAM", "CSIR NET", "GATE", "TIFR GS", "NBHM", "ISI", "CMI", "CUET PG"
   Tip: When you later add a `solutionPdfUrl`, it automatically appears
        in BOTH the PYQ table and the "Solution PDF" tab.
   ------------------------------------------------------------------------- */
const PYQ_PAPERS = [
  {
    exam: "IIT JAM",
    year: "2026",
    title: "IIT JAM 2026 Mathematics (MA) Question Paper",
    paperPdfUrl: "pyqs/iit-jam-2026-ma.pdf",
    solutionPdfUrl: ""
  },
  {
    exam: "CSIR NET",
    year: "2025",
    title: "CSIR NET Dec 2025 Mathematical Sciences Question Paper",
    paperPdfUrl: "pyqs/csir-net-dec-2025.pdf",
    solutionPdfUrl: ""
  },
  {
    exam: "TIFR GS",
    year: "2026",
    title: "TIFR GS 2026 Mathematics Question Paper",
    paperPdfUrl: "pyqs/tifr-gs-2026.pdf",
    solutionPdfUrl: ""
  }
  // COPY & PASTE THIS TEMPLATE TO ADD A NEW PAPER:
  // {
  //   exam: "GATE",
  //   year: "2026",
  //   title: "GATE 2026 Mathematics (MA) Question Paper",
  //   paperPdfUrl: "pyqs/gate-2026-ma.pdf",
  //   solutionPdfUrl: ""
  // },
];

/* -------------------------------------------------------------------------
   2. EXAM UPDATES & DETAILED NOTIFICATIONS
   Status options: "Active", "Upcoming", "Result Awaited"
   ------------------------------------------------------------------------- */
const EXAM_UPDATES = [
  {
    exam: "CSIR-UGC NET December 2026 (Mathematical Sciences)",
    status: "Active",
    tag: "NTA National Exam",
    summary: "Exam scheduled for December 27, 2026 for Junior Research Fellowship (JRF), Assistant Professor, and PhD admission.",
    dates: [
      "Exam Date: December 27, 2026",
      "Admit Card: Released on NTA CSIR NET portal",
      "Provisional Answer Key: Expected January 2027"
    ],
    details: "Computer-Based Test (CBT), 3 hours, 200 marks. Part A (General Aptitude), Part B (Core MCQs with negative marking), Part C (Higher-order Multiple-Select / Analytical questions with no negative marking). Core weightage: Real Analysis, Linear Algebra, Complex Analysis, Modern Algebra, ODE/PDE, Topology, and Functional Analysis.",
    officialUrl: "https://csirnet.nta.ac.in/"
  },
  {
    exam: "IIT JAM 2027 — Mathematics (MA)",
    status: "Upcoming",
    tag: "Organizing Institute: IIT Kharagpur",
    summary: "Joint Admission Test for M.Sc., Joint M.Sc.-Ph.D., and Integrated Ph.D. programs across IITs, IISc, and NITs.",
    dates: [
      "Admit Card Release: January 5, 2027",
      "Examination Date: February 14, 2027",
      "Result Declaration: March 18, 2027"
    ],
    details: "3-hour CBT paper for 100 marks (60 questions): Section A (30 MCQs), Section B (10 MSQs, no negative marking), Section C (20 NAT questions, no negative marking). Key areas: Real Analysis, Multivariable Calculus, Differential Equations, Linear Algebra, and Group Theory.",
    officialUrl: "https://jam2027.iitkgp.ac.in/"
  },
  {
    exam: "GATE 2027 — Mathematics (MA)",
    status: "Upcoming",
    tag: "M.Tech / PhD / PSU Gateway",
    summary: "Graduate Aptitude Test in Engineering for PhD admissions at IITs/IISc/NITs and research fellowships.",
    dates: [
      "Admit Card: January 2027",
      "Exam Window: February 6, 7, 13, 14, 20, 21, 2027",
      "Result Declaration: March 2027"
    ],
    details: "3-hour CBT, 100 marks (15 marks General Aptitude + 85 marks Core Mathematics). Covers Calculus, Linear Algebra, Real Analysis, Complex Analysis, ODE, Algebra, Functional Analysis, Numerical Analysis, PDE, Topology, and Linear Programming.",
    officialUrl: "https://gate.iitg.ac.in/"
  },
  {
    exam: "TIFR GS 2027 — Mathematics",
    status: "Result Awaited",
    tag: "Integrated PhD & PhD",
    summary: "Written exam conducted on December 13, 2026 for TIFR Mumbai, CAM Bengaluru, and ICTS Bengaluru.",
    dates: [
      "Written Exam Held: December 13, 2026",
      "Answer Key & Interview Shortlist: Expected Jan–Feb 2027",
      "Interviews: Expected March–April 2027"
    ],
    details: "Two-part screening exam featuring MCQs and True/False conceptual questions testing deep understanding of Real Analysis, Linear Algebra, Group/Ring Theory, and basic Topology. Shortlisted candidates proceed to rigorous subject interviews.",
    officialUrl: "https://www.tifr.res.in/academics/gs_admissions.php"
  },
  {
    exam: "NBHM 2027 — M.Sc. & PhD Scholarships",
    status: "Upcoming",
    tag: "Department of Atomic Energy",
    summary: "National Board for Higher Mathematics written test for PhD/M.Sc. scholarships and admission to HRI, IMSc, NISER, and IISERs.",
    dates: [
      "Notification & Application: Watch Jan–Feb 2027",
      "Written Test: Expected Early 2027"
    ],
    details: "Short-answer written examination focusing heavily on Algebra, Analysis, Topology, and Number Theory. Widely accepted for PhD interview shortlisting at premier pure mathematics research institutes in India.",
    officialUrl: "https://www.nbhm.dae.gov.in/"
  },
  {
    exam: "July 2027 PhD Admissions (IITs, IISERs, NITs, ISI, CMI)",
    status: "Upcoming",
    tag: "PhD Admission Cycle",
    summary: "Institute-wise PhD portals open across India for the Autumn / July 2027 semester.",
    dates: [
      "Application Windows: February – April 2027",
      "Written Tests & Interviews: May – June 2027"
    ],
    details: "Keep CSIR NET JRF / GATE / NBHM scorecards, Statement of Purpose (SOP), academic transcripts, and referee details ready. Individual notifications for IITs, IISERs, NITs, ISI, CMI, HRI, and IMSc will be posted here as portals open.",
    officialUrl: "#"
  }
];

/* -------------------------------------------------------------------------
   3. LECTURE NOTES (Empty Now — Add items anytime)
   ------------------------------------------------------------------------- */
const LECTURE_NOTES = [
  // {
  //   subject: "Real Analysis",
  //   title: "Sequences & Series — Complete Notes",
  //   pdfUrl: "notes/real-analysis-sequences.pdf",
  //   meta: "LaTeX PDF • 24 Pages"
  // }
];

/* -------------------------------------------------------------------------
   4. STANDALONE SOLUTION PDFs (Empty Now — Optional extra solution PDFs)
   ------------------------------------------------------------------------- */
const EXTRA_SOLUTION_PDFS = [
  // {
  //   exam: "IIT JAM",
  //   year: "2026",
  //   title: "IIT JAM 2026 Detailed Solution PDF",
  //   solutionPdfUrl: "solutions/iit-jam-2026-solutions.pdf"
  // }
];
