# StoryWorld eBook Store

A responsive, static website for a mixed free + premium eBook catalogue.

## Files
- `index.html` — website content
- `styles.css` — responsive visual design
- `script.js` — search, category/price filters, mobile menu and email subscription
- `books/` — put your real sample/full eBook PDF files here

## Important setup before publishing
1. Open `index.html` and replace every `YOUR_EMAIL@example.com` with your real StoryWorld contact email.
2. Replace the sample catalogue entries with your actual book titles, descriptions and categories.
3. Add your PDF files in the `books` folder and update the links in `index.html`.
   - The current sample PDF links are placeholders; no sample PDF files are included.
4. Premium purchase links currently point to the contact section. To accept online payments, connect a payment provider/payment link (for example, a hosted payment link from a provider available in your country). Static free hosting does not securely process payments or protect paid PDF files by itself.
5. Add a privacy policy and terms/refund information if you collect emails or sell eBooks.

## Free hosting with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a new public repository named `storyworld-ebook-store`.
3. Upload `index.html`, `styles.css`, `script.js`, and your `books` folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your site URL will look like:
   `https://YOUR-GITHUB-USERNAME.github.io/storyworld-ebook-store/`

GitHub Pages hosts the static website free of charge subject to GitHub's current terms and limits. A custom domain is optional and may cost money.

## Important note about paid eBooks
This is a front-end storefront template. It does not include user accounts, secure file delivery, inventory management, tax handling or payment processing. Do not upload paid full-book PDFs to a public repository: anyone may be able to access them. Use a trusted eBook/payment platform or a secure backend for paid downloads.
