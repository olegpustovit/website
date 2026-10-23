# Oleg Pustovit's website

Source for [olegpustovit.com](https://olegpustovit.com), with projects, experiments and writing. Hugo renders the pages; CSS and canvas JavaScript provide the layout and motion.

![Home page running from a local production build](docs/demo/home.png)

[Capture notes](docs/demo/README.md) describe the local build and its limits.

## Run locally

Install Hugo extended 0.145.0, the version pinned in [CI](.github/workflows/static.yml), and Bun for the JavaScript dependencies.

```sh
git clone https://github.com/olegpustovit/website.git
cd website
bun install
hugo server -D
```

Open http://localhost:1313. The `-D` option includes draft posts. Run `hugo server` to exclude them.

The optional `nix develop` shell supplies Hugo and Bun, runs `bun install` and opens Fish. It needs Fish available. The Nix shell was not part of the captured build.

## Build and edit

```sh
hugo --minify
```

Hugo writes the site to `public/`. Content lives in [content](content/), templates in [layouts](layouts/), and styles and browser code in [assets/sheet](assets/sheet/). [hugo.toml](hugo.toml) holds site metadata. The component reference is available at `/ui-kit/` when the site is running.

The local production build and home-page render were checked with Hugo extended 0.145.0 on Linux. This does not verify every page, small-screen layout, reduced-motion setting or newsletter submission.

## Publishing

The checked-in GitHub Actions workflow builds on pushes to `dev` and runs Wrangler's `pages deploy` command for Cloudflare Pages. The workflow uses the Cloudflare account, project and API-token secrets configured in GitHub. Its Cloudflare deployment branch is `main`; the source branch is `dev`.

## Third-party assets

Font licenses live in [static/fonts](static/fonts/), and the vendored asciinema player has its own [license](static/lib/asciinema-player/LICENSE). There is no repository-wide license file. Do not infer a license for the site's original content or design from the bundled asset licenses.
