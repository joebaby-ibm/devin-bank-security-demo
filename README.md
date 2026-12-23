# How Devin works inside a bank

Interactive, source-backed network walkthrough for bank engineering and security teams. It simulates a failing-test task from Slack to a GitLab merge request and does not contact Devin, Slack, GitLab, or any bank resource. External links are user-initiated references.

```sh
npm test
npm run build
python3 -m http.server 4173 --bind 0.0.0.0 --directory dist
```

Open http://127.0.0.1:4173/. Building requires only Node.js (20+); the output is static.

For hosting, set `SITE_URL` to the final public URL, including any project subpath, so link previews use an absolute image URL. For example:

```sh
SITE_URL=https://OWNER.github.io/devin-bank-security-demo/ npm run build
```

Publish the contents of `dist/`. The 1200×630 `share-preview.png` is a rendered snapshot of the horizontal network diagram.

- [Exact claims and official sources](SOURCES.md)
- [Assumptions to confirm with Cognition](ASSUMPTIONS.md)
- [Three-minute talk track](TALK_TRACK.md)

The in-app Champion Kit prints only the decision brief using the browser’s print dialog.
