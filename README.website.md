# Website setup and operations

## Portfolio

- Canonical domain: `svaduka.com`, with `www.svaduka.com` also attached to the Cloudflare Pages project.
- Name: **Sainagaraju Vaduka**. Brand initials: **SV**. Career goal: **Become a Fractional CTO**. Professional identity: Technology Strategy · Architecture · Engineering.
- Tagline: **Bridging Business Vision and Engineering Execution.**
- Lead strength: Partnering with Sales as a Data Engineering technical expert in customer discovery and solution discussions.
- Navigation: Home, Technology Strategy, Architecture, Engineering, Data & AI, Security & Governance, Leadership, Publications, and Learning & Research. Home introduces the profile, the career goal, and the responsibilities it involves.
- The first publication is a reference architecture for metadata-driven fine-grained access control. The article does not use employer or client implementation details.

## Stack and hosting

Astro builds the TypeScript, Tailwind CSS and MDX sources into a static site. Mermaid renders diagrams on publication pages. The site supports system color preferences and a manual theme toggle.

The portfolio uses a separate Cloudflare DNS zone and Cloudflare Pages project. GoDaddy remains the registrar.

Cloudflare Pages project `svaduka-github-io` builds the [portfolio repository](https://github.com/svaduka/svaduka.github.io) on pushes to `main`. It runs `npm run build` from the repository root and publishes `dist/`. The [Pages preview](https://svaduka-github-io.pages.dev/) can be checked independently of custom-domain DNS. The GitHub Pages workflow remains available during cutover.

## Local development

```sh
npm ci
npm exec astro dev
npm run build
npm exec astro preview
```

Use a current Node.js 22 release. Update navigation and profile links in `src/content.ts`. Add MDX publications under `src/pages/publications/` using `src/layouts/Article.astro`.

## Cloudflare DNS

| Type | Name | Value |
| --- | --- | --- |
| CNAME (proxied) | `@` | `svaduka-github-io.pages.dev` |
| CNAME (proxied) | `www` | `svaduka-github-io.pages.dev` |

The authoritative nameservers are `laylah.ns.cloudflare.com` and `yadiel.ns.cloudflare.com`. See [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

## Deployment and HTTPS checks

1. Confirm the production deployment succeeds in the Cloudflare Pages project.
2. Confirm the Cloudflare nameservers are delegated and both custom domains show Active.
3. Confirm **Always Use HTTPS** is enabled for the Cloudflare zone.
4. Verify the homepage, portrait, publication, and HTTP-to-HTTPS redirect using normal certificate validation.

```sh
dig +short svaduka.com NS
dig @laylah.ns.cloudflare.com +short svaduka.com A
curl -fsSI https://svaduka.com/
curl -fsSIL https://www.svaduka.com/
curl -fsSIL http://svaduka.com/
curl -fsSI https://svaduka.com/publications/metadata-driven-fgac/
```
