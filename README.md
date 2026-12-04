# Vakson Consultancy Services

This is a static website. Open `index.html` for a quick preview. The contact form opens the visitor’s email application with a prepared enquiry.

## Preview and deploy on Cloudflare Workers

From the project root in Windows PowerShell, use Node.js and Wrangler 4. No frontend build step is required.

```powershell
npx.cmd wrangler@4 dev
```

Run the deployment check before publishing.

```powershell
npx.cmd wrangler@4 deploy --dry-run
```

To publish, sign in to the Cloudflare account that owns the site and run the deployment command.

```powershell
npx.cmd wrangler@4 login
npx.cmd wrangler@4 deploy
```

The Worker name is `vakson-consultancy-services`. For the production domain, configure `vakson.in` as a custom domain on that Worker. The repository’s CNAME file alone does not configure a Workers custom domain.
