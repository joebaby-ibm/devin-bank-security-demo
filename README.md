# Devin for banks: Private paths first

Interactive, source-backed portfolio demo for a cloud/platform director or security architect. This application simulates network paths; it does not contact Devin, Slack, GitLab, or any bank resource. Its only external links are user-initiated references and the feedback link.

```sh
npm test
npm run build
python3 -m http.server 4173 --bind 0.0.0.0 --directory dist
```

Open http://127.0.0.1:4173/. Building requires only Node.js (20+); the output is static.

- [Exact claims and official sources](SOURCES.md)
- [Assumptions to confirm with Cognition](ASSUMPTIONS.md)
- [Three-minute talk track](TALK_TRACK.md)

The in-app Champion Kit prints only the decision brief using the browser’s print dialog.
