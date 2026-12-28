# Incandescent website

A simple three-page website (About, Services, Contact) for **Incandescent**, prepared for **Cloudflare Pages** hosting and **Pages CMS** editing. The site uses the original fiery sun emblem and Source Serif 4 typography, is mobile-friendly, and contains no visitor tracking or contact form.

**You do not need to edit code to change the wording or project photos.** Once the website is connected, you edit the content through Pages CMS and changes are published automatically by Cloudflare.

## Files you received

- `content/about.json` — all homepage text, plus the three short project examples and optional photographs.
- `content/services.json` — services and descriptions.
- `content/contact.json` — contact page wording.
- `content/site.json` — email address, domain, LinkedIn, footer and launch note.
- `.pages.yml` — configuration for the content editor.
- `public/assets/` — website design, revised Incandescent logo, black-and-white sun emblem and favicon. The Incandescent wordmark on the site uses Source Serif 4 through Google Fonts, not a flattened graphic.
- `public/uploads/` — where any images added through Pages CMS will go.
- `build.js` and `package.json` — builds the live website. It does **not** need paid plugins, databases, or installable dependencies.
- `dist/` — a ready-built website preview. **Do not** upload this folder separately to GitHub; it's rebuilt automatically.

## Step 1 — Put the website on GitHub

1. Create or sign in to an account at https://github.com/
2. Select **New repository** at https://github.com/new
3. Repository name: `incandescent-website` (or another name of your choice). Select **Private** if you prefer; Pages CMS will need permission to access it.
4. Download and **extract** the ZIP file containing this project.
5. In your new GitHub repository, use **Add file → Upload files**. Upload the *contents* of the extracted `incandescent_website` folder, keeping `content/`, `public/`, `build.js`, `package.json`, and the `.pages.yml` file at the top level. The `.pages.yml` file is important. (You can drag the folder contents into GitHub's upload page.)
6. Choose **Commit changes**. Make sure you can see `.pages.yml`, `content`, `public` and `build.js` in the repository.

If your browser struggles to upload a folder and preserve its internal structure, use **GitHub Desktop** (https://desktop.github.com/) to publish the extracted project without typing commands. You can omit the `dist` folder when uploading if you prefer.

## Step 2 — Put it on Cloudflare Pages

1. Sign in at https://dash.cloudflare.com/
2. Open **Workers & Pages** → **Create application**, then choose **Pages** and **Connect to Git** / **Import an existing Git repository** (wording can vary).
3. Connect your GitHub account, select the `incandescent-website` repository, and choose your `main` branch.
4. Use these build settings:
   - **Framework preset:** None (or no framework)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** repository root (leave blank)
5. Deploy. Cloudflare will give you a temporary address ending `.pages.dev` where you can check the About, Services and Contact pages.

**Important:** Choose *Git-connected Pages*, not the direct-upload option. The Git connection lets Pages CMS edits trigger automatic website updates.

Official Cloudflare setup: https://developers.cloudflare.com/pages/get-started/git-integration/

## Step 3 — Get your simple editing screen

1. Open https://app.pagescms.org/
2. Sign in with **GitHub** and authorise Pages CMS to access your website repository.
3. Open the `incandescent-website` project. Its editing screen should show **Site settings**, **About / Home page**, **Services page** and **Contact page**.
4. Open a page, change some text, and **Save**. Pages CMS writes your change to GitHub. Cloudflare automatically rebuilds and publishes the website. Give the deployment time to finish, then refresh the website.
5. To add a photograph to one of your case studies, edit **About / Home page → Short examples of your work → [project] → Project photo** and upload the image.

Pages CMS documentation: https://pagescms.org/docs/

### What you can change without any code

- Every paragraph of website text, section heading, short case study and service.
- Add, remove or reorder services and case studies.
- Upload or replace photographs for case studies.
- Your email address, LinkedIn link, geographical coverage and homepage launch note.

The page structure, colours and layout are set in CSS and would need a design edit if you wanted to change them substantially.

## Step 4 — Connect your domain

1. First check the temporary `.pages.dev` address works.
2. In your Cloudflare Pages project select **Custom domains → Set up a custom domain** and enter `www.incandescent.org.uk`.
3. Follow Cloudflare's DNS instructions. If Cloudflare is already managing your DNS it may set the required record automatically.
4. **Do not remove or replace existing email DNS records.** Your email `elly@incandescent.org.uk` depends on its provider's MX and possibly SPF, DKIM and DMARC TXT records. Take a screenshot of the existing DNS settings before changes.
5. You can add a redirect from `incandescent.org.uk` (without `www`) to `www.incandescent.org.uk` later if wanted.

Cloudflare custom domains: https://developers.cloudflare.com/pages/configuration/custom-domains/

## Finishing touches before publicly launching

- Replace the decorative case-study panels with your own project photographs (only where you have permission, especially for young people).
- Review the project wording, including the Greenford transfer status and the £300,000 youth-led grant-making description.
- Decide whether to retain or delete the “Launching April 2027” note once launched.
- Check the wording of your elected councillor role and ensure it matches your public biography.
- Publish a suitable privacy notice if needed for your business's data handling and any future contact or analytics features. The current site uses a direct email link, not a form, and has no site analytics or cookie banner.
- Test the site on a phone, and check it is readable in black and white. A monochrome sun icon has been included under `public/assets/sun-emblem-mono.png`.

## Optional preview on a computer

If you have Node.js installed, open the project in a terminal and run:

```bash
npm run build
npm run preview
```

Open http://localhost:4173/ to see the site locally. This is optional; using GitHub and Cloudflare does not require it.

## Changing the website later

Use Pages CMS to edit text and images. Click **Save**, then Cloudflare builds and publishes automatically. You do *not* need to download this ZIP or re-upload it again after the initial setup.

## Typography

The logo wordmark, headings, navigation, buttons and all body copy use **Source Serif 4**. The site loads the font from Google Fonts at runtime (the font files are not included in this project). If the font service is unreachable, a serif fallback is used. The fiery sun icon is the same design as before. The full logo graphic is at `public/assets/incandescent-logo-source-serif.png`.
Website deployment refresh 
