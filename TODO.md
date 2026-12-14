# TODO — Rodrigo Cafiero UX/UI Portfolio

- [x] **Portfolio foundation and visual direction**
  - Personal UX/UI portfolio adapted from the supplied Rexon reference at `https://www.hiveart.xyz/rexon/rexon/index.html`, using the responsive charcoal/mint visual system.

- [x] **English interface, supplied biography, and LinkedIn contacts**
  - Keep the entire interface and metadata in English.
  - Use the supplied “Hi, I’m Rodrigo Cafiero”, “UI/UX Designer”, and “Designers, Interactive Design, User experience and Wireframing” text.
  - Preserve verbatim: “UI/UX Designer with over 10 years of experience in creating intuitive and scalable interfaces, combining visual design, usability, and accessibility to enhance digital product conversion. Specialist in Design Systems, Interactive Prototyping, Usability Testing, and Motion Design, working on projects for mobile apps, web platforms, and internal systems. Extensive experience in the financial, healthcare, and technology sectors, ensuring consistency and efficiency in user experience. Advanced proficiency in Figma, Adobe XD, Sketch, Design Thinking, Lean UX, HTML, and CSS, along with agile practices for digital product development. Open to challenges as a Lead UI Designer or Senior Analyst, with a preference for remote opportunities.”
  - The About “Connect with me on LinkedIn” link, the “Connect on LinkedIn” contact button, and the footer “LINKEDIN” link use `https://www.linkedin.com/in/rodrigo-cafiero` with no trailing slash; preserve their text, arrow icons, and styling.

- [x] **Twelve portfolio cards and internal case pages**
  - Change “Atuação” to “Portfolio” and “CONTEXTOS DE PRODUTO” to “PORTFOLIO”. Show Vale - App Checklist - UX/UI Design; Ebac Games - UX Design; Vocalmeet - UX/UI Design; TIM Smart Briefing - UI/UX Design; Vale Pelotization - UI/UX Design; Eletrobras - Design System; Impar - Design System; CCR - UX/UI Design; AGIBANK - UI/UX Design; Brasil Center - UI/UX Design; Prio - UI Design; PetraGold - UI Design.
  - Show three cards per row on desktop and reduce columns responsively on smaller screens. Each card opens an internal case page.
  - Use source information from each respective public Notion page; do not invent case details when source information is unavailable.

- [x] **Full portrait treatment and wordmark**
  - Use Rodrigo’s supplied beach portrait in the complete original 2:3 frame, with animated mint-green squares behind it.
  - The wordmark contains only “Rodrigo Cafiero”, preceded by a mint dot.

- [x] **Dynamic detail routing and static fallback**
  - Register `/portfolio/:slug` in Wouter and `client/public/manus-routes.json`, and configure the static `/portfolio/*` fallback for case URLs. Do not publish unless requested.

- [x] **Vocalmeet: complete explanatory text and prototype actions**
  - Copy all explanatory text from the attached `pasted_content.txt` into the English case page, preserving the wording, headings, paragraphs, and lists.
  - Include Project Overview, Role, Tools, The Challenge, The Process with all five steps (Discovery, Definition, Design System, Prototyping, Validation & Handoff), the complete Discovery narrative and the Stripe, Pipedrive, and Relevance AI benchmark details, Definition with all six redesign goals, Visual Impact, the Design System heading, Prototyping, Results & Impact, Key Learnings, and View Prototype.
  - Render the first “View Prototype” CTA after Role and Tools, before The Challenge, and retain the final prototype CTA. Both use the exact existing public Figma URL.

- [x] **Vocalmeet: copy all source case images into the website**
  - Include the 11 case images embedded in the Notion page, in source order: `Cover.png`, `MacBook_Pro_16_copy.png`, `Contacts___People.png`, `Contacts___People___Export___Create_new_export.png`, `Select_images.png`, `Contacts___People___People_Information___Person.png`, `Published___Registrants_Simple___Create_an_event_Order.png`, `Published___Registrants_Simple___Create_an_event_Order___Edit_Billing.png`, `Dashboard.png`, `Contacts___People___Import___Create_New_import___Field_mapping.png`, and `Contacts___People___Orders.png`.
  - Reuse the already stored Cover as the card thumbnail and gallery lead image; store and display all other source images in the case gallery. Do not add the workspace avatar or yellow link icon as case imagery.

- [x] **Vocalmeet: single-column page and no visible Notion link**
  - Render the Vocalmeet page in one column throughout; do not show a side metadata/content column.
  - Remove “View original case on Notion” from the Vocalmeet page. Keep the user-requested Figma prototype CTA. Do not change layout or visible source links on the other 11 cases.

- [x] **Vocalmeet: supplied Stripe benchmark image**
  - Place the supplied `Stripe.png` image directly below the “Stripe: Efficiency and Clarity in Checkout” title, before the subsection details; preserve the image proportions and keep the existing content order.

- [x] **Site-wide paragraph typography**
  - Set the font size of every `<p>` element across the entire website to exactly 16px on desktop and mobile, overriding component-specific and responsive paragraph sizes; leave non-paragraph text unchanged.

- [x] **Internal portfolio page text and site-wide list items**
  - Use 16px for body text on every internal portfolio page on desktop and mobile, including content lists, Role/Tools field labels and values, and every `<li>` element throughout the site.

- [x] **Uppercase header wordmark**
  - Display the existing “Rodrigo Cafiero” name in the main header logo in uppercase; preserve the existing name, mint dot and other navigation labels.

- [x] **Vocalmeet: supplied Pipedrive benchmark image**
  - Place the supplied `Piperdrive.png` immediately before the “Pipedrive: Productivity and Clarity in CRM” heading in the Discovery benchmark content; preserve the image proportions and all existing text and subsection order.

- [x] **Vocalmeet: supplied Relevance AI benchmark image**
  - Place the supplied `RelevanceAI.png` immediately before the “Relevance AI: Personalization and Interactivity” heading in the Discovery benchmark content; preserve the image proportions and all existing text and subsection order.

- [x] **Vocalmeet: user-supplied Visual Impact screenshot**
  - Include the attached `ScreenShot2025-07-30at17.15.25.png` in the “Visual Impact” section, after its existing explanatory points; preserve its proportions and retain the existing text.

- [x] **Vocalmeet: second Visual Impact screenshot**
  - Append the newly attached `ScreenShot2025-07-30at17.16.46.png` as the second image in the existing “Visual Impact” section, after the dashboard screenshot; preserve both image proportions and the existing text.

- [x] **Vocalmeet: Stripe benchmark image position and benchmark dividers**
  - Place the existing Stripe image immediately above “Stripe: Efficiency and Clarity in Checkout”.
  - Separate the Stripe, Pipedrive, and Relevance AI benchmark subsections with thin horizontal rules matching the divider used above “Definition”.

- [x] **Vocalmeet: additional Visual Impact image**
  - Add the supplied `ScreenShot2025-07-30at17.15.37.png` to the existing Visual Impact image group after the two screenshots already included, preserving the image's aspect ratio.

- [x] **Vocalmeet: larger first Prototyping image**
  - Make the first image in the Prototyping section larger on desktop while preserving its full aspect ratio and fitting smaller viewports responsively.

- [x] **Vocalmeet: align Prototyping image card**
  - Make the outer card/figure for the first Prototyping image the same width as the other gallery cards; keep the image itself filling the card, uncropped, and at its natural aspect ratio.

- [x] **Vocalmeet: another Visual Impact screenshot**
  - Append the supplied `ScreenShot2025-07-30at17.18.25.png` after all currently included Visual Impact screenshots, preserving the previous images, narrative, and image proportions.

- [x] **Vocalmeet portfolio-card image framing**
  - Preserve the existing third project card and `vocalmeet-cover_15cba731.png` asset. Align the cover image so its left-side text remains visible within the card crop, without changing image behavior for other projects.

- [x] **Shared single-column layout for all portfolio case pages**
  - Apply the Vocalmeet internal page's single-column layout and consistent page hierarchy to every `/portfolio/:slug` detail page.
  - Preserve each case's own title, summary, metadata, narrative, images and image order, prototype or other calls to action, and source links; do not copy Vocalmeet's text or images onto other cases or invent missing details.
  - Keep Vocalmeet's intentional omission of its visible Notion source link, while retaining the existing source links on the other cases.


- [x] **Ebac Games lead image**
  - Preserve the complete `/manus-storage/ebac-games_ffca7d57.jpg` capture without cropping, at responsive full card width and its natural tall aspect ratio; allow the lead card to grow to the full image height.
  - Scope the sizing behavior to the Ebac Games lead image so the other portfolio case galleries remain unchanged.


- [x] **Vale - App Checklist case content and structure**
  - Add the supplied overview text: “The **Vale App Checklist** is a UI/UX project designed to digitize and streamline the vehicle and equipment mobilization checklist process. Currently, this process is manual, relying on printed forms that are filled out in the field, scanned, and sent via email. The goal is to create a **mobile application** that enables digital checklists, even offline, storing data systematically and integrating with the **MEV system**.”
  - Under “More about the project,” include “Main Objectives” with all four items: “Automate the checklist process, eliminating paper-based inefficiencies”; “Improve data accuracy by ensuring real-time digital entry and storage”; “Enable offline functionality, allowing users to complete checklists without internet access”; and “Enhance usability for field workers using older mobile devices.”
  - Include “Features” with all four items: “Digital checklists replacing manual paper forms”; “Offline mode for seamless use in remote areas”; “Data synchronization with the MEV system when online”; and “User-friendly mobile interface, optimized for industrial field conditions.”
  - Include “My Contributions” with both supplied descriptions: “User Flow & Wireframing: Designed streamlined user flows to simplify data entry and validation, ensuring an intuitive experience for field workers”; and “UI/UX Design: Created a mobile-friendly interface, considering accessibility and ease of use for users operating in industrial environments.”
  - Include the closing statement: “By implementing these strategies, I helped transform a **manual, error-prone process into a digital, efficient, and scalable solution**, improving operational efficiency and data integrity.”
  - Use the same case-section hierarchy, typography, spacing, and single-column layout as the Vocalmeet detail page. Preserve Vale’s existing title, summary, image, route, and Notion source link; do not replace them with Vocalmeet content or assets.


- [x] **Vale detail-page Notion link visibility**
  - Remove the visible “View original case on Notion” link from `/portfolio/vale-app-checklist` only.
  - Keep the “CASE STUDY” label, Vale’s source URL in its project record, all case text/images, and Notion source links on every other case page unchanged.


- [x] **Vale App Checklist presentation**
  - Include the user-provided “UX/UI Design - App MEV” Google Slides deck on `/portfolio/vale-app-checklist` in a responsive 16:9, read-only viewer.
  - Start the viewer on the supplied slide `id.g349534adf13_0_46` and provide an “Open presentation” link to the original deck: `https://docs.google.com/presentation/d/1I3p16tpKPqn6Mj03_7Yx-N1_v5XBJraYb5JLF6flDvM/edit?slide=id.g349534adf13_0_46#slide=id.g349534adf13_0_46`.
  - Keep Vale’s current overview, objectives, features, contributions, images, route and other source-link behavior unchanged; do not add this presentation to other project pages or edit the deck itself.

- [x] **TIM Smart Briefing: imagens após o encerramento do projeto**
  - Incluir `25083318_i_tablet_10copy.webp` e `7426114_3617505copy.png` em `/portfolio/tim-smart-briefing`, imediatamente após o parágrafo de conclusão iniciado por “By implementing these strategies”; preservar as imagens inteiras, responsivas e no mesmo padrão visual dos demais cases, mantendo o texto e o botão View Prototype.

- [x] **Imagens sem moldura nos cases Vocalmeet e TIM**
  - Remover borda, fundo e moldura dos contêineres de imagem desses dois cases; preservar proporções, responsividade, ordem e imagens de todos os demais projetos.

- [x] **Alinhamento do botão View Prototype no case Ebac Games**
  - Alinhar o botão ao fluxo do texto principal do case, mantendo o link e o estilo do botão.

- [x] **TIM Smart Briefing: terceira imagem fornecida**
  - Incluir `PortifolioTIM-GPOcopy.png` depois das duas imagens existentes no grupo posicionado após o parágrafo de conclusão do case TIM; manter as três imagens responsivas e sem alterar o texto.


- [x] **TIM Smart Briefing: captura da tela Iniciativas**
  - Adicionar `Home-Iniciativas2.png` como `/tim-smart-briefing-iniciativas.png` depois da imagem GPO, no fim da galeria após o parágrafo de conclusão de `/portfolio/tim-smart-briefing`, preservando proporções e conteúdo existente.


- [x] **TIM Smart Briefing: captura da tela Priorização**
  - Adicionar `Home-Priorização2.png` como `/tim-smart-briefing-priorizacao.png` depois da tela Iniciativas, no fim da galeria de `/portfolio/tim-smart-briefing`, preservando proporções e conteúdo existente.
