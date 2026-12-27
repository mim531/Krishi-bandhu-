SMART AGRICULTURE / KRISHI BONDHU

Project structure
-----------------
index.html          Main responsive single-page interface
style.css           Existing dark-tech theme plus platform styles
script.js           Navigation, search, details, calculators and demo features
js/data.js          Agricultural data arrays and source references
backup/             Backup copies of the original starter files

Run
---
1. Open index.html in a modern browser, or
2. Run a local static server in this folder (for example: npx serve .).

Implemented
-----------
- 11 functional menu routes with browser Back/Forward support
- 15 crop records with individual details
- 10 disease/pest records with individual details
- 6 soil types and soil management guidance
- 10 natural/organic solutions
- 10 agricultural technologies
- Global, crop, disease, soil, natural and technology search
- Crop category and season filters
- Disease crop/category filters
- Demo-mode local AI Assistant with chat history
- Demo weather dashboard with district selection
- Sample market table and interactive cost/profit calculator
- 12-month Bangladesh farming calendar
- Expert FAQ, source links and demonstration question form
- Responsive mobile sidebar and layouts

Data and accuracy
-----------------
The included dataset is a compact, beginner-friendly reference built for Bangladesh.
Crop yields and chemical pesticide names/rates are intentionally not invented.
The project uses recognized institutional source names where practical.
Current local recommendations should be verified with BARI, BRRI, DAE, BARC or a local agriculture office.

Demo and API limitations
------------------------
- AI Assistant is Demo Mode. It uses fixed local rules and is not a live AI API.
- Weather is demonstration data. A live weather API requires configuration and a secure backend.
- Market prices are sample values, not verified live prices.
- Expert form is demonstration-only and does not send a request.
- No private API keys are stored in frontend JavaScript.

Before publishing
-----------------
- Replace placeholder social links.
- Verify the 16123 helpline number with an official source.
- Connect a live weather API through a secure backend if needed.
- Connect a secure backend for real AI/chat and expert form submission.
- Update market prices from a verified source and include a real update date.
