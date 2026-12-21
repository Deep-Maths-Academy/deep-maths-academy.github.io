/* =========================================================================
   EXAM & PHD ADMISSION UPDATES
   category options: "exam" | "phd"
   status options:   "Active" | "Upcoming" | "Result Awaited"
   ========================================================================= */

const EXAM_UPDATES = [
  /* -------------------- COMPETITIVE EXAM NOTIFICATIONS -------------------- */
  {
    category: "exam",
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
    category: "exam",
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
    category: "exam",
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
    category: "exam",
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
    category: "exam",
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

  /* ------------------------ PHD ADMISSION UPDATES ------------------------- */
  {
    category: "phd",
    exam: "IITs & IISERs — July 2027 Mathematics PhD Admissions",
    status: "Upcoming",
    tag: "PhD Admission Cycle",
    summary: "Autumn / July 2027 PhD application portals for Mathematics across IITs and IISERs.",
    dates: [
      "Application Window: March – April 2027",
      "Written Tests & Interviews: May – June 2027"
    ],
    details: "Eligibility typically requires M.Sc. in Mathematics with a valid CSIR-UGC NET JRF, GATE, or NBHM score (some IITs also offer rolling applications). Keep your Statement of Purpose (SOP), transcripts, and referee contacts ready.",
    officialUrl: "#"
  },
  {
    category: "phd",
    exam: "NITs & IIITs — July 2027 Mathematics PhD Admissions",
    status: "Upcoming",
    tag: "PhD Admission Cycle",
    summary: "Department of Mathematics PhD notifications across NITs and IIITs for the July 2027 session.",
    dates: [
      "Application Window: March – May 2027",
      "Selection Process: Written Test + Interview"
    ],
    details: "Check individual institute portals for GATE/NET-qualified institute fellowship seats as well as self-financed/project JRF openings.",
    officialUrl: "#"
  },
  {
    category: "phd",
    exam: "ISI, CMI, HRI & IMSc — 2027 PhD Admissions",
    status: "Upcoming",
    tag: "Pure Math Research Institutes",
    summary: "PhD Mathematics admission cycles for premier pure mathematics research institutes.",
    dates: [
      "ISI / CMI Portals: Expected Feb – Mar 2027",
      "HRI / IMSc Interviews: Shortlisting via NBHM / CSIR NET"
    ],
    details: "ISI and CMI conduct their own national written tests followed by interviews, while HRI and IMSc primarily shortlist candidates through NBHM and CSIR NET JRF scores.",
    officialUrl: "#"
  }
];
