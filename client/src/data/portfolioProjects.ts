export interface PortfolioContentItem {
  label: string;
  text: string;
  separator?: string;
}

export interface PortfolioContentSubsection {
  title: string;
  paragraphs?: string[];
  items?: Array<string | PortfolioContentItem>;
  image?: PortfolioContentImage;
  imagePosition?: "before-title" | "after-title";
  dividerBefore?: boolean;
  subsections?: PortfolioContentSubsection[];
}

export interface PortfolioContentImage {
  src: string;
  alt: string;
  size?: "large";
}

export interface PortfolioContentSection {
  title: string;
  paragraphs?: string[];
  closingParagraphs?: string[];
  fields?: Array<{ label: string; value: string }>;
  items?: Array<string | PortfolioContentItem>;
  subsections?: PortfolioContentSubsection[];
  steps?: Array<{ title: string; description: string }>;
  images?: PortfolioContentImage[];
  imagesPosition?: "after-paragraphs" | "after-closing-paragraphs";
  actionLabel?: string;
}

export interface PortfolioProject {
  slug: string;
  number: string;
  title: string;
  category: string;
  sourceUrl: string;
  prototypeUrl?: string;
  presentation?: { title: string; url: string; embedUrl: string };
  thumbnailUrl: string;
  summary: string;
  contentText: string;
  contentSections?: PortfolioContentSection[];
  imageUrls: string[];
  role: string;
  capabilities: string[];
  status: "pending" | "complete" | "partial" | "unavailable";
  sourceNote: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    "slug": "vale-app-checklist",
    "number": "01",
    "title": "Vale - App Checklist - UX/UI Design",
    "category": "UX/UI Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/Vale-App-Checklist-UX-UI-Design-1c4fbf324d5680509369e82b66ca1147?pvs=25",
    "presentation": {
      "title": "UX/UI Design - App MEV",
      "url": "https://docs.google.com/presentation/d/1I3p16tpKPqn6Mj03_7Yx-N1_v5XBJraYb5JLF6flDvM/edit?slide=id.p#slide=id.p",
      "embedUrl": "https://docs.google.com/presentation/d/1I3p16tpKPqn6Mj03_7Yx-N1_v5XBJraYb5JLF6flDvM/embed?start=false&loop=false&delayms=3000&slide=id.p"
    },
    "thumbnailUrl": "/manus-storage/vale-app-checklist_f5ebe52d.jpg",
    "summary": "A UI/UX project to digitize vehicle and equipment mobilization checklists, including offline use and integration with Vale’s MEV system.",
    "contentText": "The Vale App Checklist is a UI/UX project designed to digitize and streamline the vehicle and equipment mobilization checklist process.\n\nCurrently, this process is manual, relying on printed forms that are filled out in the field, scanned, and sent via email. The goal is to create a mobile application that enables digital checklists, even offline, storing data systematically and integrating with the MEV system.",
    "contentSections": [
      {
        "title": "Project Overview",
        "paragraphs": [
          "The **Vale App Checklist** is a UI/UX project designed to digitize and streamline the vehicle and equipment mobilization checklist process.",
          "Currently, this process is manual, relying on printed forms that are filled out in the field, scanned, and sent via email. The goal is to create a **mobile application** that enables digital checklists, even offline, storing data systematically and integrating with the **MEV system**."
        ]
      },
      {
        "title": "More about the project",
        "subsections": [
          {
            "title": "Main Objectives",
            "items": [
              { "label": "Automate the checklist process", "separator": ",", "text": "eliminating paper-based inefficiencies." },
              { "label": "Improve data accuracy", "separator": ",", "text": "by ensuring real-time digital entry and storage." },
              { "label": "Enable offline functionality", "separator": ",", "text": "allowing users to complete checklists without internet access." },
              { "label": "Enhance usability", "separator": ",", "text": "for field workers using older mobile devices." }
            ]
          },
          {
            "title": "Features",
            "items": [
              { "label": "Digital checklists", "separator": "", "text": "replacing manual paper forms." },
              { "label": "Offline mode", "separator": "", "text": "for seamless use in remote areas." },
              { "label": "Data synchronization", "separator": "", "text": "with the MEV system when online." },
              { "label": "User-friendly mobile interface", "separator": ",", "text": "optimized for industrial field conditions." }
            ]
          },
          {
            "title": "My Contributions",
            "items": [
              { "label": "User Flow & Wireframing", "text": "Designed streamlined user flows to simplify data entry and validation, ensuring an intuitive experience for field workers." },
              { "label": "UI/UX Design", "text": "Created a mobile-friendly interface, considering accessibility and ease of use for users operating in industrial environments." }
            ]
          }
        ],
        "closingParagraphs": [
          "By implementing these strategies, I helped transform a **manual, error-prone process into a digital, efficient, and scalable solution**, improving operational efficiency and data integrity."
        ]
      }
    ],
    "imageUrls": [
      "/manus-storage/vale-app-checklist_f5ebe52d.jpg"
    ],
    "role": "",
    "capabilities": [],
    "status": "partial",
    "sourceNote": ""
  },
  {
    "slug": "ebac-games",
    "number": "02",
    "title": "Ebac Games - UX Design",
    "category": "UX Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/Ebac-Games-UX-Design-1cefbf324d56808d9aaed26366073fee?pvs=25",
    "prototypeUrl": "https://www.figma.com/proto/C3ADxNjYOixVwcp9DXjHGX/EBAC-Games?page-id=9%3A1396&node-id=9-1411&viewport=1966%2C789%2C0.5&t=eVeqgu9G64YUh5TS-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=9%3A1411",
    "thumbnailUrl": "/manus-storage/ebac-games_ffca7d57.jpg",
    "summary": "A digital platform for indie mobile games, designed to help small studios reach players through an accessible catalog and a smooth purchase flow.",
    "contentText": "EBAC Games is a digital platform focused on indie mobile games, with the mission of giving visibility to small studios and independent developers, promoting unique and creative experiences in the gaming world.\n\nThe main goal of this project was to design an intuitive, accessible, and engaging digital experience that supports both players and game creators. To achieve this, we developed a website that emphasizes usability, a well-organized game catalog, and a smooth and secure purchasing flow.\n\nThrough research, benchmarking, user personas, and usability testing, we structured a user journey that prioritizes the discovery, promotion, and monetization of indie games. Developers can manage their content with ease, while users enjoy a seamless and enjoyable browsing experience.",
    "imageUrls": [
      "/manus-storage/ebac-games_ffca7d57.jpg"
    ],
    "role": "",
    "capabilities": [],
    "status": "partial",
    "sourceNote": ""
  },
  {
    "slug": "vocalmeet",
    "number": "03",
    "title": "Vocalmeet - UX/UI Design",
    "category": "UX/UI Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/Vocalmeet-UX-UI-Design-23efbf324d56801a8cb0e0658d5274dd?pvs=25",
    "prototypeUrl": "https://www.figma.com/proto/PY4dTAmWGvYdkQh7edr8O4/Memberlift---Vocalmeet?page-id=28%3A50&node-id=107-3400&viewport=-13638%2C-3936%2C0.25&t=qewCIVVuJ27e1nJJ-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1275%3A89876",
    "thumbnailUrl": "/manus-storage/vocalmeet-cover_15cba731.png",
    "summary": "A redesign of Vocalmeet’s CRM SaaS platform, focused on a scalable design system and more efficient user flows.",
    "contentText": "### Project Overview\n\nComplete redesign of a CRM SaaS platform developed by Vocalmeet, focused on creating a scalable Design System and improving the user experience. The project covered everything from stakeholder discovery to developer handoff.\n\nRole: UX/UI Design, Prototyping, Design System, Handoff\n\nTools: Figma\n\n### The Challenge\n\nThe platform’s user flows were lengthy and fragmented, creating unnecessary friction and slowing down task completion. Navigation between sections felt cumbersome, with users often taking more steps than needed to reach their goals. Additionally, the interface was outdated and inconsistent, largely due to the absence of a unified Design System. My objective was to streamline the experience by reducing steps, optimizing navigation, and introducing a modern, cohesive UI built on a scalable and reusable design foundation.\n\n### The Process\n\nDiscovery: Engaged with the CEO and key stakeholders to gain deep insights into business objectives and product vision.\n\nDefinition: Identified and documented critical user flows while establishing clear requirements and implementation priorities.\n\nDesign System: Developed a comprehensive, scalable Design System in Figma featuring reusable components, design tokens, and detailed documentation.\n\n### Prototype\n\nOpen the interactive prototype using the “View Prototype” link on this page.",
    "contentSections": [
      {
        "title": "Project Overview",
        "paragraphs": [
          "Complete redesign of a CRM SaaS platform developed by Vocalmeet, focused on creating a scalable Design System and improving the user experience. The project covered everything from stakeholder discovery to developer handoff."
        ],
        "fields": [
          { "label": "Role", "value": "UX/UI Design, Prototyping, Design System, Handoff" },
          { "label": "Tools", "value": "Figma" }
        ],
        "actionLabel": "View Prototype"
      },
      {
        "title": "The Challenge",
        "paragraphs": [
          "The platform’s user flows were lengthy and fragmented, creating unnecessary friction and slowing down task completion. Navigation between sections felt cumbersome, with users often taking more steps than needed to reach their goals. Additionally, the interface was outdated and inconsistent, largely due to the absence of a unified Design System. My objective was to streamline the experience by reducing steps, optimizing navigation, and introducing a modern, cohesive UI built on a scalable and reusable design foundation."
        ]
      },
      {
        "title": "The Process",
        "steps": [
          { "title": "Discovery", "description": "Engaged with the CEO and key stakeholders to gain deep insights into business objectives and product vision." },
          { "title": "Definition", "description": "Identified and documented critical user flows while establishing clear requirements and implementation priorities." },
          { "title": "Design System", "description": "Developed a comprehensive, scalable Design System in Figma featuring reusable components, design tokens, and detailed documentation." },
          { "title": "Prototyping", "description": "Created high-fidelity screen designs and interactive prototypes based on optimized user flows." },
          { "title": "Validation & Handoff", "description": "Tested solutions with stakeholders and provided the development team with thorough implementation documentation." }
        ]
      },
      {
        "title": "Discovery",
        "paragraphs": [
          "The discovery phase started with in-depth conversations with the CEO and the development team to understand the project scope, business goals, and the structure of the existing system. To guide the visual and interaction design, the CEO shared three leading SaaS platforms as benchmarks: Stripe, Pipedrive, and Relevance AI.",
          "To complement these insights, I conducted a focused desk research on these platforms to identify UX and UI best practices. The research highlighted effective user flows, design system structures, and interface patterns that could be adapted to our context. This process helped define guiding principles for a modern, intuitive, and scalable interface, ensuring that the redesign would not only improve usability but also align with industry standards and user expectations."
        ],
        "subsections": [
          {
            "title": "Stripe: Efficiency and Clarity in Checkout",
            "image": {
              "src": "/manus-storage/Stripe_178881b1.png",
              "alt": "Stripe analytics dashboard on a colorful gradient background"
            },
            "imagePosition": "before-title",
            "subsections": [
              { "title": "User Flow", "items": [
                { "label": "Linear progression", "text": "The payment process follows a logical sequence with progress indicators, making navigation easy." },
                { "label": "Simplified checkout", "text": "Stripe uses clear, fast payment flows with well-defined steps and instant feedback, minimizing user friction." },
                { "label": "Modular forms", "text": "Input fields are grouped logically with real-time validation, reducing errors and increasing user confidence." }
              ] },
              { "title": "Design System", "items": [
                { "label": "Reusable components", "text": "Stripe offers a library of customizable UI components, ensuring visual and functional consistency across the platform." },
                { "label": "Accessibility-focused", "text": "UI elements are designed for accessibility, including screen reader support and keyboard navigation." },
                { "label": "Responsive design", "text": "The interface adapts seamlessly to different devices, providing a consistent experience on desktop and mobile." }
              ] },
              { "title": "UX Best Practices", "items": [
                { "label": "Microinteractions", "text": "Subtle animations provide immediate feedback, enhancing overall user experience." },
                { "label": "Real-time feedback", "text": "Form fields validate input instantly, with clear success or error messages." },
                { "label": "User-centered design", "text": "Interfaces are intuitive and easy to navigate, focusing on user needs." }
              ] },
              { "title": "UI Elements & Forms", "items": [
                { "label": "Clear input fields", "text": "Well-labeled fields with adequate spacing." },
                { "label": "Highlighted action buttons", "text": "Primary buttons use contrasting colors for easy identification." },
                { "label": "Form validation", "text": "Error messages appear clearly near the relevant field, facilitating correction." }
              ] }
            ]
          },
          {
            "title": "Pipedrive: Productivity and Clarity in CRM",
            "image": {
              "src": "/manus-storage/Piperdrive_367a9b3e.png",
              "alt": "Pipedrive CRM sales pipeline displayed beside a mobile deal screen"
            },
            "dividerBefore": true,
            "imagePosition": "before-title",
            "subsections": [
              { "title": "User Flow", "items": [
                { "label": "Guided onboarding", "text": "Step-by-step onboarding helps users quickly get familiar with the platform." },
                { "label": "Intuitive navigation", "text": "Menus and options are organized logically, allowing easy access to key features." },
                { "label": "Quick actions", "text": "Drag-and-drop functionality enables users to complete tasks efficiently." }
              ] },
              { "title": "Design System", "items": [
                { "label": "Visual consistency", "text": "Consistent use of colors, typography, and icons across the platform strengthens visual identity." },
                { "label": "Reusable components", "text": "UI elements are designed for reuse, ensuring consistency and development efficiency." },
                { "label": "Accessibility", "text": "Designs prioritize accessibility, including adequate contrast and screen reader support." }
              ] },
              { "title": "UX Best Practices", "items": [
                { "label": "Clear feedback", "text": "User actions trigger visual and textual feedback indicating success or failure." },
                { "label": "Customization", "text": "Users can personalize the interface to fit their workflow, improving overall experience." },
                { "label": "Efficiency", "text": "Workflows are optimized for users to complete tasks quickly." }
              ] },
              { "title": "UI Elements & Forms", "items": [
                { "label": "Clear input fields", "text": "Well-labeled and spaced fields." },
                { "label": "Highlighted action buttons", "text": "Contrasting colors to emphasize primary actions." },
                { "label": "Form validation", "text": "Error messages are clear and close to the corresponding field." }
              ] }
            ]
          },
          {
            "title": "Relevance AI: Personalization and Interactivity",
            "image": {
              "src": "/manus-storage/RelevanceAI_b84eb1b2.png",
              "alt": "Relevance AI workforce builder showing connected tools and workflow configuration"
            },
            "dividerBefore": true,
            "imagePosition": "before-title",
            "subsections": [
              { "title": "User Flow", "items": [
                { "label": "Fixed sidebar navigation", "text": "Quick access to main features while maintaining context." },
                { "label": "Interactive visualizations", "text": "Charts and tables allow dynamic exploration of data." },
                { "label": "Data customization", "text": "Users can adjust data visualization to suit their needs." }
              ] },
              { "title": "Design System", "items": [
                { "label": "Clear visual identity", "text": "Consistent use of color and typography creates a strong, recognizable interface." },
                { "label": "Reusable components", "text": "UI elements are designed for reuse, ensuring consistency and development efficiency." },
                { "label": "Accessibility", "text": "Designs include adequate contrast and support for screen readers." }
              ] },
              { "title": "UX Best Practices", "items": [
                { "label": "Visual feedback", "text": "User actions are accompanied by clear visual indicators of success or failure." },
                { "label": "Customization", "text": "Users can personalize the interface to improve their experience." },
                { "label": "Interactivity", "text": "Interactive elements allow users to explore data and functionality dynamically." }
              ] },
              { "title": "UI Elements & Forms", "items": [
                { "label": "Clear input fields", "text": "Well-labeled fields with adequate spacing." },
                { "label": "Highlighted action buttons", "text": "Contrasting colors emphasize primary actions." },
                { "label": "Form validation", "text": "Error messages appear clearly near the relevant field for easy correction." }
              ] }
            ]
          }
        ]
      },
      {
        "title": "Definition",
        "paragraphs": [
          "Identified and documented critical user flows while establishing clear requirements and implementation priorities.",
          "The main goals of the redesign were:"
        ],
        "items": [
          { "label": "Simplify Navigation", "text": "The current interface had two sidebars creating confusion. We decided to remove one and consolidate into a single, intuitive sidebar." },
          { "label": "Cleaner Visual Design", "text": "Updated the interface to reflect the Vocalmeet brand colors, creating a modern and clean look." },
          { "label": "Optimized Data Presentation", "text": "Expanded information fields in tables, charts, and forms (expandable when needed) to make data more visible and actionable." },
          { "label": "Streamlined User Flows", "text": "Reduced lengthy flows from 6–10 clicks down to 1–3 clicks, significantly improving efficiency and user satisfaction." },
          { "label": "Clearer Information & Guidance", "text": "Enhanced hierarchy and labeling to provide users with clear, guided steps throughout the system." },
          { "label": "Consistency Across UI Elements", "text": "Standardized icons, buttons, and components to create a cohesive and intuitive experience." }
        ]
      },
      {
        "title": "Visual Impact",
        "items": [
          "Screenshots from the Vocalmeet CRM highlight the improvements in layout, color usage, and simplified flows.",
          "Key interactions now allow faster task completion with less cognitive load for users."
        ],
        "images": [
          { "src": "/manus-storage/ScreenShot2025-07-30at17.15.25_75defe51.png", "alt": "Vocalmeet CRM dashboard showing website activity and upcoming events" },
          { "src": "/manus-storage/ScreenShot2025-07-30at17.16.46_45f3e421.png", "alt": "Vocalmeet CRM general settings screen showing navigation and general settings panels" },
          { "src": "/manus-storage/ScreenShot2025-07-30at17.15.37_42ce54d6.png", "alt": "Vocalmeet CRM contacts list with filters, search, and contact records" },
          { "src": "/manus-storage/ScreenShot2025-07-30at17.18.25_73913821.png", "alt": "Vocalmeet website trash page with a warning dialog that the post must be restored before editing" }
        ]
      },
      {
        "title": "Design System",
        "images": [
          { "src": "/manus-storage/ColorSystem_83a273eb.png", "alt": "Vocalmeet Design System color palette showing primary, secondary, neutral, green, yellow, and red color tokens" },
          { "src": "/manus-storage/public/EffectsSystem_f4e6fee9.png", "alt": "Vocalmeet Design System effects reference showing elevation levels E0 through E10 and guidance for elevation, sunken, and glow effects" },
          { "src": "/manus-storage/public/TypographySystem_9a7cfdaa.png", "alt": "Vocalmeet Design System typography reference showing the Inter font family and heading styles H1 through H4" },
          { "src": "/manus-storage/public/RadiusSystem_fb078610.png", "alt": "Vocalmeet Design System radius reference showing corner-radius tokens from zero to fully rounded" },
          { "src": "/manus-storage/public/SpacingSystem_fac5e596.png", "alt": "Vocalmeet Design System spacing reference showing spacing tokens from 0 to 64" }
        ]
      },
      {
        "title": "Prototyping:",
        "paragraphs": [
          "The new design delivered a more modern, intuitive, and scalable experience. The Design System improved developer efficiency and visual consistency. Redesigned flows are currently being tested by internal users, with positive feedback on clarity and usability.",
          "This project taught me the value of starting with a solid Design System and maintaining regular validation with stakeholders. I learned how to better document UI patterns and improve collaboration with development teams."
        ],
        "images": [
          { "src": "/manus-storage/vocalmeet-macbook-pro-dashboard_df335599.png", "alt": "Vocalmeet CRM displayed on a MacBook Pro", "size": "large" },
          { "src": "/manus-storage/vocalmeet-contacts-people_5d08612c.png", "alt": "Vocalmeet CRM contacts and people list" },
          { "src": "/manus-storage/vocalmeet-export-contacts_c88fd56c.png", "alt": "Export contacts screen" },
          { "src": "/manus-storage/vocalmeet-image-selection_b8c7c9be.png", "alt": "Select images screen" },
          { "src": "/manus-storage/vocalmeet-contact-profile_9f452894.png", "alt": "Contact profile details" },
          { "src": "/manus-storage/vocalmeet-event-order_ee91449f.png", "alt": "Published registrants and event order" },
          { "src": "/manus-storage/vocalmeet-edit-billing_2cc2ea03.png", "alt": "Edit billing details for an event order" },
          { "src": "/manus-storage/vocalmeet-dashboard_741bbab0.png", "alt": "Vocalmeet CRM dashboard" },
          { "src": "/manus-storage/vocalmeet-import-field-mapping_f59b6673.png", "alt": "Import contacts field mapping screen" },
          { "src": "/manus-storage/vocalmeet-contact-orders_da75c599.png", "alt": "Contact orders list" }
        ]
      },
      {
        "title": "Results & Impact",
        "paragraphs": [
          "The new design delivered a more modern, intuitive, and scalable experience. The Design System improved developer efficiency and visual consistency. Redesigned flows are currently being tested by internal users, with positive feedback on clarity and usability."
        ]
      },
      {
        "title": "Key Learnings",
        "paragraphs": [
          "This project taught me the value of starting with a solid Design System and maintaining regular validation with stakeholders. I learned how to better document UI patterns and improve collaboration with development teams."
        ]
      },
      { "title": "View Prototype", "actionLabel": "View Prototype" }
    ],
    "imageUrls": [
      "/manus-storage/vocalmeet-cover_15cba731.png",
      "/manus-storage/vocalmeet-macbook-pro-dashboard_df335599.png",
      "/manus-storage/vocalmeet-contacts-people_5d08612c.png",
      "/manus-storage/vocalmeet-export-contacts_c88fd56c.png",
      "/manus-storage/vocalmeet-image-selection_b8c7c9be.png",
      "/manus-storage/vocalmeet-contact-profile_9f452894.png",
      "/manus-storage/vocalmeet-event-order_ee91449f.png",
      "/manus-storage/vocalmeet-edit-billing_2cc2ea03.png",
      "/manus-storage/vocalmeet-dashboard_741bbab0.png",
      "/manus-storage/vocalmeet-import-field-mapping_f59b6673.png",
      "/manus-storage/vocalmeet-contact-orders_da75c599.png"
    ],
    "role": "UX/UI Design, Prototyping, Design System, Handoff",
    "capabilities": [
      "UX/UI Design",
      "Prototyping",
      "Design System",
      "Handoff"
    ],
    "status": "complete",
    "sourceNote": ""
  },
  {
    "slug": "tim-smart-briefing",
    "number": "04",
    "title": "TIM Smart Briefing - UI/UX Design",
    "category": "UI/UX Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/TIM-Smart-Briefing-UI-UX-Design-1c4fbf324d5680b0a663c30dc99a5f12?pvs=25",
    "prototypeUrl": "https://www.figma.com/proto/kIAcZ757aEGmtzeXeHeHAw/TIM---Smart-Briefing?page-id=2%3A22&node-id=2098-1932&starting-point-node-id=2098%3A1932&t=tratkTOfTwM9Q4j2-1",
    "thumbnailUrl": "/manus-storage/tim-smart-briefing_e6729d48.jpg",
    "summary": "A platform concept to streamline briefing requests for design, marketing, and communications teams.",
    "contentText": "The Tim Smart Briefing is a UI/UX project aimed at optimizing the briefing workflow for design, marketing, and communication projects. The goal is to create an intuitive and efficient platform to capture essential information about project requests, ensuring that teams receive clear and well-structured instructions.",
    "contentSections": [
      {
        "title": "Project Overview",
        "paragraphs": [
          "The **Tim Smart Briefing** is a UI/UX project aimed at optimizing the briefing workflow for design, marketing, and communication projects. The goal is to create an intuitive and efficient platform to capture essential information about project requests, ensuring that teams receive clear and well-structured instructions."
        ],
        "actionLabel": "View Prototype"
      },
      {
        "title": "More about the project",
        "subsections": [
          {
            "title": "Main Objectives",
            "items": [
              { "label": "Standardize the briefing process", "separator": ",", "text": "reducing rework and communication failures." },
              { "label": "Automate information collection", "separator": ",", "text": "making the workflow faster and more organized." },
              { "label": "Improve collaboration", "separator": " ", "text": "between teams and clients by centralizing all information in one place." }
            ]
          },
          {
            "title": "Features",
            "items": [
              { "label": "Dynamic and interactive forms", "separator": " ", "text": "to collect detailed briefings." },
              { "label": "Integration with management tools", "separator": " ", "text": "such as Trello, Asana, or Monday.com." },
              { "label": "Centralized database", "separator": " ", "text": "for briefing and project history." },
              { "label": "User-friendly interface", "separator": " ", "text": "to facilitate use by different user profiles." }
            ]
          },
          {
            "title": "My Contributions",
            "items": [
              { "label": "Stakeholder Research & Interviews", "separator": ":", "text": "Conducted in-depth interviews with project managers, designers, and marketers to understand workflow bottlenecks, uncover pain points, and define functional requirements for an optimized briefing system." },
              { "label": "User Flow & Wireframing", "separator": ":", "text": "Mapped out user journeys to eliminate inefficiencies, designed low-fidelity wireframes to validate concepts, and iterated based on user feedback to refine the experience." },
              { "label": "UI/UX Design", "separator": ":", "text": "Developed a clean, accessible, and visually cohesive interface, ensuring a seamless user experience across different devices and user roles." },
              { "label": "Design System & Component Library", "separator": ":", "text": "Created a scalable design system with reusable components, establishing UI consistency, reducing design-developer handoff friction, and improving future scalability." }
            ]
          }
        ],
        "closingParagraphs": [
          "By implementing these strategies, I helped create a standardized, automated, and collaborative briefing process that streamlines project requests and improves team efficiency."
        ],
        "imagesPosition": "after-closing-paragraphs",
        "images": [
          { "src": "/tim-smart-briefing-tablet.webp", "alt": "TIM Smart Briefing project interface displayed on two tablets" },
          { "src": "/tim-smart-briefing-laptop.png", "alt": "TIM Smart Briefing project form displayed on a laptop in a workspace" },
          { "src": "/tim-smart-briefing-gpo.png", "alt": "TIM GPO initiative dashboard, project tracking, and portfolio screens arranged on a blue background" },
          { "src": "/tim-smart-briefing-iniciativas.png", "alt": "TIM GPO initiatives screen with search, filters, initiative status, and tracking table" },
          { "src": "/tim-smart-briefing-priorizacao.png", "alt": "TIM GPO prioritization screen showing total and consumed budgets alongside prioritized and unprioritized initiatives" }
        ]
      }
    ],
    "imageUrls": [
      "/manus-storage/tim-smart-briefing_e6729d48.jpg"
    ],
    "role": "",
    "capabilities": [],
    "status": "partial",
    "sourceNote": ""
  },
  {
    "slug": "vale-pelotization",
    "number": "05",
    "title": "Vale Pelotization - UI/UX Design",
    "category": "UI/UX Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/Vale-Pelotization-UI-UX-Design-1c4fbf324d56805a8936caa4d2ae6ab7?pvs=25",
    "prototypeUrl": "https://www.figma.com/proto/HtJ3qfYmUl6QbNLMUSS16N/Vale---Solu%C3%A7%C3%A3o-Integrada-Pelotiza%C3%A7%C3%A3o?page-id=8407%3A10&node-id=8407-11&p=f&viewport=177%2C261%2C0.02&t=H3OjbW5ZhQZt5J6o-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=8407%3A11&show-proto-sidebar=1",
    "thumbnailUrl": "/manus-storage/vale-pelotization_9f0940e8.jpg",
    "summary": "An integrated system concept to centralize monitoring and improve tracking across the pelletization project workflow.",
    "contentText": "The Vale Integrated Pelletization System is a UI/UX project aimed at centralizing and optimizing the monitoring of pelletization projects. The current process relies on dispersed tools such as Excel, Power Apps, Power BI, and email, making tracking inefficient. The goal is to create a single integrated system that streamlines project management from inception to completion, improving efficiency and collaboration.",
    "contentSections": [
      {
        "title": "Project Overview",
        "paragraphs": [
          "The **Vale Integrated Pelletization System** is a UI/UX project aimed at centralizing and optimizing the monitoring of pelletization projects. The current process relies on **dispersed tools** such as Excel, Power Apps, Power BI, and email, making tracking inefficient. The goal is to create a **single integrated system** that streamlines project management from inception to completion, improving efficiency and collaboration."
        ],
        "actionLabel": "View Prototype"
      },
      {
        "title": "More about the project",
        "subsections": [
          {
            "title": "Main Objectives",
            "items": [
              { "label": "Unify project tracking", "separator": ",", "text": "replacing fragmented tools with a centralized platform." },
              { "label": "Improve collaboration", "separator": " ", "text": "between teams by providing a shared, real-time interface." }
            ]
          },
          {
            "title": "Features",
            "items": [
              { "label": "User-friendly reporting tools", "separator": " ", "text": "for quick access to key metrics." },
              { "label": "Scalable architecture", "separator": " ", "text": "for future enhancements." }
            ]
          },
          {
            "title": "My Contributions",
            "items": [
              { "label": "User Flow & Wireframing", "separator": ":", "text": "Designed workflows to improve project monitoring and eliminate inefficiencies." },
              { "label": "UI/UX Design", "separator": ":", "text": "Created an intuitive interface that ensures ease of use across different user roles." },
              { "label": "Component Library", "separator": ":", "text": "Developed a **scalable UI framework**, ensuring consistency across the system and future adaptability." }
            ]
          }
        ],
        "closingParagraphs": [
          "By implementing these strategies, I helped transform **a fragmented, manual process into a streamlined, data-driven solution**, improving project oversight and operational efficiency."
        ]
      }
    ],
    "imageUrls": [
      "/manus-storage/vale-pelotization_9f0940e8.jpg"
    ],
    "role": "",
    "capabilities": [],
    "status": "partial",
    "sourceNote": ""
  },
  {
    "slug": "eletrobras-design-system",
    "number": "06",
    "title": "Eletrobras - Design System",
    "category": "Design System",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/Eletrobras-Design-System-1c4fbf324d5680a28ad8fa01b05be61b?pvs=25",
    "thumbnailUrl": "/manus-storage/eletrobras-design-system_43fde1e4.jpg",
    "summary": "A design system developed as part of Eletrobras’ digital transformation to standardize UI across multiple platforms.",
    "contentText": "As part of Eletrobras' digital transformation, I developed a Design System to unify and standardize the user interface (UI) across various platforms. The goal was to create a scalable, accessible, and efficient system that improved consistency and streamlined design and development processes.",
    "imageUrls": [
      "/manus-storage/eletrobras-design-system_43fde1e4.jpg"
    ],
    "role": "",
    "capabilities": [
      "UI/UX Design"
    ],
    "status": "partial",
    "sourceNote": ""
  },
  {
    "slug": "impar-design-system",
    "number": "07",
    "title": "Impar - Design System",
    "category": "Design System",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/Impar-Design-System-1c4fbf324d568095b254fe553695c385?pvs=25",
    "thumbnailUrl": "/manus-storage/impar-design-system_629dfa3c.jpg",
    "summary": "A design system for Impar’s Digital Workplace, focused on a cohesive, scalable, and accessible UI framework.",
    "contentText": "At Impar, I developed a **Design System** to enhance the user experience and streamline the design process for their **Digital Workplace** platform. This initiative aimed to create a cohesive, scalable, and accessible UI framework, improving collaboration, productivity, and usability across internal tools and applications.",
    "contentSections": [
      {
        "title": "Project Overview",
        "paragraphs": [
          "At Impar, I developed a **Design System** to enhance the user experience and streamline the design process for their **Digital Workplace** platform. This initiative aimed to create a cohesive, scalable, and accessible UI framework, improving collaboration, productivity, and usability across internal tools and applications."
        ]
      },
      {
        "title": "More about the project",
        "subsections": [
          {
            "title": "Problem",
            "paragraphs": ["Impar’s internal digital tools were developed independently, leading to:"],
            "items": [
              "**Inconsistent UI components**, affecting usability and adoption",
              "**Redundant work for designers and developers**, slowing down releases",
              "**Limited accessibility compliance**, making some tools harder to use",
              "**Fragmented user experience**, reducing employee productivity",
              "**Two weeks to fulfill the demand** for creating the Digital Workplace"
            ]
          },
          {
            "title": "Solution",
            "paragraphs": ["I designed and implemented a **comprehensive Design System** that established:"],
            "items": [
              "A **unified design language** (typography, colors, spacing, and components)",
              "A **scalable component library** (buttons, inputs, tables, modals, navigation, etc.)",
              "**Accessibility standards** following **WCAG** guidelines",
              "**Design documentation** to ensure alignment between design and development teams"
            ]
          },
          {
            "title": "Process",
            "items": [
              { "label": "1 - Research & Audit", "separator": ":", "text": "Assessed existing UI inconsistencies and gathered insights from stakeholders." },
              { "label": "2 - Design & Prototyping", "separator": ":", "text": "Created **reusable components** in **Figma**, ensuring modularity and scalability." },
              { "label": "3 - Documentation & Guidelines", "separator": ":", "text": "Developed **best practices for usage, accessibility, and design consistency**." },
              { "label": "4 - Implementation & Handoff", "separator": ":", "text": "Worked closely with developers for integration." }
            ]
          },
          {
            "title": "Results",
            "paragraphs": ["With the new Design System, the average delivery time dropped from **2 weeks to just 2 days**. Beyond speed, the system also brought:"],
            "items": [
              "Reduction of rework and inconsistencies;",
              "Increased productivity and ability for the team to focus on strategic problems instead of redoing UI;",
              "A scalable foundation for future product evolutions."
            ]
          }
        ]
      }
    ],
    "imageUrls": [
      "/manus-storage/impar-design-system_629dfa3c.jpg"
    ],
    "role": "",
    "capabilities": [
      "Design System",
      "UX",
      "Cohesive, scalable, and accessible UI framework"
    ],
    "status": "partial",
    "sourceNote": ""
  },
  {
    "slug": "ccr-ux-ui",
    "number": "08",
    "title": "CCR - UI/UX Design",
    "category": "UI/UX Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/CCR-UI-UX-Design-1c3fbf324d5680ba924dce8cdd21f2a4?pvs=25",
    "thumbnailUrl": "/manus-storage/ccr-ux-ui_3e7acf88.jpg",
    "summary": "",
    "contentText": "",
    "imageUrls": [
      "/manus-storage/ccr-ux-ui_3e7acf88.jpg"
    ],
    "role": "",
    "capabilities": [],
    "status": "partial",
    "sourceNote": "The public Notion page did not expose the detailed case content during this review. Open the original page to see whether more information is available."
  },
  {
    "slug": "agibank-ux-ui",
    "number": "09",
    "title": "AGIBANK - UI/UX Design",
    "category": "UI/UX Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/AGIBANK-UI-UX-Desgin-1c4fbf324d56804ead21cfd0a126872a?pvs=25",
    "thumbnailUrl": "/manus-storage/agibank-ux-ui_e1fc8ec8.jpg",
    "summary": "",
    "contentText": "",
    "imageUrls": [
      "/manus-storage/agibank-ux-ui_e1fc8ec8.jpg"
    ],
    "role": "",
    "capabilities": [],
    "status": "partial",
    "sourceNote": "The public Notion page did not expose the detailed case content during this review. Open the original page to see whether more information is available."
  },
  {
    "slug": "brasil-center-ux-ui",
    "number": "10",
    "title": "Brasil Center - UI/UX Design",
    "category": "UI/UX Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/Brasil-Center-UI-UX-Design-1c4fbf324d568040be85c6cbd88e4990?pvs=25",
    "thumbnailUrl": "/manus-storage/brasil-center-ux-ui_e80439af.jpg",
    "summary": "",
    "contentText": "",
    "imageUrls": [
      "/manus-storage/brasil-center-ux-ui_e80439af.jpg"
    ],
    "role": "",
    "capabilities": [],
    "status": "partial",
    "sourceNote": "The public Notion page did not expose the detailed case content during this review. Open the original page to see whether more information is available."
  },
  {
    "slug": "prio-ui-design",
    "number": "11",
    "title": "Prio - UI Design",
    "category": "UI Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/Prio-UI-Design-1c3fbf324d5680c49106edab42b917b6?pvs=25",
    "thumbnailUrl": "/manus-storage/prio-ui-design_47c004f9.jpg",
    "summary": "",
    "contentText": "",
    "imageUrls": [
      "/manus-storage/prio-ui-design_47c004f9.jpg"
    ],
    "role": "",
    "capabilities": [],
    "status": "partial",
    "sourceNote": "The public Notion page did not expose the detailed case content during this review. Open the original page to see whether more information is available."
  },
  {
    "slug": "petragold-ui-design",
    "number": "12",
    "title": "PetraGold - UI Design",
    "category": "UI Design",
    "sourceUrl": "https://dull-eocursor-04c.notion.site/PetraGold-UI-Design-1c6fbf324d56807fa29bf299cdfb88e3?pvs=25",
    "thumbnailUrl": "/manus-storage/petragold-ui-design_4e37bde9.jpg",
    "summary": "",
    "contentText": "",
    "imageUrls": [
      "/manus-storage/petragold-ui-design_4e37bde9.jpg"
    ],
    "role": "",
    "capabilities": [],
    "status": "partial",
    "sourceNote": "The public Notion page did not expose the detailed case content during this review. Open the original page to see whether more information is available."
  }
];

export const linkedinUrl = "https://www.linkedin.com/in/rodrigo-cafiero";
