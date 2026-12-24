# Thyrida

The introduction site for **Thyrida** (티리다, "tee-ree-da"), an Android messenger for talking only with people you invite.

> **Thyrida is still being tested.** A test build is available on the [releases page](https://github.com/greyhawk16/thyrida/releases), but nobody should use it for real conversations yet. This repository holds the site only. The messenger's source code is at [greyhawk16/thyrida](https://github.com/greyhawk16/thyrida).

The main part is **What leaks if…?** Pick a situation, such as a lost phone or a seized server, and see what the attacker gets, what they do not get, and which of the three parts of the key they hold. It also says plainly where the app cannot protect you.

- English at `/`, Korean at `/ko/`
- `/#leak-server` and similar links open one situation. The choice stays when you switch language.
- Works with a keyboard and without JavaScript
- No backend, sign-in, cookies, analytics or requests to other sites

**Live site:** https://thyrida.amplify.app

## Run it

You need Node.js 22.12 or later.

```bash
npm ci
npm run dev
```

Vite prints the local address. To check types, build into `dist/` and open the result:

```bash
npm run build
npm run preview
```

## Layout

| Path | What it is |
|---|---|
| `index.html`, `ko/index.html` | The two pages, with all their text |
| `src/style.css` | All styles, including which answer the picker shows |
| `src/main.ts` | Screen reader announcement, links to one situation, language switch |
| `src/img/` | App screenshots and the message diagram, in both languages |
| `public/` | Files copied as they are (the icon) |
| `vite.config.js` | Two-page build, and the Content Security Policy added to each page |
| `amplify.jsonc` | Build settings and routes for AWS Amplify Gen 3 |
| `docs/agent-toolkit-proof/` | How the Amplify skill was installed and used |

When you change a situation, change it in both pages. A new one also needs a line in the "Picker" part of `src/style.css`.

## Built with the Agent Toolkit for AWS

Claude Code wrote this site's code, using the `aws-amplify` skill from the Agent Toolkit for AWS. The records are in [docs/agent-toolkit-proof/](docs/agent-toolkit-proof/):

- [01-install.md](docs/agent-toolkit-proof/01-install.md): the installed skill and its version, recorded before any code was written
- [02-build-log.md](docs/agent-toolkit-proof/02-build-log.md): what was read from the skill, what it shaped, and what it did not cover

## Where the content came from

Most of the copy, the app screenshots and the message diagram come from an earlier draft of this site that was never published. The diagram was recolored. The page design, the code and the "What leaks if…?" section are new. Names and messages in the screenshots are examples.

## License

MIT. See [LICENSE](LICENSE). The [Thyrida messenger](https://github.com/greyhawk16/thyrida) is a separate project under AGPL-3.0.
