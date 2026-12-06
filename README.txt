DEPLOYMENT IMAGE FIX: All HTML, CSS, JavaScript and image files must be at the repository root. This package uses flat image paths to match the existing GitHub repository.

DR. WATER | IIM BANGALORE WEB DEVELOPMENT FINAL PROJECT
======================================================
Academic website. Owner consent obtained. No commercial orders or payments.
The official website and its domain are not modified.

FOLDER STRUCTURE
----------------
dr-water-academic/
    index.html
    about.html
    products.html
    installation.html
    faq.html
    contact.html
    style.css
    script.js
    README.txt
    images/
        drwater-icon-square.svg
        purecare15-closed-transparent.webp
        purecare15-15-stages-inside.webp

PREVIEW
-------
Extract the ZIP. Open index.html in your browser. Keep the three image files next to the HTML files. Use the navigation bar to visit each page. Google Fonts
requires internet access; Arial is the fallback.

GOOGLE FORMS: CONNECTED, LIVE TEST REQUIRED
------------------------------------------
The inquiry form uses a standard HTML GET action to open the owner-provided
Google Forms responder page with the six answers pre-filled. The visitor
must select Submit on Google Forms to record the response. The answers
are included in the URL, so use fictional sample data only for testing;
this is not intended for collecting sensitive or actual customer data.

Field mapping:
    Full name       entry.233726390
    Email address   entry.1157889339
    Phone number    entry.1503231946
    City            entry.2020490834
    Product interest entry.1857122107
    Your inquiry    entry.455899950

1. Open contact.html from the extracted website or visit the live Contact Us page.
2. Enter fictional details, e.g. Test User, test@example.com, 0000000000,
   Chennai, PureCare 15, Test inquiry. Click Review and submit.
3. Check that Google Forms shows the correct answers, then click Submit.
4. Check the Responses tab in the Google Form editor for the test response.
5. Repeat after publishing to GitHub Pages. Keep public response summaries off.

GITHUB PAGES
------------
1. Go to https://github.com/ and check whether you are signed in. If not, sign
   in or create an account and verify your email.
2. Make a new PUBLIC repository named dr-water-academic. Do not configure a
   custom domain. Do not change the official business website or its DNS.
3. From the repository Code tab choose Add file > Upload files (or the
   uploading an existing file link in a new empty repository). Upload the
   CONTENTS of the extracted project folder, including the three image files.
   index.html must be at the repository root. Do not upload the ZIP itself.
   Commit the files to main.
4. Settings > Pages > Build and deployment > Source: Deploy from a branch.
   Select main and /(root), then Save. Use the published URL shown in Pages.
5. Open the URL in a private window and test all six pages and the Google
   Form. The repository URL and live URL are different; copy both for the PDF.
6. Keep the site available until evaluation is complete, then unpublish it
   if you wish. It does not expire automatically. Every page includes noindex
   to request exclusion from supporting search engines. This is not password
   protection. Public-facing academic banners and disclaimers were removed
   at the owner's request.

LOCAL CHECKS COMPLETED (original build; revised text and links rechecked)
----------------------
All six HTML pages have one H1, the shared style/script links, noindex and
valid relative references. Image alt text is present. JavaScript passes
syntax checking. Responsive rendering, menu, gallery, FAQ and HTML form
constraint checks passed at 360, 768 and 1200 pixels using Chromium with
in-memory test copies of the files and local images. Browser navigation to
local files was blocked by the environment, so actual deployed navigation
and Google Fonts loading still need live checking. No JavaScript runtime
errors were detected in the test copies. Google Forms field mapping is configured; recording a real test response
requires the owner to complete the live test.

SOURCE AND DESIGN
-----------------
Owner interview and supplied Dr. Water screenshots, logo and photographs.
Official product information and published customer-review summaries:
https://drwater.in/
https://drwater.in/products/purecare-15
Product pricing reflects the listed reference at project development time.
No original commercial source code was copied. The styling uses the approved
syllabus and basic-property extensions. Poppins is a proposed heading font;
the colour values approximate the official screenshots. The installation page
refers to the manual as requested, rather than reproducing steps or media.

Official reference guides:
https://support.google.com/docs/answer/2839588
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
