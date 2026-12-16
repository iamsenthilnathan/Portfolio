// Senthil Nathan Case Studies Data
var CASES_DATA = {
  amends: {
    "title": "Amends.",
    "leadQuestion": "If I buy this today, what's left until payday?",
    "subtitle": "You have ₹12,000 left and 12 days until payday. A ₹3,000 pair of shoes fits comfortably within that amount. Until you realise it brings your daily spending money down from ₹1,000 to ₹750.\n\nWould you still buy it?\n\nAmends is an Android personal finance app. I designed the purchase simulator and planner around that moment of hesitation.",
    "img": "images/projects/amends/hero-showcase.webp",
    "nextCase": "heroh",
    "metaLabels": {
      "role": "My Role",
      "team": "Collaborator",
      "timeline": "Focus",
      "category": "Status"
    },
    "meta": {
      "role": "Product design, systems architecture & AI-assisted development",
      "team": "Kavin Prasath, Product Designer",
      "timeline": "Spending decisions, financial logic & transaction accuracy",
      "category": "Android closed testing"
    },
    "sections": [
      {
        "railLabel": "HOME ENTRY",
        "shortTitle": "Before the money leaves your account.",
        "text": [
          "Amends began as an expense tracker. It could tell someone where their money went and how much they had left. But the moment they switched to a shopping app, they were back to doing the maths themselves.",
          "I saw an opportunity to move Amends beyond passive expense tracking. I introduced the purchase simulator so people could understand the consequences of a purchase before making it.",
          "The first decision was where it belonged."
        ],
        "table": {
          "headers": [
            "Approach",
            "My reasoning"
          ],
          "rows": [
            [
              "Separate calculator",
              "People would have to remember it existed and go looking for it."
            ],
            [
              "Inside the transaction menu",
              "Trying a purchase could feel like recording one."
            ],
            [
              "Beneath available spend",
              "The number someone was about to change was already in front of them."
            ]
          ],
          "prose": true
        },
        "photo": [
          "home-crop.jpg",
          "Simulate an expense directly beneath available spend on Home"
        ],
        "closing": [
          "I kept the simulator in a bottom sheet so people could explore a purchase without losing the context of Home."
        ]
      },
      {
        "railLabel": "HOME MATH",
        "shortTitle": "Your bank balance isn't your spending money.",
        "text": [
          "Rent is due next week. An EMI goes out tomorrow. You've set aside ₹2,000 towards a goal. All three amounts might still be sitting in your bank account.",
          "I designed the safe-to-spend hierarchy to account for those commitments before calculating someone's daily allowance."
        ],
        "table": {
          "headers": [
            "Calculation",
            "What's included"
          ],
          "rows": [
            [
              "Income",
              "Monthly take-home pay and additional income"
            ],
            [
              "Less commitments",
              "Confirmed bills and recurring payments"
            ],
            [
              "Less planned payments",
              "Debt repayments and savings contributions"
            ],
            [
              "Less spending",
              "Everyday expenses already recorded"
            ],
            [
              "Available spend",
              "Money remaining until payday"
            ]
          ],
          "prose": true
        },
        "closing": [
          {
            "heading": "A month isn't always a month."
          },
          "A 28-day mobile recharge renews 13 times in 364 days. Treating it as a monthly bill misses nearly an entire recharge over the year.",
          "I introduced custom recurring frequencies with 28-, 56- and 84-day presets that automatically calculate the next due date."
        ]
      },
      {
        "railLabel": "ZERO FRICTION",
        "shortTitle": "The first thing you should do is type a number.",
        "text": [
          "An earlier version of my simulator had guide cards, smaller input fields and an upfront merchant field. Someone who hadn't even decided to make a purchase was already being asked to describe it.",
          "I removed the unnecessary steps and made the amount itself editable."
        ],
        "photo": [
          "amends-simulator.jpg",
          "Purchase simulator showing the editable amount and payment options"
        ],
        "table": {
          "headers": [
            "Earlier interaction",
            "What I changed"
          ],
          "rows": [
            [
              "Separate amount input",
              "Tap anywhere on the amount card to start typing."
            ],
            [
              "Merchant requested upfront",
              "Add a merchant when checking exact cashback."
            ],
            [
              "Multiple decisions on entry",
              "Reveal categories and rewards after entering an amount."
            ],
            [
              "Uncertainty about recording",
              "Closing the simulator leaves spending history untouched."
            ]
          ],
          "prose": true
        },
        "closing": [
          "Kavin developed the on-device credit card recommendation engine. I designed how it fitted into the simulator, keeping the financial impact visible first and placing the optional merchant input within the recommendation block.",
          "The person could decide whether to buy something before deciding which card to use."
        ]
      },
      {
        "railLabel": "TWO NUMBERS",
        "shortTitle": "₹9,000 left. ₹750 a day.",
        "text": [
          "Both numbers describe the same purchase. They answer different questions.",
          "I kept them visible together so someone could understand the immediate cost and what it meant for the rest of their month."
        ],
        "table": {
          "headers": [
            "",
            "Before purchase",
            "After ₹3,000"
          ],
          "rows": [
            [
              "Available for 12 days",
              "₹12,000",
              "₹9,000"
            ],
            [
              "Available per day",
              "₹1,000",
              "₹750"
            ],
            [
              "Change in daily spending money",
              "",
              "−25%"
            ]
          ],
          "prose": true
        },
        "closing": [
          "₹9,000 might still sound comfortable. Having ₹250 less to spend every day might change your mind."
        ]
      },
      {
        "railLabel": "FINANCIAL FEEDBACK",
        "shortTitle": "A purchase can fit and still leave you stretched.",
        "text": [
          "Someone could afford a purchase on paper and still struggle through the remaining days of the month.",
          "I defined a caution threshold for purchases that reduce daily spending money by more than 25%, alongside a separate warning for purchases that exceed available funds."
        ],
        "table": {
          "headers": [
            "State",
            "Behaviour"
          ],
          "rows": [
            [
              "Neutral grey",
              "Waiting for an amount."
            ],
            [
              "Sage green",
              "Purchase remains within the spending threshold."
            ],
            [
              "Warm amber",
              "Daily spending money drops by more than 25%."
            ],
            [
              "Soft red",
              "Purchase exceeds available funds. The exact shortfall is shown."
            ]
          ],
          "prose": true
        },
        "closing": [
          "Initially, warnings appeared in a separate card beneath the amount. The sheet kept changing height as someone typed.",
          "I brought the feedback into the amount card itself. Its surface colour and supporting message change with the amount, keeping the layout stable throughout the interaction."
        ]
      },
      {
        "railLabel": "PURCHASE PLANNER",
        "shortTitle": "Okay, maybe not today. When?",
        "text": [
          "Someone pricing a ₹25,000 phone might still want it after seeing a shortfall. Ending the interaction with a warning left the most useful question unanswered.",
          "I introduced the purchase planner as an extension of the simulator, giving people a way to explore when they could afford something and what they'd need to change along the way."
        ],
        "examples": [
          [
            "screen-simulate.png",
            "₹25,000 · Purchase shortfall"
          ],
          [
            "screen-plan-unrealistic.png",
            "₹30,000 · One month"
          ],
          [
            "screen-plan-realistic.png",
            "₹20,000 · Three months"
          ]
        ],
        "subheading": "Finding a timeline that works.",
        "intro": "I designed the planner around three decisions.",
        "table": {
          "headers": [
            "Interaction",
            "What it helps someone understand"
          ],
          "rows": [
            [
              "Timeline − / +",
              "How changing the saving period affects the monthly contribution."
            ],
            [
              "Monthly lock-in",
              "How much they need to set aside each month."
            ],
            [
              "Daily safe pace",
              "How much remains available for everyday spending."
            ]
          ],
          "prose": true
        },
        "closing": [
          "I also designed warning states for plans that consume too much of someone's remaining spending money.",
          {
            "heading": "Where could that money come from?"
          },
          "I designed a breakdown that surfaces the two highest discretionary spending categories from the previous 30 days and shows how much a 20% reduction in each could free up.",
          "That gives someone a starting point grounded in their own spending habits."
        ]
      },
      {
        "railLabel": "THE ₹999 BILL",
        "shortTitle": "One payment. Two ways to record it.",
        "text": [
          "You pay your ₹999 broadband bill and tap Mark as paid. Two hours later, your bank sends a debit SMS for ₹999.",
          "If Amends records both, you've just lost another ₹999 from your available spend without spending it.",
          "I identified this edge case while working through how manually recorded payments should interact with automatic transaction detection. I defined the matching rules for delayed notifications, duplicate deductions and unrelated transactions of identical amounts."
        ],
        "table": {
          "headers": [
            "Scenario",
            "Expected behaviour"
          ],
          "rows": [
            [
              "₹999 Airtel debit arrives within 24 hours of marking the bill paid.",
              "One payment. The SMS updates the existing record."
            ],
            [
              "₹999 Swiggy debit arrives on the same day.",
              "Two expenses. The food order remains separate."
            ],
            [
              "The person taps Dismiss.",
              "No deduction. The reminder disappears for the day."
            ]
          ],
          "prose": true
        },
        "cropScreen": "images/projects/amends/due-banner-crop.png",
        "caption": "The ₹999 broadband reminder with Dismiss and Mark as paid.",
        "closing": [
          "I placed Dismiss on the left and anchored Mark as paid to the right. One action hides a reminder. The other changes someone's financial record. I wanted that distinction to be clear before they tapped."
        ]
      },
      {
        "railLabel": "BUILDING ON ANDROID",
        "shortTitle": "The keyboard changed the design.",
        "text": [
          "Kavin and I used AI-assisted development to build and iterate on Amends in React Native and Kotlin. Testing on physical Android devices exposed interactions that were easy to overlook in Figma."
        ],
        "table": {
          "headers": [
            "What I found",
            "What I fixed"
          ],
          "rows": [
            [
              "The keyboard obscured active input fields.",
              "Made the form scroll the active field into view."
            ],
            [
              "Moving between fields required repeated taps.",
              "Connected the keyboard's Next action to the following field."
            ],
            [
              "The simulator required a precise tap to begin typing.",
              "Made the entire amount card activate the numeric input."
            ]
          ],
          "prose": true
        },
        "closing": [
          "A screen that looked finished in Figma still had work left once I was using it with one hand and a keyboard covering half the display."
        ]
      },
      {
        "railLabel": "EVIDENCE",
        "shortTitle": "What we verified.",
        "text": [
          "Amends reached Android closed testing. Kavin and I tested the financial logic, transaction handling and interactions across the build."
        ],
        "table": {
          "headers": [
            "53",
            "70"
          ],
          "rows": [
            [
              "QA checks passed",
              "SMS parser tests"
            ],
            [
              "Covered duplicate payment alerts, time-window boundaries and reward calculations.",
              "Sample bank messages were processed through both TypeScript and Kotlin parsers to check that their results matched."
            ]
          ],
          "prose": true
        },
        "closing": [
          "These checks helped us verify how the product behaved. Whether people understood what it was telling them remained a separate question."
        ]
      },
      {
        "railLabel": "WHAT COMES NEXT",
        "shortTitle": "Would someone understand it without me there?",
        "text": [
          "Building Amends changed what I considered a finished design. A recharge renewing four weeks later, a bank message arriving two hours late, or a keyboard covering a button could undo an otherwise straightforward experience.",
          "For the next round of testing, I'd return to the ₹3,000 pair of shoes. I'd let someone try the simulator without explaining how it works, then ask two questions."
        ],
        "closing": [
          {
            "heading": "01. What does ₹750 a day mean to you?"
          },
          "If someone interprets it as their bank balance, I'd revisit how Home distinguishes available spend from daily spending money.",
          {
            "heading": "02. If you close this now, what will appear in your spending history?"
          },
          "If someone expects the ₹3,000 purchase to have been recorded, I'd revisit the simulator's language and exit feedback.",
          "I want to know whether someone can make a spending decision with Amends, close it, and walk away knowing exactly what changed."
        ]
      }
    ]
  },
  heroh: {
    title: "Heroh.",
    leadQuestion: "A parent booked the ride. Did the child board?",
    subtitle: "At 8:05, Maya is the next pickup. Heroh knows her stop, her place on the route, and that her parent booked the ride. The driver is the person who can confirm she got on board. I redesigned ZeroMoblt's school transport driver app around that distinction. A routine pickup takes one slide. If a child is absent, the driver's next action depends on whether the parent has already reported it or the driver is discovering it at the stop.",
    img: "images/projects/heroh/heroh-hero.jpg",
    heroBg: "#18191a",
    heroAlt: "Three-screen showcase of the redesigned Heroh driver app displaying completed trip details, pre-departure route overview, and live service diagnostics",
    heroCaption: "The redesigned driver app spans pre-departure route overview, completed trip details, and live service diagnostics.",
    nextCase: "otime",
    metaLabels: { role: "My Role", team: "Scope", timeline: "Timeline", category: "Status" },
    meta: {
      role: "Product Designer at ZeroMoblt",
      team: "Driver app redesign",
      timeline: "First version in two days, with production planned two weeks out",
      category: "Design handoff, April 2026"
    },
    sections: [
      {
        title: "01 · Every pickup started with a list",
        shortTitle: "Every pickup started with a list",
        railLabel: "PROBLEM",
        text: [
          "In the original flow, the instruction above the student list read 'Mark all present and absent before proceeding.' Each row had a Present and an Absent control. After marking attendance, the driver still had to slide to confirm pickups for the stop.",
          "I started with the moment one child boards. The driver knows what just happened. How much should they have to do to record it?"
        ],
        screens: [
          { src: "images/projects/heroh/Heroh-12.png", alt: "Original trip route screen showing the list of stops and navigation bar" },
          { src: "images/projects/heroh/Heroh-13.png", alt: "Original student attendance screen prompting the driver to mark all present and absent before proceeding" },
          { src: "images/projects/heroh/Heroh-14.png", alt: "Original trip attendance list with Present and Absent toggles above the generic Slide to confirm pickups control" }
        ],
        caption: "The driver marked individual attendance states before confirming pickups for the stop."
      },
      {
        title: "02 · Two days, two weeks out from production",
        shortTitle: "Two days, two weeks out",
        railLabel: "SCOPE",
        text: [
          "When the PM asked me to align Heroh with Zero, the parent app, engineering was already rebuilding the backend. Production was planned for two weeks later. I completed the first version in two days, working within the existing trip flow and using information already available from the route and parent bookings.",
          "One question helped me decide where to spend those two days. By the time the vehicle reaches a stop, what does Heroh already know, and what can only the driver confirm?"
        ]
      },
      {
        title: "03 · Who's at the next stop?",
        shortTitle: "Who's at the next stop?",
        railLabel: "PROGRESSION",
        text: [
          "Before departure, the driver needs to understand the whole trip. I kept the route endpoints, four stops, and five expected students together in the overview. Once the trip began, a more immediate question took over. Who was the driver about to collect?",
          "The original header showed a truncated route name. I replaced it with the upcoming student's name and highlighted their stop in the timeline. Approaching Maya, the driver could see that Aarav and Shivani had already been picked up and that Sam and Arora came next. By the time the driver reached Maya's stop, her name was already on the confirmation control."
        ],
        screens: [
          { src: "images/projects/heroh/03-Route-Overview.webp", alt: "Route overview before departure listing all four stops, five students, route endpoints, distance, and ETA" },
          { src: "images/projects/heroh/04-Upcoming-Stop-Maya.webp", alt: "Active trip view on approach placing Maya's upcoming pickup at the top of the driver screen" }
        ],
        caption: "Before departure, the driver sees the whole route. On approach, Maya's pickup takes priority."
      },
      {
        title: "04 · One slide records a routine pickup",
        shortTitle: "One slide records a routine pickup",
        railLabel: "ONE SLIDE",
        text: [
          "A parent booking tells Zero to expect their child. I used that booking to prefill attendance for a routine pickup. If Maya boards, the driver slides once to confirm her pickup and record her attendance.",
          "The original app already had a slider. My decision was to change what it confirmed. 'Slide to confirm pickups' applied to the stop as a whole. The redesigned control named Maya. That let me remove the separate attendance selection while keeping a deliberate action at the moment her record changes."
        ],
        compareCrops: [
          {
            label: "Before · Confirm pickups for the stop",
            src: "images/projects/heroh/Heroh-14.png",
            alt: "Original student attendance row with Absent and Present toggles above the entire Slide to confirm pickups control",
            pos: "50% 100%"
          },
          {
            label: "After · Confirm Maya's pickup",
            src: "images/projects/heroh/05-Confirm-Maya-Pickup.webp",
            alt: "Redesigned current stop row for Maya above the entire Slide to confirm pickup Maya control",
            pos: "50% 100%"
          }
        ],
        caption: "The original slider confirmed pickups for the stop. The redesigned slider confirms Maya's boarding."
      },
      {
        title: "05 · When Maya isn't at the stop",
        shortTitle: "When Maya isn't at the stop",
        railLabel: "NO-SHOW",
        text: [
          "A driver can arrive before a child does. Maya might still be walking up to the vehicle. I wanted the driver to decide when waiting for her had become a missed pickup.",
          "If Maya doesn't appear, the driver taps her row and confirms the no-show in a dialog that names her. The control then turns red, reverses its arrow, and displays 'Maya marked as no show-up.' The driver can see whose status changed before moving on."
        ],
        screens: [
          { src: "images/projects/heroh/06-Confirm-No-Show.webp", alt: "Confirmation dialog asking the driver to confirm Maya's no-show at the stop" },
          { src: "images/projects/heroh/07-Maya-No-Show.webp", alt: "Trip screen showing red confirmation banner reading Maya marked as no show-up" }
        ],
        caption: "The driver confirms Maya's no-show, then sees her name on the acknowledgement."
      },
      {
        title: "06 · Arora is absent. Sam still needs a ride.",
        shortTitle: "Arora is absent. Sam still needs a ride.",
        railLabel: "SHARED STOP",
        text: [
          "Sam and Arora share a stop. When Arora's parent marks her absent in Zero, the driver has nothing to enter for her. The vehicle still needs to stop for Sam.",
          "That made the second line of the banner as important as the first. After announcing Arora's absence, it tells the driver to pick up Sam as scheduled. The first line explains what changed. The second answers the question that matters on the route: Do I still stop here?"
        ],
        cropBox: "images/projects/heroh/10-Arora-Absent.webp",
        cropAlt: "Driver banner reading Arora is absent Today and Pick-up Sam as scheduled above the Enroute control",
        cropPos: "50% 100%",
        caption: "Arora's absence is already recorded. Sam's pickup stays on the route."
      },
      {
        title: "07 · When the vehicle moves, the record closes",
        shortTitle: "When it moves, the record closes",
        railLabel: "GPS LOCK",
        text: [
          "I designed the pickup control to switch to 'Enroute' and lock the attendance entry once GPS detected movement. After a confirmed no-show, I specified a one-to-two-second transition so the driver could see the acknowledgement. The parent's Zero app was designed to reflect the same status.",
          "The lock tied the entry to the stop where it happened. Its timing was the part I wanted to test in the vehicle. Would the driver finish recording the no-show before the vehicle pulled away?"
        ]
      },
      {
        title: "08 · Four boarded a five-student route",
        shortTitle: "Four boarded a five-student route",
        railLabel: "TRIP TOTALS",
        text: [
          "At the destination, the morning's pickups are still visible in order. In the example trip, Maya's no-show appears alongside the completed pickups. The ride summary shows five students scheduled, four picked up, and four dropped off.",
          "I kept both counts because they answer different questions. Five was the assignment the driver started with. Four was the number of students the driver recorded as having travelled that morning."
        ],
        screens: [
          { src: "images/projects/heroh/08-Destination-Reached.webp", alt: "Destination screen listing completed student pickups alongside Maya's recorded no-show" },
          { src: "images/projects/heroh/09-Ride-Summary.webp", alt: "Ride summary screen distinguishing five scheduled students from four picked up and four dropped off" }
        ],
        caption: "Five students were scheduled. Four boarded. Maya's no-show accounts for the difference."
      },
      {
        title: "09 · When a parent asks about one pickup",
        shortTitle: "When a parent asks about one pickup",
        railLabel: "STUDENT RECORD",
        text: [
          "Heroh operates on a subscription model. A missed pickup can become a question about a service a parent has already paid for. A total of four pickups tells the driver how the morning went. It still leaves a specific question unanswered: What happened at Maya's stop?",
          "I kept the main trip view brief and placed the stop-by-stop breakdown one level deeper in Student Detail. If Maya's parent asked about that morning, the driver could open the trip and find her recorded status and timestamp."
        ],
        screens: [
          { src: "images/projects/heroh/14-Completed-Trip.webp", alt: "Brief completed trip screen summarizing the morning route" },
          { src: "images/projects/heroh/16-Student-Detail.webp", alt: "Student Detail view displaying the recorded status and timestamp for each pickup" }
        ],
        caption: "Opening Student Detail reveals the recorded outcome and time for each pickup."
      },
      {
        title: "10 · What drivers need outside a trip",
        shortTitle: "What drivers need outside a trip",
        railLabel: "OUTSIDE TRIP",
        text: [
          "Earnings. I designed Heroh's first earnings screen so drivers could see how trip pay, bonuses, and platform fees contributed to a payout. Transaction history connected individual payments to trip IDs. The handoff used placeholder rates.",
          "Statistics. Completion rate, rating goals, and tier progression already existed. I gave completion rate the most prominent position and grouped the trip counts beneath it so drivers could see what went into the figure.",
          "Diagnostics. I paired the driver's mapped location with service status, server connection, and the time of the last update. A driver checking whether Heroh was receiving location updates could see where the app placed them and how recently it had heard from the device."
        ],
        screens: [
          { src: "images/projects/heroh/17-Earnings.webp", alt: "Earnings view showing total payout breakdown, bonuses, platform fees, and recent trip transactions", trimCanvas: true },
          { src: "images/projects/heroh/20-Statistics.webp", alt: "Driver statistics screen highlighting completion rate, total trip counts, and milestone tiers", slot: true },
          { src: "images/projects/heroh/19-Diagnostics.webp", alt: "Diagnostics view pairing the live location map with background service status and last update time", slot: true }
        ],
        caption: "Drivers can trace a payout, review trip performance, and check whether location updates are reaching Heroh."
      },
      {
        title: "11 · What changed at handoff",
        shortTitle: "What changed at handoff",
        railLabel: "HANDOFF",
        text: [
          "I handed off the redesign in April 2026. The clearest result I can point to is how the designed flow handles three different situations. Those counts describe the handoff design. I don't have post-launch measurements for boarding time or driver distraction.",
          "The routine path asks for one deliberate confirmation. An unexpected absence still needs its own decision. That was the distinction I wanted to preserve when I simplified the pickup."
        ],
        bullets: [
          { label: "Zero driver inputs", text: "when a parent has already reported an absence." },
          { label: "One slide", text: "when an expected student boards." },
          { label: "Two taps", text: "when the driver needs to record an unexpected no-show." }
        ],
        singleScreen: "images/projects/heroh/11-Confirm-Sam.webp",
        singleScreenAlt: "Shared stop confirmation screen showing Sam in the heading and slider while the highlighted timeline row still reads Maya",
        caption: "In this handoff frame, the heading and slider name Sam while the timeline still highlights Maya."
      }
    ]
  },
  otime: {
    title: "Otime.",
    leadQuestion: "Twenty routes are running. Which one needs me right now?",
    subtitle: "Before Otime, a supervisor coordinating student transport across three campuses might have twenty routes to keep track of through WhatsApp, phone calls, and memory. When one route was delayed, finding the update was only the first step. The supervisor also needed to work out whether anyone was already handling it. At ZeroMoblt, I worked with another designer on an internal operations tool that gave supervisors a way to go from an overview of their campuses to the issue that needed a decision.",
    img: "images/projects/otime/hero-overview.png",
    heroAlt: "Otime Today's Overview mobile screen showing campus health status, active alerts, and delayed route counts",
    heroCaption: "Otime gives supervisors a place to see which campuses and routes need attention.",
    nextCase: "circle",
    metaLabels: { role: "My Role", team: "Collaboration", timeline: "Focus", category: "Status" },
    meta: {
      role: "UX and visual design at ZeroMoblt",
      team: "Two designers with equal contributions, with founder reviews",
      timeline: "Campus and route hierarchy, incident resolution, reusable contact components",
      category: "Internal operations tool · Design contribution"
    },
    sections: [
      {
        title: "01 · An update still left a decision to make",
        shortTitle: "An update still left a decision to make",
        railLabel: "THE PROBLEM",
        text: ["Picture the start of a shift. One route is late. Another has a student who missed boarding. In WhatsApp, either update could be the latest message. That order tells you when someone wrote in. It says little about where a supervisor should step in first.", "Even after finding the delayed route, the supervisor still had to work out whether someone was already handling it. I went into the project thinking about how to organise those tasks. The first useful change was to look at the decision that comes before them."]
      },
      {
        title: "02 · I had given the supervisor the wrong job",
        shortTitle: "I had given the supervisor the wrong job",
        railLabel: "REFRAMING",
        text: ["The brief described five roles. My early screens treated the supervisor as someone working through tasks one by one. Another designer explored the same screens independently. When we put the options in front of the founder, the question became which job the screen should serve first.", "The supervisor needed to watch several routes and step in when one needed attention. A task list might be useful once they had chosen a route. Putting it first asked them to make that choice without a view of what else was happening."]
      },
      {
        title: "03 · Follow one issue from campus to action",
        shortTitle: "Follow one issue from campus to action",
        railLabel: "HIERARCHY",
        text: ["Take the driver assignment shown later in the case study. The supervisor needs to find the affected campus, see which route is involved, and work out what is missing before they can assign anyone. I used those steps to set the boundary for each screen."],
        flowDiagram: [{"step": "01", "title": "Campus", "desc": "See which campus needs a closer look."}, {"step": "02", "title": "Route", "desc": "Locate the route that needs attention."}, {"step": "03", "title": "Task", "desc": "Open the missing driver assignment."}, {"step": "04", "title": "Action", "desc": "Assign a driver from the task detail."}]
      },
      {
        title: "04 · One signal or three numbers?",
        shortTitle: "One signal or three numbers?",
        railLabel: "CAMPUS SCAN",
        text: ["On the first screen, I explored a single health signal for each campus, with the numbers underneath. I was trying to help a supervisor choose where to look before they had to read every count.", "The team chose the expanded cards in the right-hand screen. They make route totals, critical items, and delays visible up front. That gives the person more context while they scan. It also asks them to read more on each card. Under five seconds was my target for the first scan. We did not measure it."],
        cropScreen: "images/projects/otime/campus-comparison.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "Side-by-side comparison of My Exploration status-led campus cards and the Finalized Screen expanded metric cards",
        caption: "My exploration led with campus health. The selected direction brought the individual counts forward."
      },
      {
        title: "05 · How much should a route card tell you?",
        shortTitle: "How much should a route card tell you?",
        railLabel: "ROUTE CARDS",
        text: ["Once the campus is open, the choice gets smaller. Which route deserves a closer look? My version made an on-schedule route compact and surfaced critical and pending counts where they mattered. The team’s direction also put individual tasks and countdowns on route cards.", "A countdown is useful when I already know which deadline I’m looking for. Across several routes, the same detail takes up space on every card. The decision was where a shortcut was worth that cost."],
        cropScreen: "images/projects/otime/route-cards-crop.png",
        cropClean: true,
        cropAlt: "Campus Operations route list showing PWMA Route 1 with critical and delayed alerts above PWMA Route 2 on schedule",
        caption: "The route list shows which routes need attention before the supervisor opens one."
      },
      {
        title: "06 · One view for the record, another for the response",
        shortTitle: "One view for the record, another for the response",
        railLabel: "ROUTE OPS",
        text: ["The route timeline gives the supervisor the order in which things happened. I designed an Issues tab for the moment they already know something is wrong and need to get to the work. The driver assignment in the right-hand screen is an example of a task detail where they can take action.", "I wanted the timeline to remain useful after the immediate issue passed. Knowing when something first appeared and seeing the action available now answer different questions."],
        cropScreen: "images/projects/otime/route-timeline-issues.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "PWMA Route 1 timeline beside a driver assignment detail with an Assign Driver button",
        caption: "Left: Route timeline. Right: Driver assignment detail, showing an action a supervisor can take."
      },
      {
        title: "07 · The next step sometimes starts with a person",
        shortTitle: "The next step sometimes starts with a person",
        railLabel: "CONTACTS",
        text: ["The status can get someone to the right route. If they still need to check who is handling it, the relevant contact should be close by. I designed a reusable contact card so a supervisor could recognise the same person and role in Point of Contact and Collaborators."],
        cropScreen: "images/projects/otime/point-of-contact.png",
        cropClean: true,
        cropAlt: "Point of Contact row with avatars on the campus route card",
        caption: "The point of contact sits on the route card, below the tasks."
      },
      {
        title: "08 · Keep the record after the urgency passes",
        shortTitle: "Keep the record after the urgency passes",
        railLabel: "LOGS",
        text: ["Once something is resolved, it can leave the active view. Someone reviewing a shift may still need to find it. I worked on Logs so they could return to completed, missed, or delayed tasks and narrow the record by status, date, route, or campus."]
      },
      {
        title: "09 · What I contributed",
        shortTitle: "What I contributed",
        railLabel: "CONTRIBUTION",
        text: [
          "I mapped the four-level workflow, designed route-card explorations and the Timeline and Issues split, and worked on Logs, Network, and contact components.",
          "Another designer contributed equally across the project. We often explored the same screens independently before reviewing them together with the founder. The differences between our proposals were where the useful discussions happened."
        ]
      },
      {
        title: "10 · The trade-off we chose",
        shortTitle: "The trade-off we chose",
        railLabel: "TRADE-OFF",
        text: ["We chose to bring more detail forward on the overview. That gives a supervisor more to work with before opening a campus. The distinction I would keep is what each level does for them. The overview helps them decide where to look. The route explains what happened. The task gives them somewhere to act.", "I started by drawing a screen for a person doing tasks. I ended by designing the path that helps them decide which task deserves their time."]
      }
    ]
  },
  halo: {
    title: "Halo.",
    leadQuestion: "What does support look like when opening an app already feels like work?",
    subtitle: "In early conversations about burnout, one thought kept coming up: I don't want to bother anyone. Even when someone wanted to talk, finding the words could feel like another task. A mood log or exercise might help on some days. On others, getting started was the hard part. Halo is a mobile companion concept for young professionals experiencing emotional fatigue, designed around a small moment: someone has had a difficult day and could use a check-in they can answer on their own terms.",
    img: "images/projects/halo/halo-cover.webp",
    heroBg: "#303030",
    heroAlt: "Halo’s interview check-in on a phone resting on concrete blocks",
    heroCaption: "Halo asks Harvey how his interview went. He can choose a short reply or write his own.",
    nextCase: "looply",
    metaLabels: { role: "Contribution", team: "Focus", timeline: "Platform", category: "Status" },
    meta: {
      role: "UX, interaction design, character exploration & visual language",
      team: "Check-ins, reflection, memory & trusted-contact handoff",
      timeline: "Mobile",
      category: "Design concept"
    },
    sections: [
      {
        title: "01 · Opening the app was already work",
        shortTitle: "Opening the app was already work",
        railLabel: "RESEARCH",
        text: ["Our starting point was a set of informal conversations about burnout and loneliness. People described wanting to talk while also worrying they would burden someone. On a hard day, explaining what happened could feel like work before the conversation had even begun.", "That made me rethink the opening screen. A blank text field asks the person to decide what to share, where to start, and how much to say. I wanted Halo to offer a smaller first step, with room to do more if the person chose to."]
      },
      {
        title: "02 · Let Halo check in first",
        shortTitle: "Proactive check-in without pressure",
        railLabel: "CHECK-IN",
        text: [
          "We designed proactive check-ins so the person could start with a response instead of composing an opening message. A brief question gives them something to react to.",
          "The value of that interaction depends on how easy it is to leave, too. Someone should be able to move on without turning a dismissed check-in into another task."
        ],
        cropScreen: "images/projects/halo/proactive-checkin.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "Four Halo screens showing a proactive deadline check-in, companion prompt, journey overview, and response options",
        caption: "A short check-in gives the person a place to start."
      },
      {
        title: "03 · Give “I don’t know” somewhere to go",
        shortTitle: "Give “I don’t know” somewhere to go",
        railLabel: "PACING",
        text: ["On the interview screen, “I did great!” and “Not bad” offer short ways in. “I don’t know” is the response I care about most. It gives Harvey something to say even if he hasn’t decided how he feels. The text field is still there if none of the choices fits.", "The trade-off is that suggested replies can steer the conversation. I kept the response open-ended so the choices could help someone start without deciding the tone for them."]
      },
      {
        title: "04 · A detail is worth remembering if it helps later",
        shortTitle: "A detail is worth remembering if it helps later",
        railLabel: "MEMORY",
        text: ["Imagine Harvey chooses to save a small win after the interview. A specific note in his own words gives him something concrete to revisit on a difficult day. Generic encouragement could apply to anyone. A detail he chose to keep has a reason to be there.", "That same specificity can feel intrusive when it comes out of nowhere. I treated memory as a design question about what the person chose to share and when bringing it back would feel relevant. The concept explores saved wins and reflections. It leaves the usefulness of resurfacing them open for testing."]
      },
      {
        title: "05 · Give the day somewhere to end",
        shortTitle: "Reflection without streaks or badges",
        railLabel: "REFLECTION",
        text: [
          "End-of-day reflection offered a chance to look back on one moment and leave it there. We chose to keep streaks and badges out of the flow.",
          "Missing a day should leave the person free to return when it helps, without an overdue activity waiting for them."
        ],
        cropScreen: "images/projects/halo/reflection-memory.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "Halo Journal entries including Small Win and Long Day alongside voice and text reflection screens",
        caption: "Record a reflection and save it as a journal note."
      },
      {
        title: "06 · What should a check-in feel like?",
        shortTitle: "What should a check-in feel like?",
        railLabel: "CHARACTER",
        text: ["We tried blobs, spheres, and more overtly cartoon-like mascots. I kept coming back to the difference between an app asking me to do something and a character asking me a question I could answer. The final character has a simple face and a greeting gesture. The question stays in its own speech bubble, with the replies and text field beneath it.", "The drawing takes up real space on the screen. That is a trade-off I wanted to make visible. A warmer opening can justify some of that space, but the person’s response is still the interaction the screen needs to make easy."],
        singleScreen: "images/projects/halo/interview-check-in.webp",
        singleScreenAlt: "Halo waves below the question “How did the interview go?” with quick replies and a text field",
        caption: "The character sets the tone. The quick replies and text field give Harvey different ways to answer."
      },
      {
        title: "07 · A calendar can tell me what happened today",
        shortTitle: "A calendar can tell me what happened today",
        railLabel: "TIMING",
        text: ["An interview ending is a plausible moment for a check-in. The event gives Halo something specific to ask about. How it went is still Harvey’s to say. That distinction matters more to me than getting the notification to land at the perfect minute.", "The calendar was a timing idea in the concept. I would want someone to recognise why the question appeared and feel free to leave it alone. A prompt that guesses how they feel, or keeps coming back after they move on, would add pressure to the moment it was meant to make easier."]
      },
      {
        title: "08 · When the next step is reaching someone",
        shortTitle: "When the next step is reaching someone",
        railLabel: "HANDOFF",
        text: ["Some conversations should lead out of the app. Even when someone knows who they would turn to, deciding whether to reach out and how to begin can take effort. I explored a prompt that brings a person they already trust into view and leaves the decision to initiate contact with them.", "The diagram shows the intended interaction in the concept. There is no monitoring, emergency or crisis response, or guaranteed reply time."],
        flowDiagram: [{"step": "01", "title": "Offer the option", "desc": "Halo can make reaching someone an available next step."}, {"step": "02", "title": "Choose someone", "desc": "The person decides who they would like to reach."}, {"step": "03", "title": "Initiate contact", "desc": "The person chooses whether and when to make contact."}]
      },
      {
        title: "09 · What I chose to leave out",
        shortTitle: "What I chose to leave out",
        railLabel: "DESIGN TRADE-OFFS",
        text: ["Each feature came with a temptation to make Halo do more. A check-in could keep nudging. A journal could reward daily use. A handoff could start contact on someone’s behalf. Each would make the app more active and take a decision away from the person.", "The choices below are how I kept the same principle across very different screens."],
        table: {"prose": true, "headers": ["Moment", "Design choice"], "rows": [["After an interview", "Ask about the event and give the person room to describe how it went."], ["After writing a note", "Let the person save it and finish without building a streak."], ["When reaching out", "Offer a route to a trusted person and leave the action with the user."]]}
      },
      {
        title: "10 · The person gets to decide what happens next",
        shortTitle: "The person gets to decide what happens next",
        railLabel: "THE BOUNDARY",
        text: ["I started with the person who wanted to talk and could not find the first sentence. In the concept, that first step can be as small as choosing “I don’t know.” The person can stop there, turn it into a reflection, or choose to reach someone they trust.", "That was the design I wanted to get to: a companion that can start a conversation and leave the next decision with the person."]
      }
    ]
  },
  looply: {
    title: "Looply.",
    leadQuestion: "You got it right. Could you answer it again?",
    subtitle: "During college placement prep, I took timed assessments because I had to. Meanwhile, I kept coming back to Duolingo for years without anyone asking me to. I still can't speak much Spanish, but the difference in what made me return stuck with me. With Looply, I wanted to design an assessment that gave a student a reason to come back after submitting, starting with the answer a student guessed correctly.",
    img: "images/projects/looply/hero-assessment-review.png",
    heroAlt: "Three Looply mobile screens showing a quiz question, post-submission score overview, and question-level feedback",
    heroCaption: "Looply carries a student from answering a question to understanding it after submission.",
    nextCase: "ledgerly",
    metaLabels: { role: "My Role", team: "Focus", timeline: "Platform", category: "Status" },
    meta: {
      role: "Product thinking, UX, interaction & visual design",
      team: "Assignment priorities, uncertainty & post-assessment review",
      timeline: "Mobile",
      category: "Design concept"
    },
    sections: [
      {
        title: "01 · A score tells me how I did",
        shortTitle: "A score tells me how I did",
        railLabel: "THE GAP",
        text: [
          "After an assessment, I can see how many answers were right. That gives me a result.",
          "It doesn't tell me what I understood, what I guessed, or what I should open again. I made that moment the centre of Looply's review experience."
        ]
      },
      {
        title: "02 · The most urgent assignment should be easy to find",
        shortTitle: "Nearest deadlines surfaced from Home",
        railLabel: "PRIORITIES",
        text: [
          "In the earlier flow, a student had to open the assignment list to find what was due. I added a floating action on Home that opens a sheet with the three most urgent assignments, ordered by deadline.",
          "The full list still has a place. The sheet helps when the student opens the app with a simpler question: what should I start now?"
        ],
        cropScreen: "images/projects/looply/home-urgent-sheet.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "Looply Home screen on the left and the Due Soon sheet listing the three nearest assignments on the right",
        caption: "The three nearest deadlines are available directly from Home."
      },
      {
        title: "03 · Keep the question easy to answer",
        shortTitle: "Focused quiz interaction",
        railLabel: "QUIZ",
        text: [
          "The basic quiz interaction was already familiar. I kept the focus on reading the question and selecting an answer.",
          "The place that needed a new interaction was the moment a student thought, I think that's right, but I want to check later."
        ]
      },
      {
        title: "04 · Give uncertainty somewhere to go",
        shortTitle: "Bookmarking uncertain questions with Save",
        railLabel: "SAVE STATE",
        text: [
          "I added Save to the question screen. A student can bookmark a question while answering and return to it in review.",
          "The bookmark works whether they got the answer right or wrong. It preserves something the score can't see: the student's own sense of what they understood."
        ],
        cropScreen: "images/projects/looply/save-bookmark-flow.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "Question screen with the amber Save bookmark selected beside the Q14 Saved state in post-assessment review",
        caption: "A student can save a question while answering and revisit it after the assessment."
      },
      {
        title: "05 · The grid needs a different job after submission",
        shortTitle: "Distinct review states in the question grid",
        railLabel: "REVIEW GRID",
        text: [
          "During an assessment, a grid showing answered and unanswered questions helps the student finish. Afterward, they need to find where to spend their attention.",
          "I redesigned the review states so correct, incorrect, saved, and active questions could be told apart. Where a state used colour, I reinforced it with cues such as labels, borders, or contextual feedback."
        ]
      },
      {
        title: "06 · Start with what needs attention. Leave everything reachable.",
        shortTitle: "Focused entry with View All access",
        railLabel: "VIEW ALL",
        text: [
          "An earlier results view surfaced incorrect and skipped answers. That was a sensible starting point, but it made a guessed-correct answer hard to revisit.",
          "I kept the focused entry into review and added View All, where the student can reach every question, including correct and saved answers."
        ]
      },
      {
        title: "07 · Put the explanation back with the question",
        shortTitle: "Results to explanation in context",
        railLabel: "EXPLANATION",
        text: [
          "I wanted students to read feedback with the question and their response in view. From the overview, they can jump directly to the item they want to understand and read its explanation.",
          "They can then return to the overview and choose what to look at next."
        ],
        cropScreen: "images/projects/looply/results-explanation.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "Looply Results overview flowing into saved and incorrect question explanations in context",
        caption: "Start with the result, choose a question worth reviewing, and read the explanation in context."
      },
      {
        title: "08 · Give actions and outcomes their own visual cues",
        shortTitle: "Separating active selection from answer status",
        railLabel: "VISUAL CUES",
        text: [
          "I kept blue for actions and active states, with separate cues for what happened in the assessment.",
          "That distinction mattered most in the review grid. A student should be able to tell which item they're viewing and how they answered it, even when both pieces of information appear together."
        ]
      },
      {
        title: "09 · What the design made possible",
        shortTitle: "Connecting urgency, saving, and review",
        railLabel: "OUTCOME",
        text: [
          "The prototype connects assignment urgency, answering, saving, and review. A student can finish a question, submit the assessment, and return to the same item because they remember being unsure about it.",
          "That is the result the design demonstrates. Whether students would choose to come back on their own is what I'd test next."
        ]
      },
      {
        title: "10 · Back to the answer you guessed",
        shortTitle: "Back to the answer you guessed",
        railLabel: "BACK TO THE QUESTION",
        text: ["A student can finish with the right answer and still want to know why it was right. That was the gap I started with. By carrying a saved question from the assessment into review, Looply gives the student a way back to a doubt the score never recorded."]
      }
    ]
  },
  circle: {
    title: "Circle.",
    leadQuestion: "I lent a friend ₹2,000. Three months later, I still hadn't asked for it back.",
    subtitle: "I remembered the payment. I just kept putting off the message. We'd known each other for years, and somehow 'Hey, about that ₹2,000' was harder to send than the money itself. That became the starting point for Circle, a UPI payment concept I designed around what happens after the transfer. I designed the payment experience, the identity, and Kin, an AI assistant that helps people decide whether a payment is worth bringing up.",
    img: "images/projects/circle/circle-hero-trim.png",
    heroAlt: "Prototype flow for a ₹2,400 transfer showing the completed receipt, Kin asking privately whether repayment is expected, and a scheduled check-in modal",
    heroCaption: "In a separate ₹2,400 example from the prototype, Kin asks the sender privately whether they expect the money back.",
    nextCase: "halo",
    metaLabels: { role: "My Role", team: "Scope", timeline: "Platform", category: "Status" },
    meta: {
      role: "Research, product strategy, interaction design & brand identity",
      team: "90+ screens across payments, relationships & Kin",
      timeline: "Mobile · UPI",
      category: "Self-initiated design concept, 2026"
    },
    sections: [
      {
        title: "01 · The receipt told me where the money went",
        shortTitle: "The receipt told me where it went",
        railLabel: "THE GAP",
        text: [
          "My payment history knew who received the money, how much I sent, and when. It had no way of knowing whether my friend remembered it as a loan. I could send a request, but that would mean bringing up the expectation for the first time, three months after the payment.",
          "I wanted to see whether I could capture what the payment meant while it was still fresh, then give each person a choice about bringing it up later."
        ]
      },
      {
        title: "02 · Some people waited. Some got paid back anyway.",
        shortTitle: "Some waited. Some got paid back.",
        railLabel: "RESEARCH",
        text: [
          "I surveyed 28 people aged 21 to 36 across India and the US. Twenty-six (92.9%) had direct experience lending to or borrowing from someone close. In the survey, 84.6% reported having avoided asking someone close for repayment.",
          "The answer that changed the design was that around 45% said the money came back without anyone asking. A reminder might help one person get unstuck and interrupt another whose friend was already going to pay. I needed to account for both."
        ],
        researchCard: {
          findings: [
            { stat: "84.6%", desc: "Avoided asking someone close to them for repayment.", count: "26 of 28 (92.9%) had lent to or borrowed from someone close" },
            { stat: "~45%", desc: "Said the money came back without anyone having to ask.", count: "28 respondents across India & the US, ages 21 to 36" }
          ],
          quote: "\"I don't feel free to ask him. He's my best friend.\"",
          quoteMeta: "Survey participant · Repayment friction with close friends"
        },
        caption: "People reported avoiding repayment conversations, and some were repaid without asking. Both findings shaped when Kin should speak."
      },
      {
        title: "03 · Paying someone should still feel like paying someone",
        shortTitle: "Payments stayed fast and familiar",
        railLabel: "STRUCTURE",
        text: [
          "Someone scanning a QR code at a shop should be able to pay and leave. I kept the familiar sequence of choosing a recipient, entering an amount, authorising the transfer, and seeing the result.",
          "I gave the rest of the product two distinct jobs. Circle lets a person choose whose payments they want to keep in context. Kin checks in when there is something worth clarifying. That trade-off meant adding one explicit step to manage a Circle, in exchange for keeping all everyday payments untouched across 90+ screens."
        ]
      },
      {
        title: "04 · Frequency was a poor proxy for trust",
        shortTitle: "Frequency wasn't a proxy for trust",
        railLabel: "PRIVATE CIRCLE",
        text: [
          "I might pay the same shop every morning and send money to a close friend twice a year. A list sorted by activity would give me a strange-looking circle of friends. So I made adding someone a deliberate, private action. If I add a friend, that choice applies only to my experience.",
          "I also set an adjustable threshold for the payments Kin would ask about, starting at ₹2,000 as a design default people can change. The survey gave me a reason to ask selectively, without pointing to one amount that works for everyone."
        ],
        cropScreen: "images/projects/circle/circle-private-threshold-trim.png",
        cropClean: true,
        cropAlt: "Your Circle contact list alongside the adjustable Kin Threshold setting sheet defaulting to ₹2,000",
        caption: "Each person chooses who belongs in their Circle and which amounts are worth checking in about."
      },
      {
        title: "05 · I thought Friday. You thought whenever you could.",
        shortTitle: "Two people, two expectations",
        railLabel: "EXPECTATIONS",
        text: [
          "Take one payment between two friends. The sender expects it back by Friday. The receiver expects to pay it back when they can. They agree on the amount and remember the timing differently.",
          "I designed a private prompt for each side. The sender can record whether they expect repayment. The receiver can give their own account. Asking near the payment adds a small interruption, but it gives each person a chance to say what they mean before time blurs the details.",
          "Friday stays the sender's expectation until both people agree to it. That distinction drives what Kin can do next."
        ],
        compareCrops: [
          {
            label: "Sender's private view",
            src: "images/projects/circle/circle-sender-view.png",
            alt: "Sender's private view asking Will you need this back with reassurance that it stays between you and Kin",
            full: true
          },
          {
            label: "Receiver's private view",
            src: "images/projects/circle/circle-receiver-view.png",
            alt: "Receiver's private view prompting When can you settle on this with a private date picker",
            full: true
          }
        ],
        caption: "Two separate prototype states illustrate the private prompts. The sender is asked whether they need ₹2,400 back. The receiver is asked when they can settle."
      },
      {
        title: "06 · Kin had to earn a second question",
        shortTitle: "Kin had to earn a second question",
        railLabel: "WAITING",
        text: [
          "A timer would have been easy to design. It would tell Kin how long a payment had been unresolved, but very little about whether either person wanted help. I made the first check-in quiet and placed it alongside the payment.",
          "One line I wrote for the sender was 'You expected something back on one of these payments. Want to take a look?' It tells them why Kin is asking and leaves them room to move on. If the payment is already settled, the flow can end.",
          "This takes longer than a fixed reminder schedule. I accepted that slower pace because someone might be glad to wait, or the repayment might already be on its way."
        ]
      },
      {
        title: "07 · What someone tells Kin stays with them",
        shortTitle: "Private answers, approved messages",
        railLabel: "MEDIATION",
        text: [
          "Go back to Friday. If Kin opens with 'Your friend expected this back today,' it has taken a private answer and turned it into a demand. It has also made Friday sound like something both people agreed to.",
          "I designed Kin to check in with each person separately and keep their original answers private. Kin can draft a suggested message. The person can copy it and decide whether, when, and where to send it themselves. After two unresolved check-ins, Kin steps back so the two people can decide whether to talk directly.",
          "Separate check-ins give people room to answer honestly, at the cost of making it less obvious how Kin reached a suggestion. That made the approval screen essential so anyone can inspect the exact wording before deciding."
        ],
        cropScreen: "images/projects/circle/circle-mediation-trim.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "Three screens showing a Kin check-in, a suggested message with a copy button, and a Payment Closed notice",
        caption: "Kin offers a suggested message the person can copy before taking over the conversation."
      },
      {
        title: "08 · The money might already be back",
        shortTitle: "Catching repayments before asking",
        railLabel: "SETTLEMENT",
        text: [
          "Two friends can settle in cash or through a later transfer. If Circle misses that, it can reopen a conversation both people consider finished.",
          "I designed a review step for possible repayments. A matching transfer gives Kin something to ask about, though two transfers of the same amount can have nothing to do with each other. For cash, the person's confirmation is what closes the loop. Once they mark it settled, Kin has a reason to stop asking."
        ],
        cropScreen: "images/projects/circle/circle-settlement-trim.png",
        cropClean: true,
        cropAlt: "Side-by-side Your Circle screens showing a quiet contact list and an inline Kin notification asking to review a matching credit",
        caption: "Kin surfaces a matching credit on the Circle list so the person can review whether it settles the original payment."
      },
      {
        title: "09 · I put the question where the payment already was",
        shortTitle: "Placed prompts inside payment context",
        railLabel: "HIERARCHY",
        text: [
          "A Kin inbox would make every open situation easy to find. It would also put conversations someone had chosen to leave alone back in front of them as a list of things to do.",
          "I kept each prompt close to the payment or person it concerned. That trades away a single global task inbox, because someone opening Circle to pay a friend should be able to pay and leave cleanly unless context warrants a question."
        ],
        cropScreen: "images/projects/circle/circle-checkins-trim.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "Three-screen Kin check-in sequence showing inline prompt beside payment history, settlement confirmation sheet, and date picker",
        caption: "Kin checks in beside the payment history, then asks whether the payment was settled or when it might be."
      },
      {
        title: "10 · The payment and the question needed different emphasis",
        shortTitle: "Strong payment type, quieter Kin prompts",
        railLabel: "IDENTITY",
        text: [
          "I used deep purple, a yellow accent, strong type, and clear controls for Circle. While someone is paying, the amount and recipient should be the first things they see. I gave Kin's prompts a quieter place in that hierarchy so a question could be available without taking over the screen.",
          "The mark is two interlaced circles with a knot at their overlap. I carried that motif into patterns, concept card packaging, a concept payment card, and staff ID badges as brand applications expressing one idea: two people can share a payment and remember it differently."
        ],
        carousel: [
          {
            src: "images/projects/circle/circle-brand-card.png",
            caption: "Concept card packaging and welcome folder.",
            alt: "Concept card packaging folder and dark purple brand application card featuring Circle's overlapping-circle motif"
          },
          {
            src: "images/projects/circle/circle-brand-pattern.png",
            caption: "Staff ID badges on purple lanyards.",
            alt: "Concept staff ID badges on purple lanyards showing Circle's overlapping-circle motif and repeating pattern"
          },
          {
            src: "images/projects/circle/circle-identity-envelope.png",
            caption: "Branded envelope layout.",
            alt: "Circle branded envelope die-line with overlapping-circle corner accent and pattern flap",
            fit: "contain"
          },
          {
            src: "images/projects/circle/circle-identity-letterhead.png",
            caption: "Branded letterhead.",
            alt: "Circle branded letterhead featuring the logo lockup, contact details, and watermark motif",
            fit: "contain"
          },
          {
            src: "images/projects/circle/circle-identity-card-front.png",
            caption: "Concept payment card front.",
            alt: "Concept payment card front in deep purple with yellow contactless mark and interlaced circle emblem",
            fit: "contain"
          },
          {
            src: "images/projects/circle/circle-identity-card-back.png",
            caption: "Concept payment card back.",
            alt: "Concept payment card back with repeating overlapping-circle signature strip pattern",
            fit: "contain"
          },
          {
            src: "images/projects/circle/circle-identity-logo.png",
            caption: "Business card front.",
            alt: "Circle business card front with the interlaced circle mark and wordmark powered by Kin",
            fit: "contain"
          },
          {
            src: "images/projects/circle/circle-identity-business-card.png",
            caption: "Business card back.",
            alt: "Circle business card back pairing the Circle mark with product designer contact details",
            fit: "contain"
          },
          {
            src: "images/projects/circle/circle-identity-mugs.jpg",
            caption: "Branded ceramic mugs.",
            alt: "Deep purple ceramic mugs featuring the Circle logo and tagline"
          },
          {
            src: "images/projects/circle/circle-identity-stationery.jpg",
            caption: "Full stationery suite.",
            alt: "Circle brand stationery flat-lay showing letterhead, envelope, business cards, ceramic mug, and diary"
          },
          {
            src: "images/projects/circle/circle-identity-diary.jpg",
            caption: "Branded hardcover diary.",
            alt: "Deep purple Circle hardcover diary with embossed motif and pen"
          }
        ]
      },
      {
        title: "11 · What stays yours to say",
        shortTitle: "What stays yours to say",
        railLabel: "USER CONTROL",
        text: ["A private expectation can help someone decide what they want to do. An agreement needs both people. I wanted to keep that difference visible all the way to the suggested message. Kin can help someone find the words. They still choose whether to use them."]
      }
    ]
  },

  ledgerly: {
    title: "Ledgerly.",
    leadQuestion: "One bill. Several challans. Every line has to make sense.",
    subtitle: "A textile job-work invoice can pull in process lines from several challans. Before printing it, the operator needs to check three things: where each line came from, how its weight was calculated, and whether the finished bill matches the paperwork. I designed and built Ledgerly around that workflow for Sri Krishna Textile (SKT), a fabric processing unit in Tirupur. Ledgerly replaced SKT's Excel billing workflow and is used in production.",
    img: "images/projects/ledgerly/editor.png",
    heroAlt: "Ledgerly Dye Room billing workspace with multiple delivery challans contributing process lines to one invoice summary",
    heroCaption: "Dye Room billing workspace with multiple challans contributing to one invoice using sample data.",
    backToWork: true,
    metaLabels: { role: "My Role", team: "Customer", timeline: "Scope", category: "Status" },
    meta: {
      role: "Product design & AI-assisted development",
      team: "Sri Krishna Textile, Tirupur",
      timeline: "Challan reconciliation, inline weight calculation, invoice generation & printing",
      category: "Live in production at SKT"
    },
    sections: [
      {
        title: "01 · I started with the finished bill",
        shortTitle: "I started with the finished bill",
        railLabel: "STARTING POINT",
        text: [
          "Before designing the first input field, I looked at the invoice SKT already used. The printed bill told me what the interface would eventually have to explain: which work was billed, which challan it came from, and how the amounts added up.",
          "I worked backward from those details. If the operator needed a challan date on the finished bill, I needed to know when that date was captured and which process lines inherited it. If a weight appeared on the invoice, I needed to understand how the operator arrived at it. Starting from the printout gave me a way to judge each screen against the work it was supposed to support."
        ]
      },
      {
        title: "02 · A challan keeps work together. An invoice brings it together.",
        shortTitle: "Challan keeps work; invoice brings it together",
        railLabel: "DATA MODEL",
        text: [
          "One challan can contain several process lines. One invoice can bring in lines from several challans. In the workspace, the operator is assembling a single bill, but the source of each line still matters when they check it.",
          "I made the invoice the unit the operator works on and the challan the reference each process line retains. If a line looks unfamiliar halfway down the bill, the operator can use its challan details to find the corresponding paperwork."
        ],
        table: {
          headers: ["Our DC", "Party DC", "DC Date", "Process lines on the bill", "Subtotal"],
          rows: [
            ["138", "KW-412", "02-12-2026", "Navy blue dyeing (150.000 kg) + Bio wash (100.000 kg)", "₹11,000.00"],
            ["139", "KW-417", "03-12-2026", "Olive green dyeing (65 + 45 = 110.000 kg)", "₹4,620.00"]
          ]
        }
      },
      {
        title: "03 · A blank cell made the reader look somewhere else",
        shortTitle: "Repeating references on every row",
        railLabel: "REFERENCES",
        text: [
          "When several process lines share a date and customer delivery challan number, showing the values once makes the table look cleaner. Blank cells or ditto marks save repetition, but they ask the reader to trace upward and work out which reference still applies.",
          "I repeated the actual date and challan number on each line so someone checking a row in the middle of the invoice can read its reference in one glance."
        ],
        cropScreen: "images/projects/ledgerly/crop-references.png",
        cropClean: true,
        cropWide: true,
        cropAlt: "Close crop of rows 1 and 2 on the Kaveri Knitworks invoice repeating Our DC 138, Party DC KW-412, and DC date 02-12-2026",
        caption: "The date and delivery challan number repeat on each process row so it can be checked on its own."
      },
      {
        title: "04 · I put the calculator where the weight goes",
        shortTitle: "Inline addition inside the weight field",
        railLabel: "WEIGHT MATH",
        text: [
          "The number on an invoice can be the sum of several roll weights. A field that accepts only the total turns one entry into three steps: leave the form, do the addition, and copy the result back.",
          "Instead of leaving the form, the operator can edit any roll weight where they entered it and see the billable total update at three-decimal precision."
        ],
        wideGrid: [
          {
            src: "images/projects/ledgerly/crop-weight-entry.png",
            alt: "Ledgerly workspace row for Our DC 139 showing roll weights entered as 65 + 45 in the Weight field"
          },
          {
            src: "images/projects/ledgerly/crop-weight-total.png",
            alt: "Calculated billable weight of 110 kg and ₹4,620 amount on the Our DC 139 Olive green dyeing row"
          }
        ],
        wideGridNatural: true,
        caption: "65 + 45 gives a billable weight of 110.000 kg, shown as 110 kg in the invoice summary."
      },
      {
        title: "05 · A correct weight can still belong to the wrong line",
        shortTitle: "Keeping context on the same row",
        railLabel: "LINE SCAN",
        text: [
          "A calculation can add up perfectly and still be attached to the wrong process or rate. I wanted the operator to be able to catch that while scanning the bill, without moving between the line and a separate source of context.",
          "I kept the challan reference, process description, customer rate, and weight together on the same row. If an amount looks off, the row gives the operator a place to start. They can see which work is being billed, which rate was applied, and whether the weight belongs there. The calculation handles the arithmetic. The row gives the operator enough context to check the decision."
        ]
      },
      {
        title: "06 · I designed the workspace for entry and the invoice for reading",
        shortTitle: "Separate entry and reading surfaces",
        railLabel: "TWO LAYOUTS",
        text: [
          "The billing workspace needs room for editing. The operator might add a process, correct a weight, or review the rate before finishing. The printed invoice has a different job. Someone should be able to pick it up, scan the lines, and check the totals against the source paperwork.",
          "I designed those two surfaces separately. The workspace gives the operator room to work. The print layout follows SKT's existing invoice structure, where the order and placement of information already made sense to the people using it."
        ]
      },
      {
        title: "07 · A longer bill exposed the page break",
        shortTitle: "Fitting realistic bills on one page",
        railLabel: "PRINT FIT",
        text: [
          "With a short invoice, the print preview looked fine. Adding more process lines pushed the signatory footer onto a second sheet. The bill could be correct on screen and still come out awkwardly on paper.",
          "I tested with realistic row counts to keep a typical SKT invoice on one page while preserving the structure of the document. A short sample could only tell me so much; the longer bill showed where the layout broke."
        ],
        cropScreen: "images/projects/ledgerly/print.png",
        cropClean: true,
        cropWide: true,
        expandable: true,
        cropAlt: "Full Ledgerly print preview showing eight process lines, GST totals, bank details, and footer fitting on one page",
        caption: "The sample invoice keeps its process lines, GST totals, and signatory footer together on one page."
      },
      {
        title: "08 · A second tab could overwrite the draft",
        shortTitle: "Multi-tab draft conflict guardrails",
        railLabel: "BUILD & GUARDRAILS",
        text: [
          "I used AI to help implement and iterate on Ledgerly. The most useful checks came from following the way someone would actually work. One of them was simple: leave the current draft open and open an older invoice in another tab to check something.",
          "In a single-tab test, automatic sync looked fine. With two tabs open, one version could overwrite the active draft. I added conflict detection so Ledgerly pauses automatic sync when it detects a conflict and asks the operator which version to keep. Opening an older bill for reference shouldn't silently change the one they're writing."
        ]
      },
      {
        title: "09 · SKT moved its billing from Excel to Ledgerly",
        shortTitle: "In daily production at SKT",
        railLabel: "EVIDENCE",
        text: [
          "The clearest result I can show is one complete bill: start with several source challans, follow the process lines and calculated weights through the workspace, then find those same references on the printed invoice."
        ],
        bullets: [
          { label: "Live at SKT:", text: "Replaced Sri Krishna Textile's Excel billing workflow and is used daily in production." },
          { label: "283 automated tests:", text: "Verify three-decimal weight parsing, GST invoice sequencing, overpayment guards, and multi-tab draft conflicts." }
        ]
      },
      {
        title: "10 · The same line, from challan to print",
        shortTitle: "The same line, from challan to print",
        railLabel: "FROM CHALLAN TO PRINT",
        text: ["The printed invoice is where I started, and it is still how I judge the design. On the sample bill, follow challan KW-417 from the roll weights entered as 65 + 45 to the 110 kg recorded on the invoice. The operator can check where the line came from and how it was billed. That is the paper trail I wanted to preserve when SKT moved from Excel to Ledgerly."]
      }
    ]
  }
};
CASES_DATA["skt-billing"] = CASES_DATA.ledgerly;
