# Website setup and operations

## Portfolio

- Canonical domain: `svaduka.com`. The `www` hostname redirects to the apex through GitHub Pages after DNS and certificates are ready.
- Name: **Sainagaraju Vaduka**. Brand initials: **SV**. Career goal: **Become a Fractional CTO**. Professional identity: Technology Strategy · Architecture · Engineering.
- Tagline: **Bridging Business Vision and Engineering Execution.**
- Lead strength: Partnering with Sales as a Data Engineering technical expert in customer discovery and solution discussions.
- Navigation: Home, Technology Strategy, Architecture, Engineering, Data & AI, Security & Governance, Leadership, Publications, and Learning & Research. Home introduces the profile, the career goal, and the responsibilities it involves.
- The first publication is a reference architecture for metadata-driven fine-grained access control. The article does not use employer or client implementation details.

## Stack and hosting

Astro builds the TypeScript, Tailwind CSS and MDX sources into a static site. Mermaid renders diagrams on publication pages. The site supports system color preferences and a manual theme toggle.

The hosting review confirmed that Sawfe uses Cloudflare nameservers and proxies its web traffic through Cloudflare. The portfolio uses the same custom-domain HTTPS pattern on its own hosting stack, with GitHub Pages serving the site and GoDaddy providing authoritative DNS.

In the [portfolio repository](https://github.com/svaduka/svaduka.github.io), GitHub Pages uses **GitHub Actions** as its source and `svaduka.com` as its custom domain. The [deployment workflow](.github/workflows/pages.yml) installs locked dependencies on Node.js 22, builds the site and publishes `dist/` on pushes to `main`. It also supports manual runs.

## Local development

```sh
npm ci
npm exec astro dev
npm run build
npm exec astro preview
```

Use a current Node.js 22 release. Update navigation and profile links in `src/content.ts`. Add MDX publications under `src/pages/publications/` using `src/layouts/Article.astro`.

## GoDaddy DNS

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `svaduka.github.io.` |

The authoritative nameservers are `ns11.domaincontrol.com` and `ns12.domaincontrol.com`. These web records replace GoDaddy parking. See [GitHub's custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Deployment and HTTPS checks

1. Confirm the latest **Deploy portfolio** run succeeds under [GitHub Actions](https://github.com/svaduka/svaduka.github.io/actions/workflows/pages.yml).
2. Confirm both GoDaddy nameservers return the four apex addresses and the `www` CNAME.
3. Check [Pages settings](https://github.com/svaduka/svaduka.github.io/settings/pages) for DNS and certificate readiness. Enable **Enforce HTTPS** once available.
4. Confirm the apex and article return HTTP 200 over HTTPS, HTTPS on `www` redirects to the canonical apex, and HTTP redirects to HTTPS. Do not disable certificate verification.

```sh
dig @ns11.domaincontrol.com +short svaduka.com A
dig @ns12.domaincontrol.com +short svaduka.com A
dig +short www.svaduka.com CNAME
curl -fsSI https://svaduka.com/
curl -fsSIL https://www.svaduka.com/
curl -fsSIL http://svaduka.com/
curl -fsSI https://svaduka.com/publications/metadata-driven-fgac/
```
