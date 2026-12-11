# Changelog

- 2026-12-11: Campus page reworked around the campus demo (v1.57). Hero unchanged. 01: demo link and chosen-minimum wording. 02: campus demo embed (campusmind.io/campus-demo/?embed=1, 1,100px), three questions, What's used / What's needed (tracked today) / What's helping (planned), privacy line, panel feedback link. 03: "With Campus Mind" column highlighted with a gold star. 04: January Semester Challenge → fall pilot interest list → fall 2027 campus pilot. 05 FAQ: free class check-in and Semester Challenge, no made-up pilot numbers, new questions on the campus demo and instructors' results (structured data rebuilt). 06: "Bring it to your campus" with a copyable faculty invite email, interest list, panel and share. 07: form becomes the fall pilot interest list (same fields). 08: panel reviewing the campus demo. campus-request email updated (needs redeploy).
- 2026-12-11: Students: "parts" → "dimensions" (hero, 01, wheel labels, PDF buttons); 03 professor sees totals "once enough students have checked in (at least 5)"; 04 student check-in "about 2 minutes" (text and share email), professor link "Try the live class check-in demo →" (was Join the pilot).
- 2026-12-11: Semester Challenge "opens in January" (Faculty 05b, 06, syllabus-signup email).
- 2026-12-11: Blog end-of-post box: faculty button "Lead a free class check-in" goes straight to campusmind.io/launch/ (event `blog_faculty_launch`); "Try the demo →" to the Faculty page demo; "Free for faculty, no account needed." Post bar: faculty line "Try the demo →", campus leaders line "See what support works →".
- 2026-12-11: Home 03 and 05: campus button "See what support works"; start-card buttons centered and wrap cleanly on tablet, "check-in" no longer breaks at the hyphen (v1.56).
- 2026-12-11: Home 01, 04, 05: "Lead a free class check-in" (campusmind.io/launch/), "Watch the demo"; campus card lowered to /campus/; privacy minimum wording; Home 02 wheel label "dimensions".
- 2026-12-11: Faculty hero and 01: "parts" → "dimensions" (Reva's feedback).
- 2026-12-11: Faculty page for the free class check-in and Semester Challenge (v1.55): hero button to campusmind.io/launch/ with Faculty sign in and Request to join links; 02 embeds the interactive demo (campusmind.io/demo/?embed=1) in place of the video; 05b path check-in → Semester Challenge → campus; 06 Semester Challenge card; 06b checkbox "Tell me when the Semester Challenge opens". Styles fd-account, fd-demo, fd-steps, ws-two, ws-camp.
- 2026-12-11: syllabus-signup email invites faculty to lead a free class check-in (not yet redeployed).
- 2026-12-11: Campus changes (v1.56) built and then reverted; Campus is on hold until the campus demo is embedded.
- 2026-12-08: Blog post bar (`blog/post-bar.html`, v1.54): theme label on the left, a line and link on the right, picked by each post's theme (list in `docs/blog-bar-themes.md`).
- 2026-12-08: Blog CTA: both cards keep button and link on one row, aligned at the bottom; faculty button now "Try it in your class" (v1.53).
- 2026-12-08: Blog CTA student card: check-in button goes to /students/#check-in; new "Explore resources" link to /students/#explore-resources.
- 2026-12-08: Campus Section 1: tabs and the Campus view show before the script runs (Grigora editor).
- 2026-12-08: Students Section 2 and Home Section 2 headline: "How's life outside class?"
- 2026-12-08: Students hero: "Tap what's on your mind." shows even before the script runs (Grigora editor preview).
- 2026-12-08: Home hero compact picks on tablets too, up to 900px (v1.52).
- 2026-12-08: Home hero phone layout made to win over the CSS copies in later blocks (v1.51).
- 2026-12-08: Home hero picks on phones: icon and title share a row, link follows the sentence (v1.50). Student line matches the live wording.
- 2026-12-08: Campus FAQ reorganized into Getting started, The fall campus pilot, Privacy and setup, For faculty; planned features marked (v1.49).
- 2026-12-08: "Heavy" wording replaced across Campus, Home, Students, Faculty, About and the blog CTA with positive wording (find the right help, tailored suggestions to try, what helps). Left as is: the Faculty hero's sample app screens (they match the app), the privacy policy and the founder quote.
- 2026-12-08: Campus hero map: Spiritual now leads to a success advisor (purpose).
- 2026-12-08: Campus hero option `00-hero-journey.html` (v1.48): eight pathways in a student's mind open into an interactive hex-tile campus. For review; the live hero is still `00-hero.html`.
- 2026-12-08: Campus hero headline runs full width on one line on desktop (v1.47).
- 2026-12-08: Campus page (`/campus/`, folder renamed from `campuses/`) rebuilt to follow the new Home (styles v1.46): mind map hero, three views, what helps, comparison, pilot, FAQ, stacked calls to action, request form, Campus Advisory Panel. The campus sees which support is used, never what feels heavy. The request form's Supabase table and function are live.
- 2026-12-08: Faculty page rebuilt as 8 sections: hero with the check-in slideshow, How it works, Check in together, Less on your shoulders, Why early, What we heard, Start next semester with the syllabus form, Campus Advisory Panel. What we heard spacing and labels fixed (styles v1.45, heading margins now forced); Ways to start kept as Section 5b. See your class and Start small moved to `drafts/faculty-retired/`. Not live yet.
- 2026-12-08: Eight-parts student handout rebuilt in code: `assets/students/eight-parts.html` prints to a two-page Letter PDF (`campus-mind-eight-parts.pdf`, same name as the one in Grigora Files). Same wording. Not uploaded yet.
- 2026-12-08: Faculty Development renamed Faculty (`/faculty/`); folder is now `faculty/` and all section links point to `/faculty/`. Hero: "For faculty", 30-second demo. Redirect from /facultydevelopment pending. Not live yet.
- 2026-12-08: New audience Home (styles v1.42), six sections in `home-audience/`: hero with three paths, faculty, students, campuses, privacy, where to start. The campus view shows which support is used, never what feels heavy. Not live yet; `home/` stays as the source of today's Home and the future /faculty page.
- 2026-12-08: Students check-in now says about 2 minutes, go with your first thought (class time stays 5). Live.
- 2026-12-07: Home spinner retired (styles v1.41). Hero video replaced by a coded four-screen slideshow (check in, results, start, matched) with a soft line behind the hero; How it works step 3 is now a Picked for you card; Who sees what says Basic needs center. Hero keeps 2 minutes (student); class time stays 5 minutes. Live.
- 2026-12-07: Students hero wheel is interactive (styles v1.40): tap a part for a short prompt, a link to the resources embed filtered to that part, and the check-in. Keyboard support; plain wheel without scripts. Live.
- 2026-12-07: Students Section 2b, Resources: header and embedded campusmind.io/resources below the check-in. Live.
- 2026-12-01: Synced from live: Faculty Development hero button now "Lead your own class check-in" and the demo note line is gone (changed in Grigora). Home and Students checked against live: they match, except Students Eight parts is not on the live page.
- 2026-11-30: Faculty Development order changed in Grigora: closing call to action (Join the pilot / Campus Advisory Panel) now sits after See your class and before the panel details and form. Files renumbered to match (06-closing-cta, 07-advisory-panel, 07b-cap-form).
- 2026-11-30: Faculty Development Why early rebuilt (styles v1.39): heading "By the time you refer, it's late. Start before there's a reason to."; semester timeline (check-in early; add/drop, midterms, withdrawal, finals; flag or referral late) and an early-vs-late comparison table replace the two cards; referral note; quote kept. Timeline stacks vertically on phones.
- 2026-11-30: Faculty Development What we heard: proof strip now 6 live class check-ins, 100+ student check-ins, 4 patterns; intro spells out the National Science Foundation's I-Corps program.
- 2026-11-30: Styles v1.38: Ways to start and What we heard card rules made more specific, because later blocks on the page (older style copies) were overriding them in Grigora (blue pilot card showed white).
- 2026-11-30: Faculty Development What we heard and Ways to start redesigned (styles v1.37). What we heard: blue second half of heading, proof strip (20 interviews count-up), pattern tags, gold quote marks, a program-ends diagram and a referral-goes-quiet diagram. Ways to start: steps rise left to right, pilot card in brand blue, dashed Coming next card, clock times, a syllabus page, the QR ring and a week of check-ins. Scroll-in motion, off with reduced motion.
- 2026-11-30: Home Section 3 heading adds "Campuses learn what helps."; campus card now "which resources students open most this term" with a Most opened graphic; "Never names" dropped.
- 2026-11-30: Home Section 3: graphic boxes pinned to the card bottoms at one height so they line up when wide; student box reads "Opened: Success advisor". Styles v1.36.
- 2026-11-30: Home Section 2 steps reordered: 1 You lead a class check-in (QR), 2 They name what feels heavy, 3 They explore campus support; wheel now Financial, landing on Talk to a success advisor (Section 3 student card matches). Styles v1.35.
- 2026-11-30: Home Section 2 step 3: chat bubbles replaced by the class screen (QR code inside the eight-color wheel, live count to 18 checked in). Styles v1.34.
- 2026-11-30: Home Section 2: "You're the connector." in blue; new lead (refer in crisis, start earlier with a live class check-in).
- 2026-11-30: Home Section 1 lead now names the problem (office hour becomes a counseling session; worrying behavior in class; little to no training).
- 2026-11-30: Home Sections 1 to 3 get motion (styles v1.33): Sound familiar cards fade up in turn; How it works steps are coded screens (dots tick, wheel spins, bubbles pop in) joined by a drawn line, replacing the three step images; Who sees what shows full detail for the student, a 1-to-5 counter that unlocks class bars for faculty, and a count-up total for the campus (sample numbers). Each plays once in view, under 2 seconds, and is off with reduced motion.
- 2026-11-30: Home hero: new headline and 2-minute sub-line, "Watch the 30-second demo", pilot line; wheel video (assets/home/) replaces the phone picture, with "What your students see" and a Pause button. Poster and WebM served from Grigora; MP4 fallback pending upload. Styles v1.32.
- 2026-11-29: Drafts for a new /campuses page: mind map hero and cohort-level campus view (sample data), in drafts/campuses/.
- 2026-11-30: Blog post call to action now points to Faculty Development (pilot, demo) and the Students page (check-in), with click tracking.
- 2026-11-29: Brand data for Google (`snippets/brand-schema.html`), for the site-wide head.
- 2026-11-29: Campuses page (`/campuses/`) built as coded sections: Hero (mind map) + 6. Styles v1.31 (mind map, views, comparison table, FAQ, choice cards). Request form posts to a new `campus-request` function (written, not yet deployed).

## 2026-11-27

- Section system started. Home page rebuilt as coded sections: Hero, Sections 1 to 6. The syllabus form stays a native Grigora form.
- Styles grew from v1 to v1.6 while building Home (cards, icons, image steps, divider, step list, two-column cards, banner, forced centering, flush bottom).
- Learned: Custom HTML blocks don't see site-wide head CSS, so styles travel inside each block. Grigora overrides `<p>` margins.
- Hero link changed from "Watch the 35-second demo" to "See it in a class"; the demo video moves to Faculty Development.
- Check-in length settled at "about 5 minutes" (the demo video says "40 quick statements, about 5 minutes").
- Repo created with styles, sections, build script and paste-ready `dist/` blocks.
- Students page indexed; hero rebuilt with working buttons and a Doing/Being panel (styles v1.7: panel, chips, eight-part colors).
- Students hero live. Section 1 (eight parts in Doing/Being columns with brand colors) ready; styles v1.8.
- Students section 2: heading and check-in iframe combined in one block (id check-in); styles v1.9.
- Students section 3: privacy cards updated for the live check-in, privacy policy link, 988 line.
- Students hero: Doing/Being panel replaced by a wheel of all eight parts with short definitions, introducing the whole-person framework first; styles v1.10.
- Students section 4 (In class): live class check-in, about 5 minutes, share email fixed ("someone you care about"), word cloud alt text, professor link to Join the pilot.
- Eight-parts PDF moved from Google Drive to Grigora Files (root-files/campus-mind-eight-parts.pdf). Students hero and Section 1 link to it. Downloads count in GA4 as file_download (Enhanced measurement; a small onclick sends the event if the block runs in a frame).
- About page indexed and built as five coded sections (styles v1.11: facts row, statement, sources, founder card, avatars, 2×2 cards). USI CDFI bootcamp changed from "current cohort" to completed. Let's talk now leads with Join the pilot.
- Styles v1.12: paragraph spacing forced (Grigora strips it) and a shared text width (`.measure`, 820px) so text, facts and the sources box line up. Applied to About hero, Section 1 and Section 4.
- About Section 3: founder quote changed from blockquote to div (Grigora's blockquote style added italics and an overlapping quote mark); bio runs the full width of the card. Styles v1.13.
- Faculty Development rebuilt as eight coded sections (styles v1.14). Demo video moves near the top; hero leads with Try the demo and Watch the demo; CAP moves lower; tiers and results updated for the live class check-in.
- Faculty Development Section 1 filled with the uploaded demo video and poster, plus a jump-on-load script (Grigora builds the page after the browser's own jump). Home hero link now goes to the Faculty Development demo. Checked live: coded blocks are not in frames, so GA sees clicks directly.
- Brand assets redrawn to match the header (blue C with gold dot; Campus blue, Mind gold, Nunito Bold): `assets/brand/` holds the SVG icon, 32px favicon, 180px app icon, 512px icon and the wordmark PNG for Grigora Settings → Brand assets.
- Media page: five coded sections (styles v1.15: filters, news list, audience tabs, read cards, facts list, contact card). Grigora page /media created through the connection.

## 2026-11-28

- Blog post template call to action (styles v1.16): two cards, Join the pilot for faculty and Check in now (anonymous) for students, replacing the student waitlist form.
- About search title and description updated through the Grigora connection: "About Campus Mind | Our story, founder and advisors"; description mentions the class check-in pilot.
- Blog post call to action revised: "Where would you like to start for your college campus?", "For faculty or staff", "For students or peers", whole-person wellbeing wording, warm background #E8B484 (styles v1.17).
- Blog call to action: student card now says results are matched to campus resources.

## 2026-11-29

- Styles v1.18: body text no longer capped (was 680px, or 820px inside `.measure`), so it runs the same width as headings. Fixes the narrow body text Burke flagged; applies to any block when it's re-pasted.
- Styles v1.19: width rules marked !important. Found live: every block's <style> applies to the whole page, so older blocks later on the page (with the 680/820px caps) overrode the re-pasted hero.
- About v2 drafted (company first): What we do cards, Our journey timeline (styles v1.20), team lower, programs folded into the journey. Preview only.
- About v2 hero: lead names the eight dimensions, resource matching, class totals at 5+, a nudge toward support; second line on faculty trust opening the door to the campus support system. Campuses card: "where students need and receive support".
- About Section 4 (Who we are) as 1x2x2: founder; Campus Advisory Panel founding members (Reva Wittenberg, initials until a photo; Lorenzo Ortega); advisors (Mario Gorito, Obi Baratt). Heading now mentions campus leaders. Styles v1.21.
- Reva's photo added to About Section 4, embedded in the block (6 KB WebP) because uploads to Grigora storage are blocked from Claude's workspace; source in `assets/people/`.
- About Section 4: Reva's photo now loads from Grigora Files (rwittenberg-9hrfv1.avif) instead of being embedded; CAP link reads "Apply to join".
- About v2 live (checked: six sections, new title and description, Reva's photo, Apply to join). Faculty Development Section 1 jump script now handles any #section link, so About's "Apply to join" lands on the Advisory Panel.
- Faculty Development hero lead and demo note rewritten; Section 4 (Why early) intro, both cards and quote rewritten, quote source on its own line (styles v1.22).
- Faculty Development hero: second sentence now "Bring in your college's student support ecosystem."
- Faculty Development hero: "Start with one class, then bring in your college's student support ecosystem."
- Syllabus statement form moved off Grigora: `syllabus_signups` table and `syllabus-signup` Edge Function in campus-mind-mvp (reuses the Resend setup), coded form block `home/07-syllabus-form.html` (id get-started). Tested live from campusmind.org: validation, spam trap, save and admin alert; test row deleted.
- CAP form moved off Grigora: `cap_applications` table and `cap-apply` Edge Function in campus-mind-mvp, coded form block `facultydevelopment/06b-cap-form.html` (id join-CAP). Tested live from campusmind.org; test row deleted.
- Syllabus step 2 prepared (function not yet redeployed): statement PDF rebuilt (campusmind.io link, new QR, two-minute student check-in, live pilot box) in `assets/syllabus/`; statement email with PDF and QR attachments and pilot paragraph by checkbox; optional first-name field (column added; form updated).
- syllabus-signup v2 deployed: statement email with PDF and QR attachments, first name, pilot paragraph; tested live (statement_sent_at set); test row removed.
- Syllabus statement PDF: document title set to "Campus Mind Faculty Syllabus Statement" (was a random ID).
- Privacy policy as one coded block (styles v1.27). Same text as live except: syllabus form now mentions the optional first name; downloads line no longer says Google Drive; effective date November 28, 2026.
- Terms of use as one coded block. Fixes from live: "Information you give us" held the unsubscribe paragraph and a stray "How long we keep it" heading (now one line pointing to the Privacy Policy); check-in no longer described as "in pilot" (class check-in pilot named instead); postal address in Contact; effective date November 28, 2026.
- Media page copy refreshed to current wording (quick and private, whole-person, 5-minute class activity); press kit adds the Campus Advisory Panel.
- Media hero: "News and updates". Section 3 is now an Instagram picture-card carousel (styles v1.28) with six slots waiting on post links and images.
- Media carousel: six reel links (tracking parameters removed) and captions added; images still to come.
- Media carousel complete: six reel covers in `assets/instagram/` (WebP, served by jsDelivr from this repo), alt text, tall 9:16 cards (styles v1.29).
- Media page live (checked: five sections, six Instagram cards, footer link to /media/).
- Media fixes: news filters now hide cards on screen (card display style was overriding hidden; styles v1.30); carousel arrows larger with chevron icons and Grigora button styles overridden; arrows loop end to start; scrollbar hidden.
