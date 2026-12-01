# Plan — Rodrigo Lanzadera UX/UI Portfolio

## Scope and content
The entire website interface and metadata remain in English. Preserve Rodrigo’s supplied biography, title, and tagline exactly; all contact links point to his LinkedIn profile.

Show 12 projects in a three-column desktop grid with responsive reductions on smaller screens. Each card opens an internal `/portfolio/:slug` case page. Use the names, images, text, and source links available from each public Notion project; do not invent missing case details. Navigation, fallback screens, and calls to action remain in English.

## Vocalmeet case
Use the complete text in the user-provided `pasted_content.txt` and preserve its explanatory details, labels, paragraphs, and lists. The page order is: Project Overview, Role, Tools, View Prototype CTA, The Challenge, The Process (Discovery, Definition, Design System, Prototyping, Validation & Handoff), detailed Discovery and the three benchmark groups (Stripe, Pipedrive, Relevance AI), Definition and its six goals, Visual Impact, Design System heading, Prototyping, Results & Impact, Key Learnings, and the final View Prototype CTA.

Use all 11 embedded case images from the Notion page: `Cover.png`, `MacBook_Pro_16_copy.png`, `Contacts___People.png`, `Contacts___People___Export___Create_new_export.png`, `Select_images.png`, `Contacts___People___People_Information___Person.png`, `Published___Registrants_Simple___Create_an_event_Order.png`, `Published___Registrants_Simple___Create_an_event_Order___Edit_Billing.png`, `Dashboard.png`, `Contacts___People___Import___Create_New_import___Field_mapping.png`, and `Contacts___People___Orders.png`. Reuse the existing `Cover.png` asset as thumbnail/lead image and add the remaining source images to the gallery in page order. Exclude Rodrigo’s workspace avatar and the yellow prototype icon; they are not case imagery.

Keep the public Figma prototype action. Use the same single-column detail-page layout and page hierarchy across all 12 portfolio cases, based on Vocalmeet. Preserve each project's own title, summary, metadata, narrative, images, prototype/other calls to action, and source links. Keep Vocalmeet's case-specific behavior of omitting the visible “View original case on Notion” link; retain the source link on other cases.

The prototype destination is `https://www.figma.com/proto/PY4dTAmWGvYdkQh7edr8O4/Memberlift---Vocalmeet?page-id=28%3A50&node-id=107-3400&viewport=-13638%2C-3936%2C0.25&t=qewCIVVuJ27e1nJJ-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1275%3A89876`.

## Visual direction and implementation
Retain the established Rexon-inspired charcoal/mint visual system, image-led cards, and editorial type. Keep Rodrigo’s supplied beach portrait complete and uncropped in its original 2:3 frame; mint squares behind it move subtly on hover and honor reduced-motion preferences. The wordmark is “Rodrigo Lanzadera” preceded by one mint dot.

The project is a static React/TypeScript/Vite site. `client/src/data/portfolioProjects.ts` stores typed project text, nested sections, images, and external links; `Home.tsx` renders the landing page; `PortfolioDetail.tsx` renders dynamic case routes; `index.css` defines the responsive layout and structured Vocalmeet content. `client/public/manus-routes.json` declares `/` and `/portfolio/:slug`. A static `/portfolio/*` fallback supports direct case URLs after future publication. The website must not be published unless explicitly requested.

## Project structure
- `client/src/pages/Home.tsx` — landing page, biography, portfolio grid, services, skills, and contacts.
- `client/src/pages/PortfolioDetail.tsx` — dynamic case pages, nested structured content, prototype links, and image galleries.
- `client/src/data/portfolioProjects.ts` — typed records for all 12 cases.
- `client/src/index.css` — theme, three-card desktop grid, portrait, and case-page styles.
- `client/public/manus-routes.json` — page route manifest.


## Source references
- Public Vocalmeet Notion case: https://dull-eocursor-04c.notion.site/Vocalmeet-UX-UI-Design-23efbf324d56801a8cb0e0658d5274dd
- User-provided detailed text: `/home/ubuntu/upload/pasted_content.txt`


Add the user-provided Stripe image directly below the “Stripe: Efficiency and Clarity in Checkout” heading in the Vocalmeet Discovery benchmarks, preserving its original aspect ratio and keeping all surrounding copy and order intact.


## Paragraph typography
Set every `<p>` element across the website to 16px on desktop and mobile, overriding any component-specific or responsive paragraph sizes while leaving non-paragraph text styles unchanged.


## Internal page text and wordmark
Keep case-study body copy at 16px on desktop and mobile, including paragraphs, list items, and Role/Tools field labels and values. Display the existing “Rodrigo Lanzadera” header wordmark in uppercase without changing its text content or the other navigation labels.


## Pipedrive benchmark image
Add the user-supplied `Piperdrive.png` image to the Vocalmeet Discovery benchmarks immediately before the exact heading “Pipedrive: Productivity and Clarity in CRM”. Preserve its original aspect ratio and the existing heading, text, and subsection order.


## Relevance AI benchmark image
Add the user-supplied `RelevanceAI.png` image to the Vocalmeet Discovery benchmarks immediately before the exact heading “Relevance AI: Personalization and Interactivity”. Preserve its original aspect ratio and existing content order.


## Visual Impact image
Place the user-supplied `ScreenShot2025-07-30at17.15.25.png` within the Vocalmeet “Visual Impact” section, after its existing text/list. Preserve the image proportions and keep all existing narrative content.


## Second Visual Impact image
Append the user-supplied `ScreenShot2025-07-30at17.16.46.png` as the second image in the existing Vocalmeet “Visual Impact” image group, after the previously supplied dashboard screenshot. Preserve both images' aspect ratios and retain the existing narrative.


## Vocalmeet benchmark and showcase refinements
Move the existing user-provided Stripe image above the “Stripe: Efficiency and Clarity in Checkout” heading. Add thin horizontal dividers between the Stripe, Pipedrive, and Relevance AI benchmark subsections, matching the fine rule used between the main case sections (such as above Definition). Append the new user-supplied `ScreenShot2025-07-30at17.15.37.png` to the existing Visual Impact image group. Give the first image in Prototyping a wider desktop presentation while preserving its aspect ratio and keeping it responsive on smaller screens.


## Preview edit: Prototyping image card sizing
For the referenced `.case-inline-image-large > img` in `/portfolio/vocalmeet`, match the outer gallery figure width to the other gallery cards. Keep the source image at full available card width, uncropped, with its aspect ratio preserved.


## Additional Visual Impact capture
Append the newly supplied `ScreenShot2025-07-30at17.18.25.png` to the end of the existing Visual Impact image group, after the screenshots already present. Preserve all prior images and the new image's original aspect ratio.


## Vocalmeet portfolio-card framing
Keep the existing portfolio card, cover asset, and card order. Add a slug-specific image-position treatment for the Vocalmeet thumbnail: anchor the cover to its left edge within the existing `object-fit: cover` frame, so the text on the cover’s left is retained and any crop comes from the opposite edge. Preserve all other project cards and their current image behavior.


## Ebac Games lead image
Keep the full Ebac Games lead capture uncropped at its natural aspect ratio. Let its card grow to the full image height rather than constraining the image to a landscape box; apply this only to the Ebac Games lead image.


## Vale - App Checklist case content
For `/portfolio/vale-app-checklist`, preserve the existing title, summary, lead image, route, and source link. Render the supplied overview paragraphs followed by “More about the project,” with “Main Objectives,” “Features,” and “My Contributions” as nested subsections and the supplied closing impact statement after those lists. Reuse the existing structured case renderer and the shared single-column layout; do not replace Vocalmeet’s page structure or copy its content, prototype, or images.


## Vale source-link visibility
On `/portfolio/vale-app-checklist`, omit the visible “View original case on Notion” anchor from the case-study aside while retaining its case-study label, all case content, stored source URL, and source links on every other project page.


## Vale project presentation
Store the user-provided “UX/UI Design - App MEV” deck URL on the Vale project record. After the case narrative, show it in a responsive 16:9 Google Slides viewer starting at the supplied slide, with an accessible title and a separate “Open presentation” link to the original deck. Keep existing case content, assets, route, source-link visibility rules, and all other projects unchanged; do not edit the Google Slides deck.
