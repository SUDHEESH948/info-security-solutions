# Info Security Solutions

The Next.js App Router builds a single static page. Upload the contents of `out/` to the root of a static host. No application server, enquiry endpoint, database or API keys are needed.

## Local workflow

- Install dependencies with `npm ci --legacy-peer-deps`.
- Run `npm run dev` for development.
- Run `npm run build` to regenerate the export.
- Run `npm test` after building. The Playwright smoke test uses the Windows Chrome executable in test.cjs, intercepts local requests from out and blocks external traffic. Screenshots go to test-results.

## Content before launch

Edit `src/lib/content.ts`. Confirm the inherited address, email, domain and sales/support lines with the business. The office and WhatsApp links use the supplied numbers. Add confirmed hours when available. Update the map embed if the address changes. The contact form opens a draft in WhatsApp for the visitor to review and send.

The logo is from public/logo/logo.png. The site uses a smaller WebP copy. The two infosec images came from the previous site. Only the apartment photo has an identifiable project. Confirm permission and Instagram provenance before publishing. Add further authorized photos to public and the projects and social arrays. Generated visuals illustrate environments, devices, installation stages and lighting. They do not document customer work or exact models. Supply model sheets before publishing model-specific specifications.

Optional published Unicorn Studio identifiers are listed in .env.example. Rebuild after changing them. Empty IDs use local animation and WebGL fallbacks. The page includes outbound map, Instagram, telephone, email and WhatsApp links. The embedded map requires internet access.
