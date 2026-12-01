# Put your portfolio online (GitHub Pages)

1. Create your own repository: on GitHub press **Use this template**, or clone this project.
2. Create your site with `/create-portfolio` and open `docs/index.html` to check it.
3. Before committing, check that `git rev-parse --show-toplevel` prints this project's folder.
4. Commit and push, including the `docs/` folder.
5. On GitHub: **Settings → Pages → Deploy from a branch → `main` / `docs`**.
6. Put the address in `owner.siteUrl`, run `node scripts/check-content.mjs`, commit and push.

Free GitHub Pages needs a public repository. Everything you commit stays visible in its history.

## Link preview image
Save a screenshot of your town (1200×630) as `docs/assets/og-image.png`, set `siteUrl`, run the
check script and push.

## Sharing the template without accepting contributions
Only you and collaborators can push to your repository. Under **Settings → General → Features**
you can also disable pull requests (or limit them to collaborators), issues, wiki and
discussions. Tick **Template repository** so others get a clean copy. Forking a public
repository cannot be blocked.
