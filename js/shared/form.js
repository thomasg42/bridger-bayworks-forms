// THE LIABILITY FORM. This file is the only place the wording lives. The customer page, Max's portal,
// the Worker and the PDF all read it from here.
//
// Copied word for word from Max's own PDF, "Liability waiver" (6 pages, supplied by Thomas 2026-12-27).
// Only `adult` and `consent` are ours: they are the two boxes that make an electronic signature work.
//
// approved: false = practice mode. The page shows a "practice copy" banner and every signature is marked
// PRACTICE. Set to true 2026-12-27: Thomas reported that Max is insured and "it is all good to go".
// Any wording change needs a new version. Old signed records keep the exact wording they were signed with.
//
// An item is a paragraph, { b: 'bold paragraph' } or { list: ['bullet', ...] }.

export const FORM = {
  version: '2026-12-27.2',
  approved: true,
  title: 'Customer Liability Waiver, Assumption of Risk, Release & Vehicle Damage Agreement',
  shop: 'Bridger Bayworks DIY Garage LLC',
  address: '201 S Weaver St, Building A, Belgrade, MT 59714',
  notice: 'PLEASE READ CAREFULLY. THIS AGREEMENT AFFECTS YOUR LEGAL RIGHTS.',
  intro: 'In consideration for being permitted to enter, use, rent, or otherwise access the premises, service bays, automotive equipment, tools, vehicle lifts, work areas, and related facilities of Bridger Bayworks DIY Garage LLC (“Bridger Bayworks” or the “Facility”), I voluntarily agree to the following:',
  sections: [
    { title: 'SELF-SERVICE FACILITY', items: [
      'I understand that Bridger Bayworks provides access to automotive workspace, equipment, and tools for customers performing work on their own vehicles.',
      { b: 'I understand that Bridger Bayworks is not performing, supervising, inspecting, certifying, or guaranteeing my automotive repairs unless a separate written agreement expressly states otherwise.' },
      'I remain solely responsible for determining whether I possess the knowledge, experience, physical ability, tools, procedures, specifications, and information necessary to safely perform any work I choose to undertake.',
      'I understand that the availability of equipment, tools, instructions, safety information, or assistance from Bridger Bayworks does not constitute certification that I am qualified to perform a repair.',
    ] },
    { title: 'ACKNOWLEDGMENT AND ASSUMPTION OF RISK', items: [
      'I understand that automotive repair and maintenance activities involve serious risks, including risks that cannot be completely eliminated even when reasonable safety precautions are followed.',
      'These risks include, but are not limited to:',
      { list: [
        'vehicles falling, shifting, rolling, or moving unexpectedly;',
        'improper lifting or support of a vehicle;',
        'failure or misuse of lifts, jacks, jack stands, tools, equipment, or vehicle components;',
        'falling objects or vehicle components;',
        'cuts, punctures, burns, crushing injuries, eye injuries, fractures, and other bodily injuries;',
        'electrical shock, including high-voltage vehicle systems;',
        'batteries, electrical systems, pressurized systems, springs, suspension components, and stored mechanical energy;',
        'hot engines, exhaust systems, fluids, and components;',
        'gasoline, diesel fuel, oil, coolant, brake fluid, refrigerants, solvents, chemicals, fumes, and other hazardous substances;',
        'fire, explosion, smoke, and chemical exposure;',
        'slips, trips, and falls;',
        'moving vehicles, machinery, rotating components, and power tools;',
        'defective, worn, improperly installed, modified, or previously damaged vehicle components;',
        'actions or mistakes of myself or other persons within the Facility;',
        'property damage;',
        'serious bodily injury;',
        'permanent disability; and',
        'death.',
      ] },
      { b: 'I voluntarily choose to participate in these activities with full knowledge that they may result in SERIOUS INJURY, DEATH, OR PROPERTY DAMAGE.' },
      { b: 'I KNOWINGLY AND VOLUNTARILY ASSUME THE RISKS INHERENT IN PERFORMING AUTOMOTIVE WORK AND USING AN AUTOMOTIVE WORKSPACE, INCLUDING KNOWN AND UNKNOWN RISKS THAT ARE REASONABLY ASSOCIATED WITH THESE ACTIVITIES.' },
    ] },
    { title: 'CUSTOMER RESPONSIBILITY FOR VEHICLE', items: [
      { b: 'I understand and agree that I AM RESPONSIBLE FOR MY VEHICLE AND FOR THE WORK PERFORMED ON MY VEHICLE.' },
      'I am responsible for confirming that:',
      { list: [
        'repairs are performed correctly;',
        'fasteners are properly installed and torqued;',
        'wheels, brakes, steering, suspension, drivetrain, and safety-critical components are properly assembled;',
        'fluids are properly filled;',
        'leaks are corrected;',
        'tools and loose components are removed;',
        'the vehicle is safe to start, move, lower, and operate; and',
        'the vehicle is roadworthy before leaving the Facility.',
      ] },
      'Bridger Bayworks does not certify, inspect, warrant, or guarantee the quality, completeness, roadworthiness, or safety of customer-performed repairs.',
      { b: 'I ACCEPT RESPONSIBILITY FOR DAMAGE TO MY VEHICLE RESULTING FROM MY REPAIR WORK, MY ACTIONS OR OMISSIONS, MY FAILURE TO FOLLOW INSTRUCTIONS OR FACILITY RULES, IMPROPER REPAIR PROCEDURES, IMPROPER USE OF EQUIPMENT, PREEXISTING VEHICLE CONDITIONS, DEFECTIVE COMPONENTS, OR THE ACTIONS OF PERSONS I ALLOW TO WORK ON OR AROUND MY VEHICLE.' },
    ] },
    { title: 'VEHICLE AND PROPERTY DAMAGE', items: [
      'I understand that working on, moving, lifting, supporting, disassembling, repairing, or modifying a vehicle creates a risk of damage to the vehicle and other property.',
      'To the fullest extent permitted by Montana law, I voluntarily assume the risk of loss or damage arising from the automotive work I perform and from conditions inherent in my vehicle.',
      'This includes, without limitation, damage resulting from:',
      { list: [
        'improperly performed repairs;',
        'improper disassembly or assembly;',
        'incorrect installation;',
        'stripped, seized, rusted, broken, or damaged fasteners or components;',
        'hidden or preexisting defects;',
        'aftermarket modifications;',
        'corrosion;',
        'structural weakness;',
        'improper weight distribution;',
        'customer-selected lifting or support locations;',
        'failure to follow manufacturer procedures;',
        'customer misuse of tools or equipment; and',
        "actions of the Customer or Customer's guests or assistants.",
      ] },
      'I understand that Bridger Bayworks does not insure my vehicle or personal property against damage caused by me, my guests, my assistants, preexisting conditions, or the repair activities I elect to perform.',
    ] },
    { title: 'RELEASE AND WAIVER', items: [
      { b: 'TO THE FULLEST EXTENT PERMITTED BY APPLICABLE MONTANA LAW, I release and discharge Bridger Bayworks DIY Garage LLC and its owners, members, managers, agents, representatives, employees, landlords, and affiliated persons or entities ("Released Parties") from claims for bodily injury, disability, death, or property damage arising from risks I voluntarily assume under this Agreement, my actions or omissions, repair work, misuse of tools or equipment, conditions of my vehicle, Facility rule violations, or actions of my guests or assistants.' },
      'Nothing in this Agreement is intended to waive or eliminate liability that cannot lawfully be waived under Montana law.',
      'If any portion of this Release is determined to be unenforceable, the remaining provisions of this Agreement remain in effect to the maximum extent permitted by law.',
    ] },
    { title: 'CUSTOMER INDEMNIFICATION AND HOLD HARMLESS', items: [
      { b: 'To the fullest extent permitted by law, I agree to INDEMNIFY, DEFEND, AND HOLD HARMLESS the Released Parties from claims, damages, losses, liabilities, costs, or reasonable attorney fees arising from or related to:' },
      { list: [
        'my actions or omissions;',
        'work performed by me;',
        'my violation of Facility rules;',
        'my misuse of tools or equipment;',
        "damage caused by me to the Facility, equipment, another person's vehicle, or other property;",
        'actions of any guest, assistant, or other person I bring into or permit to participate in my work; or',
        'a third-party claim arising from repairs, modifications, or work performed by me at the Facility.',
      ] },
      'This provision is intended to allocate responsibility for losses caused by the Customer or persons for whom the Customer is responsible and is not intended to require the Customer to indemnify a Released Party for conduct for which indemnification is prohibited by Montana law.',
    ] },
    { title: 'RESPONSIBILITY FOR DAMAGE TO FACILITY AND EQUIPMENT', items: [
      'I agree that I am financially responsible for damage I or persons accompanying me cause to:',
      { list: ['tools;', 'automotive lifts;', 'jacks or support equipment;', 'diagnostic equipment;', 'shop equipment;', 'the building;', 'doors;', 'floors;', 'fixtures; or', 'property belonging to Bridger Bayworks or another person.'] },
      'Normal wear and tear is excluded.',
      'I authorize Bridger Bayworks to seek reimbursement for the reasonable cost of repair or replacement of property damaged through my misuse, negligence, intentional conduct, or violation of Facility rules.',
    ] },
    { title: 'SAFETY RULES AND EQUIPMENT USE', items: [
      'I agree to comply with all posted Facility rules, safety procedures, warnings, instructions, and equipment restrictions.',
      'I will not use equipment that I do not understand how to operate safely.',
      'I will immediately stop work and notify Bridger Bayworks if I observe:',
      { list: ['damaged equipment;', 'unsafe conditions;', 'leaking fuel;', 'fire;', 'structural instability;', 'an improperly supported vehicle; or', 'any other condition that may present an immediate danger.'] },
      'I understand that Bridger Bayworks may stop any activity or require me to leave the Facility if management reasonably determines that my conduct presents a safety hazard.',
      'I will not operate or manipulate a vehicle lift except as expressly permitted by Bridger Bayworks and in accordance with Facility procedures.',
    ] },
    { title: 'NO WARRANTY OR GUARANTEE', items: [
      'I understand that access to the Facility, equipment, tools, or general information is not a warranty or guarantee regarding:',
      { list: [
        'my repair;',
        'my mechanical ability;',
        'the condition of my vehicle;',
        'the suitability of any repair procedure;',
        'the suitability of any replacement component;',
        'the safety or roadworthiness of my vehicle following my work; or',
        'the outcome of any diagnosis, repair, modification, or maintenance activity.',
      ] },
      { b: 'THE CUSTOMER HAS FINAL RESPONSIBILITY FOR DETERMINING WHETHER THE VEHICLE IS SAFE TO OPERATE BEFORE THE VEHICLE LEAVES THE FACILITY.' },
    ] },
    { title: 'CUSTOMER REPRESENTATIONS', items: [
      'I represent that:',
      { list: [
        'I am legally authorized to possess and perform work on the vehicle identified above.',
        'I have disclosed any known condition that could create an unusual danger to persons or property.',
        'I will not knowingly perform an activity prohibited by Bridger Bayworks.',
        'I will follow reasonable safety instructions.',
        'I will not permit unauthorized persons to operate Facility equipment.',
        'I am not under the influence of alcohol, illegal drugs, or any substance that materially impairs my ability to safely perform automotive work.',
        'I will immediately report any accident, injury, equipment damage, vehicle damage, or unsafe condition to Bridger Bayworks.',
      ] },
    ] },
    { title: "CUSTOMER'S GUESTS AND ASSISTANTS", items: [
      'I understand that I am responsible for ensuring that any person assisting me complies with Facility rules.',
      'Bridger Bayworks may require every participant to separately execute a waiver before participating in automotive work or entering designated work areas.',
      'I agree that I am responsible for damage caused by guests or assistants participating with me to the extent permitted by law.',
    ] },
    { title: 'EMERGENCY RESPONSE', items: [
      'If I am injured or become incapacitated, I authorize Bridger Bayworks to contact emergency services when Facility personnel reasonably believe emergency assistance may be necessary.',
      'I understand that Bridger Bayworks does not provide medical services and makes no representation regarding the availability or response time of emergency personnel.',
    ] },
    { title: 'SEVERABILITY', items: [
      'If any provision of this Agreement is determined by a court to be invalid or unenforceable, that provision will be limited or severed to the minimum extent necessary, and the remaining provisions will continue in effect to the fullest extent permitted by law.',
    ] },
    { title: 'MONTANA LAW', items: [
      'This Agreement will be interpreted under the laws of the State of Montana.',
      'Any provision of this Agreement that conflicts with controlling Montana law will be interpreted or limited to the maximum extent permitted by law rather than invalidating the remainder of the Agreement.',
    ] },
    { title: 'ENTIRE AGREEMENT', items: [
      "This Agreement, together with applicable written Facility safety rules incorporated by reference, represents the Customer's acknowledgment and assumption of the risks addressed herein.",
      'No verbal statement by another person modifies this Agreement unless Bridger Bayworks agrees to the modification in writing.',
    ] },
    { title: 'NO GARAGEKEEPERS OR CUSTOMER VEHICLE PHYSICAL-DAMAGE INSURANCE', items: [
      { b: "Customer acknowledges and understands that Bridger Bayworks DIY Garage LLC does not provide insurance intended to insure Customer's vehicle against physical damage, theft, vandalism, fire, collision, or other loss merely because the vehicle is located at the Facility." },
      "Bridger Bayworks does not represent that Customer's vehicle or personal property is insured by Bridger Bayworks.",
      "Customer is solely responsible for determining whether to maintain comprehensive, collision, or other physical-damage insurance covering Customer's vehicle and property.",
      'Nothing in this provision is intended to eliminate responsibility that may not lawfully be waived under Montana law.',
    ] },
    { title: 'CUSTOMER RETAINS POSSESSION AND CONTROL OF VEHICLE', items: [
      { b: "Except when specifically necessary to carry out an authorized Facility safety procedure, Customer retains possession, custody, and control of Customer's vehicle and vehicle keys while using the Facility." },
      "Bridger Bayworks does not accept Customer's vehicle for:",
      { list: ['repair;', 'servicing by Bridger Bayworks;', 'storage;', 'parking for safekeeping;', 'transportation;', 'delivery;', 'road testing; or', 'general custody or possession.'] },
      'The Facility is providing Customer with temporary access to workspace and equipment. The parties do not intend the use of a service bay to constitute delivery of the vehicle into the custody of Bridger Bayworks or the creation of a bailment relationship.',
      'Operation of fixed Facility equipment or lift controls by Bridger Bayworks solely as a safety measure does not constitute an agreement by Bridger Bayworks to repair, service, store, or take general possession of the vehicle.',
    ] },
    { title: 'VEHICLES MAY NOT BE LEFT UNATTENDED OR STORED', items: [
      "Unless Bridger Bayworks expressly agrees otherwise in a separate written agreement, Customer must remain responsible for the vehicle while using the Facility and must remove the vehicle and Customer's property when the authorized bay-rental period ends.",
      { b: 'NO OVERNIGHT VEHICLE STORAGE IS PROVIDED.' },
      'Leaving a vehicle or personal property at the Facility without authorization does not constitute acceptance of that vehicle or property by Bridger Bayworks for storage or safekeeping.',
    ] },
    { title: 'CUSTOMER VEHICLE INSURANCE', items: [
      "Customer understands that damage to Customer's own vehicle may need to be addressed through Customer's own automobile insurance or personally by Customer depending upon the circumstances and the terms of any applicable insurance policy.",
      'Customer is responsible for maintaining whatever comprehensive, collision, uninsured motorist, property, or other automobile coverage Customer considers appropriate.',
      "Bridger Bayworks makes no representation regarding whether Customer's automobile insurer will provide coverage for damage occurring while Customer performs work at the Facility.",
    ] },
    { title: 'PERSONAL PROPERTY INSIDE VEHICLES', items: [
      "Customer remains solely responsible for tools, electronics, parts, personal belongings, and other property brought onto the premises or left inside Customer's vehicle.",
      'Bridger Bayworks does not accept personal property for safekeeping and does not assume custody of personal belongings merely because those belongings are located on Facility premises.',
      'Customer is encouraged to remove valuables from the vehicle before beginning work.',
    ] },
    { title: 'DAMAGE DISCOVERY AND REPORTING', items: [
      'Customer agrees to inspect the vehicle before beginning work and again before leaving the Facility.',
      'Any alleged damage, equipment incident, vehicle movement, contact, or other occurrence that Customer believes took place at the Facility must be reported to Bridger Bayworks as soon as reasonably practicable after discovery.',
      'Customer agrees to reasonably cooperate in documenting the circumstances surrounding any claimed loss, including identifying the work being performed, equipment being used, persons involved, and any available photographs or video.',
      'Nothing in this section eliminates any legal right or obligation that cannot lawfully be altered by agreement.',
    ] },
  ],
  closing: { title: 'CUSTOMER ACKNOWLEDGMENT AND SIGNATURE', items: [
    { b: 'I ACKNOWLEDGE THAT AUTOMOTIVE REPAIR ACTIVITIES CAN CAUSE SERIOUS INJURY, DEATH, AND SIGNIFICANT PROPERTY DAMAGE.' },
    { b: 'I UNDERSTAND THAT I AM PERFORMING WORK ON MY VEHICLE AT MY OWN RISK AND THAT I AM RESPONSIBLE FOR THE WORK I PERFORM AND FOR DAMAGE CAUSED BY MY ACTIONS.' },
    { b: 'I UNDERSTAND THAT BRIDGER BAYWORKS DOES NOT PROVIDE GARAGEKEEPERS OR CUSTOMER-VEHICLE PHYSICAL-DAMAGE INSURANCE FOR MY VEHICLE.' },
    { b: 'I HAVE READ THIS AGREEMENT BEFORE SIGNING IT. I UNDERSTAND ITS TERMS, HAVE HAD THE OPPORTUNITY TO ASK QUESTIONS, AND SIGN IT VOLUNTARILY.' },
  ] },
  adult: 'I am 18 or older.',
  consent: 'I read this agreement, I agree to it, and I agree to sign it electronically. My drawn or typed signature is my signature.',
};

// Exactly what a customer agreed to. The fingerprint of this is stored with every signature.
export const formSnapshot = (form = FORM) => { const { approved, ...wording } = form; return wording; };
