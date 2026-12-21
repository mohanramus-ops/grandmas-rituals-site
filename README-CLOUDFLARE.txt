GRANDMA'S RITUALS — CLOUDFLARE PAGES STATIC SITE

Files:
- index.html (site entry page)
- styles.css
- script.js
- assets/ (site images)

Deploy:
1. Create a new GitHub repository named grandmas-rituals-site.
2. Upload the CONTENTS of this folder to the repository root (index.html must be at root).
3. In Cloudflare Dashboard, open Workers & Pages > Create application > Pages > Connect to Git.
4. Select the repository and production branch main.
5. Framework preset: None. Build command: leave blank (or use exit 0 if required).
6. Build output directory: / (root). If the UI requires a directory name, use ".".
7. Deploy and test the generated pages.dev URL.
8. In the Pages project, Custom domains > Set up a custom domain > rituals.montofactjungle.com.
   Because the domain is already managed in Cloudflare, the dashboard can create the DNS record.
9. Wait for the domain status to become Active, then test HTTPS.

IMPORTANT:
- This is a static landing page only. Checkout is not connected and no payments are collected.
- The ₹299 crossed-out reference price should only be used if it is a genuine regular price.
- No private PDFs are included in this public website bundle.
- Do not upload Razorpay secrets, private PDFs, API keys or passwords to this repository.
- The old payment-method illustration has been removed because checkout methods are not yet confirmed.
