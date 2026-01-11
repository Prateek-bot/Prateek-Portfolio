# SaaS Growth Portfolio

A high-credibility, single-page portfolio for B2B SaaS Growth professionals.

## Local Development
1. Open `index.html` in any web browser to view the site.
2. Edit `style.css` to change colors or fonts.
3. Edit `index.html` to update text content.

## Publishing / Deployment

### Option 1: Netlify Drop (Easiest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `saas_portfolio` folder onto the page.
3. Your site will be live instantly! You can then configure a custom domain.

### Option 2: GitHub Pages (Professional)
1. Create a new repository on GitHub.
2. Push this code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
3. Go to Repository Settings > Pages.
4. Select "Deploy from a branch" and choose `main` / `root`.
5. Save. Your site will be live at `yourusername.github.io/repo-name`.

### Option 3: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` inside this folder.
3. Follow the prompts.
