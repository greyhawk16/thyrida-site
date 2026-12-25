# 2. How the skill was used

> Omitted before publication, and marked `[omitted]`: the preview address and the AWS regions.

Written by Claude Code after the build, from the same session. All times are 2026-12-24, KST.

## What happened, in order

| Time | Step |
|---|---|
| 11:10:34 | Checked the installed skills and the skill's version |
| about 11:10:41 | Loaded `aws-amplify` with Claude Code's Skill tool, then read its reference files |
| 11:11:29 | Ran the install checks again and saved them as [01-install.md](01-install.md) |
| after that | Wrote the project settings, the two pages, the styles and the script |
| by 11:15 | Built the site, tested it in Chrome, and fixed what was wrong |

The commit history starts with the install record, before any app code.

## What was read, and what it shaped

Read in full: `SKILL.md` and, under `references/`, `getting-started.md`, `core-app.md`, `deployment-deploy.md`, `core-routes.md` and `what-not-to-do.md`. The other files were only searched, for how folders and missing pages are served.

| Skill file | What it says | What it shaped |
|---|---|---|
| `SKILL.md`, "Gen 3 or Gen 2" | A project with no Amplify files uses Gen 3 | `amplify.jsonc`, with no `amplify.yml` or `amplify/` folder |
| `SKILL.md`, Critical Rule 2 | Run `npm run build` locally before deploying | The build was run and tested locally |
| `SKILL.md`, Critical Rule 3 | A production deploy waits for the user's own yes | Nothing was deployed |
| `getting-started.md`, "Framework Adapters" | Vite needs no adapter and its output is `dist` | The choice of Vite, and `output_directory` in `amplify.jsonc` |
| `getting-started.md`, "Prerequisites" | Node.js 22 or later; the build service uses Node.js 24 | `engines` in `package.json` (22.12 or later) |
| `core-app.md`, "amplify.jsonc" | The file's fields, and the rules for app names | `name`, `deploy.install` and `deploy.build` in `amplify.jsonc` |
| `core-routes.md` | `spa_fallback` is for single-page apps; a route with no `status` is a rewrite | Routes for `/ko` and `/ko/`, and no `spa_fallback` |
| `core-routes.md`, "Response Headers" | A plain static site cannot set response headers on Amplify | `vite.config.js` puts the Content Security Policy in a `<meta>` tag |
| `deployment-deploy.md` | Everything not ignored is uploaded, `.env*` files included | `.gitignore` lists `.env*`, `dist/` and `node_modules/` |

`aws amplifygen3 create` normally writes `amplify.jsonc`, but it also creates the app in AWS. No AWS resources were to be made at this stage, so the file was written by hand and Amplify has not checked it yet.

## What the skill did not cover

- Page design, copy, accessibility and the "What leaks if…?" picker
- Sites with several HTML pages. It does not say whether `/ko/` finds `ko/index.html` by itself, so the routes name the file.
- A custom page for missing addresses
- Protection from being shown inside another site's frame. That needs a response header, and a `<meta>` policy cannot do it.

## Checks on the local production build

Run with Chrome at 375 and 1280 pixels wide, on both pages. All 94 checks passed:

- every situation, by mouse and by arrow keys, shows its own answer and no other
- the text for screen readers changes with the choice (checked in the page, not with a real screen reader)
- switching language keeps the choice
- the picker works with JavaScript turned off
- all pictures load, nothing scrolls sideways, the console is clean, and there are no requests to other sites

Fixed along the way: a TypeScript error, phone pictures cut off at the sides, and a menu item that wrapped onto its own line on narrow screens.

**Not tested:** the site running on Amplify, other browsers, and real phones.

## Later changes

- 2026-12-24 12:09 KST: the author chose `thyrida` as the Amplify app name. It was `thyrida-site` in `amplify.jsonc`, `package.json` and `package-lock.json` until then. `core-app.md` says the name appears in the site's address and cannot be changed after the app is created. Still not deployed.
- 2026-12-24 12:10 to 12:11 KST: first deployment, to **preview** only, after the author approved it. Following `getting-started.md`, `aws amplifygen3 app list` and `app get --app thyrida` showed no app with that name. Then `aws amplifygen3 deploy --env preview` created the app and its IAM roles, built the site and printed the address: [omitted]. The region is [omitted], because the CLI answered that Amplify is not available in [omitted]. Production has no deployment.
- 2026-12-24, right after that: the same 94 checks passed on the live preview, in Chrome at both widths. `/`, `/ko/` and `/ko` answer 200 with the right page, so the hand-written `amplify.jsonc` and its routes work. An unknown address answers 404 with the plain text `Not Found`. `aws amplifygen3 logs-config get` shows that no access logs are set up for preview. The "Not tested" line above still holds for other browsers and real phones.
- 2026-12-24 12:15 KST: **production** deployment, after the author approved it: `aws amplifygen3 deploy -e production`. The CLI printed <https://thyrida.amplify.app>. The app code was the same as in the preview. The same 94 checks passed there in Chrome, `/`, `/ko/` and `/ko` answer 200, and an unknown address answers 404.
- 2026-12-24, right after that: turned off production's access logs, which are on at 5% by default, with `aws amplifygen3 logs-config edit` (`logs-config.md`). A few requests, including these checks, came in before that.
- 2026-12-24 17:26 KST: second production deployment, after the author approved it, with the same command as before from `deployment-deploy.md`. It put three text changes online: the Korean page now calls the app Thyrida, both pages have a "Choose a language" install step, and the debugging step has one reworded sentence. The skill was used for the deployment only, not for the text. The same 94 checks passed on the live site, and `aws amplifygen3 logs-config get` still shows access logs turned off.
- 2026-12-25 07:21 KST: third production deployment, after the author approved it, with the same command. It put online the text for the first public test build: where to download it and its signing certificate value, which matched the released file. The skill was used for the deployment only, not for the text. The same 94 checks passed on the live site, and access logs are still turned off.
- 2026-12-25 07:49 KST: fourth production deployment, after the author approved it, with the same command. It put links to the messenger's source code online in the top bar and the footer. The skill was used for the deployment only. The same 94 checks passed on the live site, both new links open the messenger's repository, and access logs are still turned off.
- 2026-12-25 20:34 KST: fifth production deployment, after the author approved it, with the same command. It replaced the signing certificate value on both pages, because version 0.34 of the app is signed with a new key. The new value matched the released file. The skill was used for the deployment only. The same 94 checks passed on the live site, and access logs are still turned off.
