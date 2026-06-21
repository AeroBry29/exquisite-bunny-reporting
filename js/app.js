
// ===================== SITE LIST =====================
const SITES = [
  "AUS (AC) - Sydney (Qantas Jet Base) (APAC-S)",
  "AUS (ADS) - Canberra (Offices)",
  "AUS (AH) - Richmond (RAAF MRO)",
  "AUS (AH) - Brisbane (Warehouse)",
  "AUS (AH) - Brisbane - Pandanus Ave Offices",
  "AUS (AH) - Darwin (ARMY MRO)",
  "AUS (AH) - Edinbugh (RAAF MRO)",
  "AUS (AH) - Sunshine Coast (PCH Civil MRO)",
  "AUS (AH) Melbourne (Collins St - ADS)",
  "AUS (AH) - Perth (Warehouse)",
  "Indonesia (ADS) - Jakarta (IDAF - A400M MRO)",
  "Indonesia (AC) - Jakarta - CGK Airport (APAC-S)",
  "Indonesia (AH) - Jakarta (Office)",
  "Indonesia (AH) - Bandung - PTDI (APAC-S)",
  "Japan (AC) - Tokyo (Roppongi office)",
  "Japan (AC) - Tokyo (Haneda Airport) (APAC-S)",
  "Japan (ADS) - Tokyo (Roppongi office)",
  "Japan (AH) - Kobe MRO",
  "Japan (AH) - Tokyo (Roppongi office)",
  "Malaysia (AC) - Putrajaya (AMCS) (APAC-S)",
  "Malaysia (AC) - Sepang (AMCS) (APAC-S)",
  "Malaysia (ADS) - Subang (A400M)",
  "Malaysia (AC) - SAE (MRO) (APAC-S)",
  "Malaysia (AH) - Subang (MRO)",
  "Malaysia (AH) - Subang (SimCentre)",
  "New Zealand (AH) - Ardmore (Civil MRO)",
  "New Zealand (AH) - Blenheim (RNZAF MRO)",
  "New Zealand (AH) - Ohakea (RNZAF MRO)",
  "New Zealand (AH) - Whenupai (RNZAF MRO)",
  "Philippines (AC) - Pasay (NAIA)",
  "Philippines (ADS) - Pasay (PAF - C295 MRO)",
  "Philippines (ADS) - Cebu (PAF - C295 MRO)",
  "Philippines (AH) - Pasay (AHPI MRO)",
  "Singapore (AC) - Campus (APAC-S)",
  "Singapore (AC) - Airline House (Services) (APAC S)",
  "Singapore (AC) - SIA Engineering (Services) (APAC S)",
  "Singapore (AC) - Campus",
  "Singapore (AC) - Airline House (Services) (APAC S)",
  "Singapore (AC) - SIA Engineering (Services) (APAC S)",
  "Singapore (AC) - ATOSC (Services) (APAC S)",
  "Singapore (AC) - SATAIR (Services) (APAC S)",
  "Singapore (AC) - AATC (APAC-S)",
  "Singapore (AHSA) - Ceva Warehouse (ALPS)",
  "South Korea (AC) - Gimpo (APAC-S)",
  "South Korea (AC) - Gyeongnam (APAC-S)",
  "South Korea (AC) - Incheon (AAR) (APAC-S)",
  "South Korea (AC) - Incheon (KAL) (APAC-S)",
  "South Korea (AC) - Sacheon (APAC-S)",
  "South Korea (AH) - Seoul (Office)",
  "South Korea (AC) - Seoul (Office) (APAC-S)",
  "Taiwan (AC) - Taoyuan - CAL (Satair/AHIS)",
  "Taiwan (AC) - Taoyuan - SJX (Satair) (APAC-S)",
  "Taiwan (AC) - Taoyuan - EVA (AHIS) (APAC-S)",
  "Taiwan (AC) - Taipei (ACR) (APAC-S)",
  "Taiwan (AC) - Taipei (NavBlue) (APAC-S)",
  "Taiwan (AC) - Taipei (ADS) (APAC-S)",
  "Taiwan (AH) - Chia Yi (ROCAF)",
  "Taiwan (AH) - Kaohsiung Office",
  "Taiwan (AH) - Kaohsiung Base (MRO)",
  "Taiwan (AH) - Taichung Base (MRO)",
  "Taiwan (AH) - Taipei Base (MRO)",
  "Thailand (AC) - Bangkok Office AFOS (APAC-S)",
  "Thailand (AC) - Don Mueang Airport (APAC-S)",
  "Thailand (AC) - Suvarnabhumi Airport (APAC-S)",
  "Thailand (AH) - Minburi (MRO)",
  "Thailand (AH) - Phuket (MRO)",
  "Thailand (AH) - Chiangmai (MRO)",
  "Thailand (AH) - Royal Thai Police (MRO)",
  "Thailand (AH) - Royal Thai Air Force - Lopburi (MRO)",
  "Thailand (AH) - Royal Thai Army - Lopburi (MRO)",
  "Thailand (AH) - Royal Thai Army - Bangkok (MRO)",
  "Vietnam (AC) - Hanoi Office (APAC-S)"
];
 
const AREAS = [
  "Aircraft (in Flight)", "Aircraft (Inside)", "Amenities", "Hangar/Workshop",
  "Home Office", "Office", "Outside/Car Park", "Remote/Off-site",
  "Runway/Taxiway", "Tarmac/Apron/Flight Line", "Warehouse"
];
 
const GEN_EVENT_CLASS = [
  "Financial delegation Non-Conformance", "Conduct of unapproved/unfunded work",
  "Breach of IM rules", "Non compliance to security rules", "Inappropriate use of funds",
  "Information technology system failure", "Lack of objectives/flow down",
  "Non compliance to communication rules",
  "Non conformance with Company Ethics, Legal and Compliance",
  "Lack of signatory responsibilities", "Certification occurred on unchecked work",
  "Resources and/or competencies inadequate", "Known defect or issue not reported",
  "Inefficient workflow", "Nil or inadequate training",
  "PFDS documents overdue review/update", "Overdue closure of non-conformance",
  "Lack of Program Work Agreement (PWA)", "Inadequate staff capacity",
  "Errors requiring rework", "Staff working hours (Human Factors)",
  "Instructions missing or inadequate", "Non-compliance with instructions",
  "Record keeping non-conformance", "Staff Timesheeting Non-Conformance",
  "Inadequate flow-down of objectives", "Inadequate or nil risk assessment",
  "Visual Management Board (VMB) non-conformance", "PPS - Incomplete or Inadequate",
  "Other"
];
 
// ===================== FORMS DATA =====================
const FORMS = [
  {
	id: "injury", title: "Workplace Injury / Illness",
	cat: "safety", icon: "🩹", tabCount: 5,
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "datetime", id: "datetime", label: "Date & Time (UTC) of Event", req: true },
    	{ type: "select", id: "area", label: "In what area did it happen?", options: AREAS, req: true },
    	{ type: "text", id: "reporter_name", label: "Name of Reporter", req: true }
  	]},
  	{ id: "report", label: "Report", fields: [
    	{ type: "select", id: "role", label: "Role", req: true,
      	options: ["Corporate", "Engineer/Technician", "Pilot", "Other"], defaultVal: "Engineer/Technician" },
    	{ type: "text", id: "title", label: "Title" },
    	{ type: "textarea", id: "report_text", label: "Report Text", req: true },
    	{ type: "textarea", id: "corrective_action", label: "Recommended Corrective / Preventative Action", req: true }
  	]},
  	{ id: "injury_detail", label: "Injury", fields: [
    	{ type: "select", id: "mechanism", label: "How did the injury occur?", req: true, options: [
          "Bite/Sting/Insects", "Biological factors", "Chemicals/Substances", "Crush",
          "Dust/Fumes/Gases", "Electricity", "Exposure to Noise or Pressure",
          "Extreme Temperature/Contact with Heat", "Hit by falling object",
      	"Hit by moving object/Hitting objects with part of the body",
      	"Manual handling, lifting, carrying or putting down",
          "Penetration Injury (needle stick, puncture wound)",
          "Psychological - Bullying and harassment",
          "Psychological - Mental stress/Traumatic event",
          "Repetitive motion", "Slip, Trip and Fall",
          "Stepping, kneeling or sitting on an object", "Turbulence",
          "Workplace Violence", "Unknown", "Other"
    	]},
    	{ type: "select", id: "event_result", label: "Did the event result in any of the following?", req: true, options: [
          "Fatality", "Transport AND admission to a hospital",
          "Serious head injury (e.g. fractured skull)",
          "Serious eye injury (e.g. penetrating object)",
          "Serious burn (e.g. intensive critical care)",
          "Electric shock (Exclude static electricity)", "NONE OF THE ABOVE"
    	]},
    	{ type: "select", id: "injury_type", label: "Type of Injury", options: [
          "Abrasions/Bruising", "Burns", "Concussion/Brain injury",
          "Cuts/Laceration/Open Wound/Scratch", "Dislocation", "Electric Shock",
          "Electric Static discharge", "Eye - injury", "Foreign Body Under Skin",
          "Fracture", "Hazardous chemical exposure - Ingestion/Inhalation/Contact",
          "Hearing Loss/Deafness/Barotrauma", "Heat Related Illness/Effects of cold",
          "Hernia", "Infectious Disease", "Internal injury",
          "Musculoskeletal Traumatic injury - joint/ligament/tendon/muscle",
          "Nerve/Spinal Cord Injury", "Psychological/Anxiety/Stress/PTSD",
          "Respiratory Disease", "Skin Irritation", "Strain/Sprain", "Other"
    	]},
    	{ type: "text", id: "injury_type_other", label: "If other Nature of Injury, please specify" },
    	{ type: "select", id: "cause", label: "What was the cause of the injury?", req: true, options: [
          "Animal/Human", "Aircraft Door", "Aircraft Fixtures/Fittings", "Aircraft Stairs",
          "Baggage/Cargo", "Confined space", "Environmental Conditions", "Fixed Machinery/Plant",
      	"Ground Surface/Walking Surface", "Hot Water/Hot Beverages", "Infectious Agent",
          "Materials or Chemical Substances", "Non-Powered Equipment/Tools/Appliances",
          "Powered Equipment/Tools/Appliances", "Scaffolding/Ladders/Stairs",
          "Sharps/Scalpels/Needles", "Vehicles/Mobile Machinery", "Other"
    	]},
    	{ type: "select", id: "body_part", label: "Part of Body Injured", req: true, options: [
      	"Arm (shoulder, elbow)", "Hand (including fingers)",
      	"Leg (thigh, knee, shin)", "Leg (Ankle, foot, toe)",
      	"Head (scalp, face, eye, ears, mouth, nose, neck etc)",
      	"Torso (chest, ribs, back, groin etc)", "Internal (lungs and other organs etc)"
    	]}
  	]},
  	{ id: "safety_review", label: "Safety Review", restricted: true, fields: [
    	{ type: "section_header", label: "SAFETY DEPARTMENT USE ONLY" },
    	{ type: "notice", kind: "restricted", text: "The following fields are for completion by the Safety Department only." },
    	{ type: "yesno", id: "work_related", label: "Is the Injury/Illness work related?", req: true },
    	{ type: "yesno", id: "controlled_workplace", label: "Did the injury/illness occur in an \"Airbus controlled Workplace\" or a \"workplace where the worker was required or directed to attend\"?", req: true },
    	{ type: "yesno", id: "during_task", label: "Did the injury/illness happen during an Airbus work task or during time spent at work?", req: true },
    	{ type: "yesno", id: "unable_shift", label: "Was the worker UNABLE to complete the remainder of the assigned shift?", req: true },
    	{ type: "yesno", id: "airbus_employee", label: "Is the worker an Airbus Employee (e.g. Fulltime, Fixed term, Intern/VIE)?", req: true },
    	{ type: "yesno", id: "medical_24hr", label: "Did the injury require medical attention which caused the employee to be unable to complete the next rostered shift for more than 24hrs (excluding the day of the accident)?", req: true },
    	{ type: "select", id: "event_result_ext", label: "Did the event result in any of the following?", req: true, options: [
          "Amputation of any part of the body", "Spinal Injury", "Loss of consciousness",
          "Immediate treatment for Fracture",
          "Medical treatment within 48 hours (and up to 7 days) of exposure to a substance.",
          "Infection from treatment received from contact with blood/body substances, handling/contact with animals or animal waste products.",
          "Stitches, surgical glue", "Setting of fractures with casts/splints",
          "Diagnostic procedures; X-rays, ECG, blood test",
      	"First aid Treatment for minor burns",
          "Paramedics and is not transported to hospital",
      	"Hot or cold therapy (e.g. ice-packs)", "Use of Epi-Pen"
    	]},
    	{ type: "classification", id: "injury_class", label: "Classification of Injury", req: true }
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "hazard", title: "Hazard / Near Miss",
	cat: "safety", icon: "⚠️",
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "datetime", id: "datetime", label: "Date & Time (UTC) of Event", req: true },
    	{ type: "select", id: "area", label: "In what area did it happen?", options: AREAS, req: true },
    	{ type: "text", id: "title", label: "Title" }
  	]},
  	{ id: "classification", label: "Classification", fields: [
    	{ type: "select", id: "could_happen", label: "What COULD have happened?", req: true, options: [
          "Fatality", "Serious injury requiring immediate admission to hospital",
      	"Damage to aircraft impacting airworthiness/flight operations",
      	"Fall from height (Person or object)", "Uncontrolled fire", "Electric shock",
          "Overturning of vehicle or equipment",
          "Collapse or partial collapse of a structure/building/wall",
      	"Severe environment or production impact", "Exposure to a substance",
          "Foreign object damage (FOD)", "Loss of certification", "Maintenance Error",
      	"NONE OF THE ABOVE (add what else could have happened in the report text)"
    	]},
    	{ type: "textarea", id: "report_text", label: "Report Text (what else could have happened?)", req: true },
    	{ type: "yesno", id: "person_in_area", label: "Was there a person in the immediate area that may have been seriously injured, or an aircraft product that would have a major impact to airworthiness/flight operations?", req: true },
    	{ type: "textarea", id: "corrective_action", label: "Recommended Corrective / Preventative Action", req: true }
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "supply", title: "Supply & Logistics (Warehouse)",
	cat: "safety", icon: "📦",
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "datetime", id: "datetime", label: "Date & Time (UTC) of Event", req: true },
    	{ type: "select", id: "area", label: "In what area did it happen?", options: AREAS, req: true }
  	]},
  	{ id: "report", label: "Report", fields: [
    	{ type: "text", id: "title", label: "Title" },
    	{ type: "textarea", id: "report_text", label: "Report Text", req: true }
  	]},
  	{ id: "classification", label: "Classification", fields: [
    	{ type: "select", id: "supply_class", label: "Supply & Logistics Event Classification", req: true, options: [
          "Segregation of spares", "Hazardous Materials", "Mismanagement of quarantined items",
          "Disposal", "Damage to items", "Items receipted with damage", "Incorrect packaging",
          "Incorrect handling", "Non-authorised use of equipment",
          "Storage and Handling of Hazardous Materials", "Expired material",
          "Expired supplier certificates", "Use of overdue supplier",
          "Incorrect or lack of supplier paperwork",
          "Missed/Overdue Storage Maintenance Requirement", "Other Supply event type"
    	]},
    	{ type: "text", id: "supply_other", label: "If other Supply & Logistics Classification, please specify" },
    	{ type: "select", id: "gen_class", label: "General Event Classification", req: true, options: GEN_EVENT_CLASS },
    	{ type: "textarea", id: "corrective_action", label: "Recommended Corrective / Preventative Action" }
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "hazmat", title: "Hazardous Chemicals & Dangerous Goods",
	cat: "safety", icon: "☣️",
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "datetime", id: "datetime", label: "Date & Time (UTC) of Event", req: true },
    	{ type: "select", id: "area", label: "In what area did it happen?", options: AREAS, req: true }
  	]},
  	{ id: "report", label: "Report", fields: [
    	{ type: "text", id: "title", label: "Title" },
    	{ type: "textarea", id: "report_text", label: "Report Text", req: true }
  	]},
  	{ id: "classification", label: "Classification", fields: [
    	{ type: "select", id: "occurrence", label: "Did any of the following occur?", req: true, options: [
      	"Excess or unauthorised/unapproved quantities", "Incorrect disposal",
          "Incorrect handling", "Incorrect labelling", "Incorrect storage",
          "Incorrect or expired SDS", "None of the above"
    	]},
    	{ type: "textarea", id: "corrective_action", label: "Recommended Corrective / Preventative Action" }
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "gls_office", title: "GoLookSee — Office Inspection",
	cat: "safety", icon: "🔍",
	notice: "The purpose of a workplace inspection is to proactively identify hazards as part of incident prevention. This form is NOT for Executive/Managing Director GEMBAs.",
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "datetime", id: "datetime", label: "Date & Time (UTC) of Event", req: true },
    	{ type: "select", id: "team", label: "Inspection Team", options: [
      	"Senior Manager / MD", "Manager / Team Lead / Supervisor",
      	"Team Member", "Safety Practitioner / Committee Member"
    	]}
  	]},
  	{ id: "outcome", label: "Outcome", fields: [
    	{ type: "section_header", label: "Inspection Outcome" },
    	{ type: "yesno", id: "compliant", label: "All elements relating to: Fire Safety, Workplace Ergonomics (Desks/Chairs), First Aid Kits, Hallways, Kitchen and Break areas are compliant and free from hazards and defects",
      	yesLabel: "Yes — Compliant", noLabel: "No — Issues Found" },
    	{ type: "textarea", id: "corrective_action", label: "Recommended Corrective / Preventative Action" },
    	{ type: "signature", id: "signature", label: "Signature" }
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "gls_mro", title: "GoLookSee — MRO / Warehouse / Training",
	cat: "safety", icon: "🔧",
	notice: "The purpose of a workplace inspection is to proactively identify hazards as part of incident prevention. This form is NOT for Executive/Managing Director GEMBAs.",
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "datetime", id: "datetime", label: "Date & Time (UTC) of Event", req: true },
    	{ type: "select", id: "team", label: "Inspection Team", options: [
      	"Senior Manager / MD", "Manager / Team Lead / Supervisor",
      	"Team Member", "Safety Practitioner / Committee Member"
    	]}
  	]},
  	{ id: "inspection", label: "Inspection", fields: [
    	{ type: "section_header", label: "Safety Communication" },
    	{ type: "yesnona", id: "noticeboard", label: "Safety Corner noticeboard is up to date?",
      	help: "Check that the safety corner noticeboard displays current, relevant safety information." },
    	{ type: "section_header", label: "Personal Protective Equipment (PPE)" },
    	{ type: "yesnona", id: "ppe_worn", label: "Personnel are OBSERVED to be complying with all PPE requirements?",
      	help: "Observe whether staff are wearing required PPE for the area." },
    	{ type: "yesnona", id: "ppe_condition", label: "Was PPE OBSERVED to be in good order (e.g. not damaged)?",
      	help: "Check PPE has necessary inspection marking and is not visually damaged. Check supplies are available where required." },
    	{ type: "section_header", label: "High Risk Activities" },
    	{ type: "yesnona", id: "high_risk", label: "Workers performing working at height / Confined Spaces OBSERVED to have equipment to maximise safety?",
      	help: "Check correct stands are being used, workers are not working alone, and they have the right PPE for high risk work." },
    	{ type: "section_header", label: "Hazardous Substances" },
    	{ type: "yesnona", id: "chemicals", label: "Are all chemicals labelled, stored and no indication of leakage or spills evident?",
      	help: "Check only necessary amounts of hazardous substances are in the work area, stored in designated cabinet, properly labelled and segregated." },
    	{ type: "section_header", label: "Equipment" },
    	{ type: "yesnona", id: "equipment", label: "Equipment in good condition?",
      	help: "Check safety guards, emergency stops, maintenance inspection dates on forklifts/elevated platforms." },
    	{ type: "section_header", label: "Contractor Management" },
    	{ type: "yesnona", id: "contractors", label: "Are contractors being effectively managed?",
      	help: "Ask a contractor to name the Airbus manager responsible. Check work area is segregated from other activities." },
    	{ type: "section_header", label: "Housekeeping" },
    	{ type: "yesnona", id: "workspace_clean", label: "Is the working space clean and orderly?",
      	help: "Check tidiness of tools, equipment and components. Only necessary materials at the workplace." },
    	{ type: "yesnona", id: "floors_clean", label: "Are internal/external floors clean and without slip/trip/fall hazards?",
      	help: "Check for debris, loose items and liquids on floors." },
    	{ type: "yesnona", id: "waste", label: "Is all waste material properly segregated in the correct containers?",
      	help: "Check rubbish bins are correctly placed and hazardous waste is not in the general waste bin." },
    	{ type: "yesnona", id: "manual_handling", label: "Are manual handling activities being conducted safely?",
      	help: "Check safe route, safe weight, safe load and safe method. Weight within regulation guidelines." },
    	{ type: "yesnona", id: "ergonomics", label: "Are desks and chairs in good order and not posing an obvious ergonomic hazard?" },
    	{ type: "section_header", label: "Safety Signage" },
    	{ type: "yesnona", id: "signage", label: "Are safety signs legible, visible, current and valid?",
      	help: "Check several signs in the area including emergency exit routes." },
    	{ type: "section_header", label: "Emergency Management" },
    	{ type: "yesnona", id: "emergency", label: "Is all necessary emergency equipment readily available and up to date?",
      	help: "Check Medical kits, eyewash kits, fire extinguishers. Check date tags and that fire panel is clear of alarms/isolations." },
    	{ type: "textarea", id: "corrective_action", label: "Recommended Corrective / Preventative Action" }
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "gemba", title: "GEMBA (APAC ELT / MD / HO)",
	cat: "safety", icon: "👁️",
	notice: "This form is intended to be used by APAC Executives/Heads of Dept ONLY. Not to be used for a routine GoLookSee/Workplace Inspection.",
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "datetime", id: "datetime", label: "Date & Time (UTC) of Event", req: true },
    	{ type: "multiselect", id: "location", label: "Location of Gemba",
      	options: ["Hangar", "Office", "Training Centre", "Customer site", "Warehouse"] },
    	{ type: "textarea", id: "actions", label: "Any Immediate Actions Taken / Further Action(s) Required (e.g. Stop Work, Implement Missing Controls, Safety to be raised)" }
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "environmental", title: "Environmental",
	cat: "env", icon: "🌿",
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "select", id: "impact_what", label: "What was impacted by the event?", req: true, options: [
          "Atmosphere", "Fauna", "Flora", "Ground Water",
          "Natural resources (sources of energy)", "Noise emissions", "Soil"
    	]},
    	{ type: "select", id: "impact_how", label: "How was the environment impacted?", req: true, options: [
          "Disturb/Damage/Destroy", "Leak", "Spill", "Uncontrolled Release", "Other"
    	]},
    	{ type: "text", id: "impact_other", label: "If other impact, please specify" },
    	{ type: "select", id: "occurrence", label: "Did any of the following occur?", req: true, options: [
          "Discharge of water on/off site causing/likely to cause water pollution",
      	"Dust or smoke exceeding reasonable levels (without active management measures in place)",
          "Failure to comply with approved hours of work",
      	"Noise travelling beyond site boundary (poorly maintained/operation of plant)",
      	"Odour travelling beyond site boundary",
          "Operation/maintenance of plant causing/likely to cause air pollution",
      	"None of the above"
    	]},
    	{ type: "select", id: "result", label: "Did it result in any of the following?", req: true, options: [
      	"Cause contamination of land",
      	"Damage to vegetation, fauna or habitat including watercourse",
          "Disposal of waste that harms/likely to harm the environment",
          "Harm/threaten threatened species/endangered population or ecological community",
          "Spill/deposit material on land that causes/likely to cause land pollution",
          "Substance leak/spill/escape that harms/likely to harm the environment (whether or not from a container)",
      	"None of the above"
    	]}
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "maintenance", title: "Maintenance Non Conformance",
	cat: "maint", icon: "🛠️",
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "datetime", id: "datetime", label: "Date & Time (UTC) of Event", req: true },
    	{ type: "select", id: "area", label: "In what area did it happen?", options: AREAS, req: true },
    	{ type: "textarea", id: "related_servicing", label: "Related Servicing", req: true },
    	{ type: "textarea", id: "maint_instruction", label: "Maintenance Instruction", req: true },
    	{ type: "textarea", id: "part_number", label: "Part Number / Part Name" },
    	{ type: "textarea", id: "product_defect", label: "If a Product Defect, what is the Product?" },
    	{ type: "textarea", id: "applicable_procedure", label: "Applicable Procedure or Work Instruction", req: true },
    	{ type: "select", id: "cost_nq", label: "Cost of Non-Quality", options: [
          "Re-work (labour) required", "Claims (Penalties) and warranty",
          "Material wastage (scrap)", "Concessions", "Reputation",
      	"Loss of revenue", "Other Cost of Non-Quality category"
    	]},
    	{ type: "text", id: "cost_other", label: "If other Cost of Non-Quality, please specify" }
  	]},
  	{ id: "classification", label: "Classification", fields: [
    	{ type: "select", id: "gen_class", label: "General Event Classification", req: true, options: GEN_EVENT_CLASS },
    	{ type: "text", id: "gen_other", label: "If other General Event Classification, please specify" },
    	{ type: "select", id: "maint_class", label: "Maintenance Event Classification", options: [
      	"Tool control", "Unauthorised maintenance",
          "Missing or inadequate maintenance instruction",
          "Missing or inadequate maintenance policy",
          "Missed/Overdue Maintenance Requirement", "Use of uncalibrated equipment",
      	"Flight Line issue", "FOD or FOC event", "Management of consumables",
          "Workshop storage", "Inadequate tools", "MSN Supplier issues",
          "Unapproved spares", "Storage and Handling of Hazardous Materials",
      	"Damage caused by maintenance activity",
          "Incorrect identification or segregation of spares",
      	"Shelf life expired material", "Unmanaged tool", "Lack of authorisation",
      	"Lack of supervision", "Lack of JSEA or risk management", "Other"
    	]},
    	{ type: "text", id: "maint_other", label: "If other Maintenance Event Classification, please specify" },
    	{ type: "aircraft_reg", id: "aircraft_reg", label: "Aircraft Registration" }
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "fod", title: "Foreign Object (FOD / FOC)",
	cat: "maint", icon: "🔩",
	tabs: [
  	{ id: "general", label: "General", fields: [
    	{ type: "reporter" },
    	{ type: "select", id: "workplace", label: "Workplace", options: SITES, req: true },
    	{ type: "datetime", id: "datetime", label: "Date & Time (UTC) of Event", req: true },
    	{ type: "select", id: "area", label: "In what area did it happen?", options: AREAS, req: true },
    	{ type: "select", id: "fod_item", label: "What item of FOD was involved?", req: true, options: [
          "Tooling or equipment (or part thereof)", "Maintenance Consumables",
          "Aircraft Product, Parts or Appliances (or part thereof)", "Role Equipment",
          "Aircrew Item", "Passenger Item", "Non-aviation debris", "Other"
    	]},
    	{ type: "text", id: "fod_other", label: "If Other item, please specify" },
    	{ type: "select", id: "when_discovered", label: "When was it discovered?", req: true, options: [
          "Maintenance", "Foreign Object Control (FOC)",
          "Independent Maintenance Inspection Card (IMIC)",
      	"Post Maintenance (Quality Control)", "Ground Operations",
      	"Flight Operations (in-flight)"
    	]},
    	{ type: "select", id: "fod_level", label: "What level of FOD event are you reporting?", req: true, options: [
          "Foreign Object (FO)", "Foreign object debris (FOD)", "Foreign object damage (FOD)"
    	]}
  	]},
  	{ id: "report", label: "Report", fields: [
    	{ type: "text", id: "title", label: "Title" },
    	{ type: "textarea", id: "report_text", label: "Report Text", req: true },
    	{ type: "textarea", id: "corrective_action", label: "Recommended Corrective / Preventative Action" }
  	]},
  	{ id: "classification", label: "Classification", fields: [
    	{ type: "select", id: "damage_severity", label: "What was the severity of damage?", req: true, options: [
          "Aircraft damage", "Products, Parts and Appliances (PPA) Damage", "Nil Damage (Potential)"
    	]},
    	{ type: "yesno", id: "foc_required", label: "Was a Foreign Object Control (FOC) required?", req: true },
    	{ type: "yesno", id: "foc_performed", label: "Was a Foreign Object Control (FOC) performed?", req: true },
    	{ type: "yesno", id: "foc_notified", label: "Site Foreign Object Control (FOC) Manager notified?", req: true },
    	{ type: "yesno", id: "imic_required", label: "Was an Independent Maintenance Inspection Card (IMIC) required?", req: true },
    	{ type: "yesno", id: "imic_performed", label: "Was an Independent Maintenance Inspection Card (IMIC) performed?", req: true },
    	{ type: "yesno", id: "aircraft_search", label: "Aircraft search completed?", req: true },
    	{ type: "text", id: "amd_ref", label: "Aircraft Maintenance Documentation (AMD) reference" },
    	{ type: "yesno", id: "flown_fo", label: "Was the aircraft flown with Foreign Object?" },
    	{ type: "textarea", id: "flown_fod", label: "Was the aircraft flown with FOD? (provide details)" },
    	{ type: "yesno", id: "preflight_check", label: "Was a FOD check completed during pre-flight?", req: true },
    	{ type: "aircraft_reg", id: "aircraft_reg", label: "Aircraft Registration" }
  	]},
  	{ id: "attachments", label: "Attachments", fields: [
    	{ type: "attachment", id: "attachments", label: "Attachments" }
  	]}
	]
  },
 
  {
	id: "psychological", title: "Psychological",
	cat: "psych", icon: "🧠", confidential: true,
	notice: "CONFIDENTIALITY NOTICE: To ensure the highest level of confidentiality, ALL matters relating to psychological safety are managed via the Openline",
	noticeLink: { url: "https://www.airbusopenline.com/", label: "Please click the link to access the Openline" },
	tabs: []
  }
];
 
// ===================== STATE =====================
const state = { screen: "home", formId: null, tabIndex: 0 };
 
// ===================== HELPERS =====================
function catColor(cat) {
  return { safety: "var(--safety)", maint: "var(--maint)", env: "var(--env)", psych: "var(--psych)" }[cat] || "var(--navy)";
}
function esc(s) {
  if (s === null || s === undefined) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function uid() { return '_' + Math.random().toString(36).substr(2,9); }
 
// ===================== FIELD RENDERER =====================
function renderField(field, fid, catCol) {
  const id = `${fid}-${field.id || uid()}`;
  const req = field.req ? `<span class="req">*</span>` : '';
  const label = field.label ? `<label class="field-label" for="${id}">${esc(field.label)}${req}</label>` : '';
 
  switch(field.type) {
	case "reporter":
  	return `<div class="field-group">
    	<label class="field-label">Reporter</label>
    	<div class="f-readonly"><span class="f-readonly-icon">👤</span> Auto-populated from your profile</div>
  	</div>`;
 
	case "text":
  	return `<div class="field-group">
    	${label}
    	<input type="text" id="${id}" class="f-input" placeholder="Enter ${esc(field.label||'')}..." ${field.req?'required':''}>
  	</div>`;
 
	case "aircraft_reg":
  	return `<div class="field-group">
    	${label}
    	<input type="text" id="${id}" class="f-aircraft-reg" placeholder="e.g. VH-XYZ" maxlength="10">
  	</div>`;
 
	case "textarea":
  	return `<div class="field-group">
    	${label}
    	<textarea id="${id}" class="f-textarea" placeholder="Enter details here..." ${field.req?'required':''}></textarea>
  	</div>`;
 
	case "datetime":
  	return `<div class="field-group">
    	${label}
    	<input type="datetime-local" id="${id}" class="f-input" ${field.req?'required':''}>
  	</div>`;
 
	case "select": {
  	const def = field.defaultVal || '';
  	const opts = (field.options||[]).map(o =>
    	`<option value="${esc(o)}" ${o===def?'selected':''}>${esc(o)}</option>`
  	).join('');
  	return `<div class="field-group">
    	${label}
    	<div class="f-select-wrap">
      	<select id="${id}" class="f-select" ${field.req?'required':''}>
        	<option value="">— Select —</option>
        	${opts}
          </select>
    	</div>
  	</div>`;
	}
 
	case "yesno": {
  	const yl = field.yesLabel || "Yes";
  	const nl = field.noLabel || "No";
  	const grp = uid();
  	return `<div class="field-group">
    	${label}
    	<div class="radio-group">
      	<div class="radio-option yes"><input type="radio" id="${id}-y" name="${grp}" value="yes"><label for="${id}-y">✓ ${esc(yl)}</label></div>
      	<div class="radio-option no"><input type="radio" id="${id}-n" name="${grp}" value="no"><label for="${id}-n">✗ ${esc(nl)}</label></div>
    	</div>
  	</div>`;
	}
 
	case "yesnona": {
  	const grp = uid();
  	const help = field.help ? `<p class="field-help">📋 ${esc(field.help)}</p>` : '';
  	return `<div class="field-group">
    	${label}
    	${help}
    	<div class="radio-group">
      	<div class="radio-option yes"><input type="radio" id="${id}-y" name="${grp}" value="yes"><label for="${id}-y">✓ Yes</label></div>
      	<div class="radio-option no"><input type="radio" id="${id}-n" name="${grp}" value="no"><label for="${id}-n">✗ No</label></div>
      	<div class="radio-option na"><input type="radio" id="${id}-na" name="${grp}" value="na"><label for="${id}-na">— N/A</label></div>
    	</div>
  	</div>`;
	}
 
	case "yesnounknown": {
  	const grp = uid();
  	return `<div class="field-group">
    	${label}
    	<div class="radio-group">
      	<div class="radio-option yes"><input type="radio" id="${id}-y" name="${grp}" value="yes"><label for="${id}-y">✓ Yes</label></div>
      	<div class="radio-option no"><input type="radio" id="${id}-n" name="${grp}" value="no"><label for="${id}-n">✗ No</label></div>
      	<div class="radio-option unknown"><input type="radio" id="${id}-u" name="${grp}" value="unknown"><label for="${id}-u">? Unknown</label></div>
    	</div>
  	</div>`;
	}
 
	case "multiselect": {
  	const boxes = (field.options||[]).map((o, i) => {
    	const mid = `${id}-${i}`;
    	return `<div class="ms-option">
      	<input type="checkbox" id="${mid}" value="${esc(o)}">
      	<label for="${mid}"><span class="ms-check">✓</span>${esc(o)}</label>
    	</div>`;
  	}).join('');
  	return `<div class="field-group">
    	${label}
    	<div class="multiselect-grid">${boxes}</div>
  	</div>`;
	}
 
	case "classification":
  	return `<div class="field-group">
    	${label}
    	<div class="classification-group">
      	<div class="class-option fai"><input type="radio" id="${id}-fai" name="${id}" value="FAI">
        	<label for="${id}-fai">FAI<span class="class-sub">First Aid</span></label></div>
      	<div class="class-option mti"><input type="radio" id="${id}-mti" name="${id}" value="MTI">
        	<label for="${id}-mti">MTI<span class="class-sub">Medical Treatment</span></label></div>
      	<div class="class-option lti"><input type="radio" id="${id}-lti" name="${id}" value="LTI">
        	<label for="${id}-lti">LTI<span class="class-sub">Lost Time</span></label></div>
    	</div>
  	</div>`;
 
	case "attachment":
  	return `<div class="field-group">
    	${label}
    	<label class="attachment-zone" for="${id}">
      	<input type="file" id="${id}" multiple accept="image/*,.pdf,.doc,.docx">
      	<div class="attachment-icon">📎</div>
      	<div class="attachment-label">Tap to attach files</div>
      	<div class="attachment-sub">Photos, PDFs, documents</div>
    	</label>
    	<div class="attachment-files" id="${id}-files"></div>
  	</div>`;
 
	case "signature":
  	return `<div class="field-group">
    	${label}
    	<div class="signature-zone">
      	<div class="sig-icon">✍️</div>
      	<p>Tap to sign</p>
    	</div>
  	</div>`;
 
	case "section_header":
  	return `<div class="section-header"><span class="section-header-label">${esc(field.label)}</span></div>`;
 
	case "notice":
  	return `<div class="notice-banner ${field.kind||'info'}"><p>${esc(field.text)}</p></div>`;
 
	default:
  	return '';
  }
}
 
// ===================== RENDER HOME =====================
function renderHome() {
  const groups = [
	{
  	cat: "safety", label: "Safety, Health & Wellbeing",
  	emoji: "🛡️",
  	forms: FORMS.filter(f => f.cat === "safety")
	},
	{
  	cat: "maint", label: "Maintenance & Quality Management",
  	emoji: "⚙️",
  	forms: FORMS.filter(f => f.cat === "maint")
	},
	{
  	cat: "env", label: "Environmental",
  	emoji: "🌿",
  	forms: FORMS.filter(f => f.cat === "env")
	},
	{
  	cat: "psych", label: "Psychological",
  	emoji: "🧠",
  	forms: FORMS.filter(f => f.cat === "psych")
	}
  ];
 
  const groupsHtml = groups.filter(g => g.forms.length).map(g => `
	<div class="cat-section">
  	<div class="cat-label ${g.cat}">${g.emoji} ${esc(g.label)}</div>
  	<div class="form-cards">
        ${g.forms.map(f => `
      	<button class="form-card ${f.cat}" data-form="${f.id}">
        	<div class="card-icon">${f.icon}</div>
        	<div class="card-text">
          	<div class="card-title">${esc(f.title)}</div>
          	<div class="card-sub">${f.confidential ? '🔒 Confidential' : esc(g.label)}</div>
            </div>
        	<div class="card-arrow">›</div>
          </button>
    	`).join('')}
  	</div>
	</div>
  `).join('');
 
  return `
	<div class="screen">
  	<div class="app-header">
    	<div class="header-titles">
      	<div class="header-title">APAC Safety Reporting</div>
      	<div class="header-sub">Select a report type to begin</div>
    	</div>
    	<div class="airbus-logo">AIRBUS</div>
  	</div>
  	<div class="home-content">
    	<div class="home-intro">
          <p><strong>Report an event, inspection, or observation.</strong> Complete all mandatory fields marked with <span style="color:var(--red);font-weight:700;">*</span>. Your report will be submitted to the relevant safety team.</p>
    	</div>
    	${groupsHtml}
  	</div>
	</div>`;
}
 
// ===================== RENDER FORM =====================
function renderForm() {
  const form = FORMS.find(f => f.id === state.formId);
  if (!form) { state.screen = "home"; render(); return; }
  const col = catColor(form.cat);
 
  // Info-only form (no tabs) — show banner only, no fields or actions
  if (!form.tabs || form.tabs.length === 0) {
	return `
  	<div class="screen" style="--cat-active:${col}">
    	<div class="app-header">
      	<div class="header-left">
        	<button class="back-btn" id="back-btn">‹</button>
        	<div class="header-titles">
          	<div class="header-title">${esc(form.title)}</div>
            </div>
      	</div>
      	<div class="airbus-logo">AIRBUS</div>
    	</div>
    	<div class="form-content" style="padding-top:24px;">
          ${form.notice ? `
        	<div class="notice-banner confidential" style="font-size:14px;line-height:1.7;padding:20px 18px;">
          	<p style="margin-bottom:14px;">${esc(form.notice)}</p>
              ${form.noticeLink ? `<p><a href="${esc(form.noticeLink.url)}" target="_blank" rel="noopener noreferrer"
                style="color:inherit;text-decoration:underline;font-weight:800;font-size:15px;">${esc(form.noticeLink.label)} ↗</a></p>` : ''}
            </div>` : ''}
    	</div>
  	</div>`;
  }
 
  const tab = form.tabs[state.tabIndex];
  const isLast = state.tabIndex === form.tabs.length - 1;
 
  const tabsHtml = form.tabs.map((t, i) => `
	<button class="tab-btn ${i === state.tabIndex ? 'active' : ''}" data-tab="${i}"
  	style="${i === state.tabIndex ? '--cat-active:' + col : ''}">${esc(t.label)}</button>
  `).join('');
 
  const noticeHtml = form.notice ? `
	<div class="notice-banner ${form.confidential ? 'confidential' : 'info'}">
      <p>${esc(form.notice)}</p>
      ${form.noticeLink ? `<p style="margin-top:10px;"><a href="${esc(form.noticeLink.url)}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;font-weight:700;">${esc(form.noticeLink.label)} ↗</a></p>` : ''}
	</div>` : '';
 
  const fieldsHtml = (tab.fields || []).map(f => renderField(f, `${form.id}`, col)).join('');
 
  return `
	<div class="screen" style="--cat-active:${col}">
  	<div class="app-header">
    	<div class="header-left">
      	<button class="back-btn" id="back-btn">‹</button>
      	<div class="header-titles">
        	<div class="header-title">${esc(form.title)}</div>
        	<div class="header-sub">${form.tabs.length > 1 ? `Tab ${state.tabIndex+1} of ${form.tabs.length}` : ''}</div>
      	</div>
    	</div>
    	<div class="airbus-logo">AIRBUS</div>
  	</div>
  	<div class="tab-bar">${tabsHtml}</div>
  	<div class="form-content">
    	${noticeHtml}
    	<div class="form-err-banner" id="err-banner">⚠️ Please fill in all required fields before continuing.</div>
    	${fieldsHtml}
  	</div>
  	<div class="form-actions">
    	${isLast
      	? `<button class="submit-btn" id="submit-btn" style="background:${col}">✔ Submit Report</button>`
      	: `<button class="submit-btn" id="next-btn" style="background:${col}">Next: ${esc(form.tabs[state.tabIndex+1]?.label)} →</button>`
    	}
  	</div>
	</div>`;
}
 
// ===================== RENDER SUCCESS =====================
function renderSuccess(formTitle) {
  const refNum = 'APS-' + Date.now().toString(36).toUpperCase().slice(-8);
  return `
	<div class="screen">
  	<div class="app-header">
    	<div class="header-titles">
      	<div class="header-title">Report Submitted</div>
    	</div>
    	<div class="airbus-logo">AIRBUS</div>
  	</div>
  	<div class="success-screen">
    	<div class="success-icon">✅</div>
    	<div class="success-title">Report Submitted</div>
    	<div class="success-sub">Your ${esc(formTitle)} report has been submitted to the safety team for review.</div>
    	<div class="success-id">Reference: <span>${refNum}</span></div>
    	<button class="btn-home" id="home-btn">Back to Home</button>
  	</div>
	</div>`;
}
 
// ===================== RENDER =====================
function render() {
  const app = document.getElementById('app');
  if (state.screen === "home") {
	app.innerHTML = renderHome();
  } else if (state.screen === "form") {
	app.innerHTML = renderForm();
	// Set --cat-active CSS var for the tab bar active state
	const form = FORMS.find(f => f.id === state.formId);
	if (form) {
      document.querySelectorAll('.tab-btn.active').forEach(btn => {
        btn.style.cssText = `color:${catColor(form.cat)};border-bottom-color:${catColor(form.cat)};`;
  	});
	}
	// Wire attachment inputs
    document.querySelectorAll('input[type="file"]').forEach(inp => {
      inp.addEventListener('change', function() {
    	const filesDiv = document.getElementById(this.id + '-files');
    	if (!filesDiv) return;
        filesDiv.innerHTML = Array.from(this.files).map(f =>
      	`<div class="attachment-file">📄 <span>${esc(f.name)}</span></div>`
    	).join('');
  	});
	});
  } else if (state.screen === "success") {
	const form = FORMS.find(f => f.id === state.formId);
	app.innerHTML = renderSuccess(form ? form.title : "");
  }
  attachListeners();
}
 
// ===================== EVENT LISTENERS =====================
function attachListeners() {
  // Home: card clicks
  document.querySelectorAll('.form-card[data-form]').forEach(card => {
    card.addEventListener('click', () => {
  	state.formId = card.dataset.form;
  	state.tabIndex = 0;
  	state.screen = "form";
  	render();
      window.scrollTo(0, 0);
	});
  });
 
  // Form: back button
  const backBtn = document.getElementById('back-btn');
  if (backBtn) backBtn.addEventListener('click', () => {
	if (state.tabIndex > 0) {
      state.tabIndex--;
  	render();
      window.scrollTo(0, 0);
	} else {
  	state.screen = "home";
  	state.formId = null;
  	state.tabIndex = 0;
  	render();
      window.scrollTo(0, 0);
	}
  });
 
  // Form: tab bar clicks
  document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
  	state.tabIndex = parseInt(btn.dataset.tab);
  	render();
      window.scrollTo(0, 0);
	});
  });
 
  // Form: next button
  const nextBtn = document.getElementById('next-btn');
  if (nextBtn) nextBtn.addEventListener('click', () => {
	state.tabIndex++;
	render();
	window.scrollTo(0, 0);
  });
 
  // Form: submit button
  const submitBtn = document.getElementById('submit-btn');
  if (submitBtn) submitBtn.addEventListener('click', () => {
	const reqs = document.querySelectorAll('[required]');
	let hasErr = false;
	reqs.forEach(el => {
  	if (!el.value.trim()) {
        el.classList.add('invalid');
    	hasErr = true;
  	} else {
        el.classList.remove('invalid');
  	}
	});
	if (hasErr) {
  	const banner = document.getElementById('err-banner');
  	if (banner) { banner.classList.add('show'); banner.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  	return;
	}
	state.screen = "success";
	render();
	window.scrollTo(0, 0);
  });
 
  // Success: home button
  const homeBtn = document.getElementById('home-btn');
  if (homeBtn) homeBtn.addEventListener('click', () => {
	state.screen = "home";
	state.formId = null;
	state.tabIndex = 0;
	render();
	window.scrollTo(0, 0);
  });
 
  // Clear invalid state on input
  document.querySelectorAll('.f-input, .f-select, .f-textarea').forEach(el => {
    el.addEventListener('input', function() {
  	if (this.value.trim()) this.classList.remove('invalid');
	});
  });
}
 
// ===================== INIT =====================
render();
