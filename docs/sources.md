# Sources: where every fact on this site comes from

Use this file whenever the owner says "update the site", "a new version is out" or "add X". For each source it lists what the site takes from it, where that lands, and how to spot a gap. Nothing on the site should state a fact that is not traceable to a row here.

Local checkouts live in `~/Projects/` (same as `/mnt/data/Projects/`). Pull before reading: `git -C ~/Projects/<repo> pull --ff-only`.

## 1. Quick gap check

Run these, then read the sections below for whatever changed.

```bash
npm run snapshot:github             # stars and latest release of every repo in src/data/repos.json
git -C ~/Projects/ai-usagebar log --oneline $(git -C ~/Projects/ai-usagebar describe --tags --abbrev=0)..HEAD | head
node scripts/refresh-videos.mjs     # podcast metadata and thumbnails (falls back to the cache when YouTube refuses)
python3 scripts/tally-projects.py   # the year's commits, PRs, issues, lines of code and blog posts (section 9)
grep -o 'href="/en/20[^"]*"' ~/Projects/akitaonrails-hugo/content/_index.en.md | head -20   # blog highlights, newest first
```

Stars and release tags on the pages are read from GitHub at build time, with `src/data/github-snapshot.json` as the fallback, so those never need a text edit. Everything else below does.

## 2. GitHub repositories

| Source | Local path | Facts taken | Lands in | Gap signal |
|---|---|---|---|---|
| [akitaonrails/ai-usagebar](https://github.com/akitaonrails/ai-usagebar) | `~/Projects/ai-usagebar` | Provider list (`VendorId::display_name` in `src/vendor.rs`, 38 at v1.61.0); front ends (Omarchy Quattro, Waybar, TUI, GNOME, KDE Plasma 6, macOS tray, Windows tray); alert at 97%, 100% critical, credits warning 48h; HTTP 429 backoff of 5 minutes; `detect`, `usage --json`; multiple accounts; claudebar compatibility; install commands (README "Install"); MIT license | `src/data/usagebar.ts` (providers, install, quickstart), `src/i18n/locales/en/usagebar.json`, home tool block (`home.json` `tools.items[0]`), `common.json` `nav.usagebar.note` ("38 AI providers") | A new or removed `VendorId`; a changed default threshold in `[notifications]`; a new platform or install channel in the README |
| [akitaonrails/ghpending](https://github.com/akitaonrails/ghpending) | `~/Projects/github-pending` (note the folder name) | Fork to upstream behavior; SEC/QUA alerts for owned repos; own items de-emphasized; sort modes `activity`, `name`, `count`, `stale`; `--limit`, `--subscribed`; batched GraphQL with a token; themes and `TCLOCK_WIDGET_THEME`; install via Homebrew, AUR, Cargo, mise; MIT | `src/pages/[...locale]/ghpending.astro` (usage and install commands), `ghpending.json`, home tool block (`tools.items[1]`) | A new flag or sort mode in the README "Usage"; a new install channel |
| [akitaonrails/clock-tui](https://github.com/akitaonrails/clock-tui) | `~/Projects/clock-tui` | Modes (clock, timer, stopwatch, countdown); widgets (up to 2, 4 or 6 per row, `position = "bottom"`, groups with `g`, `z` clock-only, popup actions); themes `default`, `evangelion`, `nerv` and `Shift+T`; release targets x86_64 and aarch64; AUR `clock-tui-bin`; fork of race604/clock-tui; screenshots and demo GIFs in `assets/` | `clock-tui.astro` (config example, commands), `tclock.json`, home tool block (`tools.items[2]`), `public/media/tclock-*.mp4` | New widget options in README "Clock widgets"; new themes; new screenshots in `assets/` |
| Owner's tclock config | `~/.config/tclock/config.toml` | The real widget setup shown on the tclock page, trimmed (mount exclusions removed) | `clock-tui.astro` `config` | The file changed |
| [akitaonrails/my-skills](https://github.com/akitaonrails/my-skills) | `~/Projects/my-skills` | Skill names and what each does (each `SKILL.md` description); the symlink layout and harness table (README "Consumers"); "about two dozen" skills (23 directories on 2026-09-23); the "do not copy" warning | `workflow.json` (`skills.items`, `links`, `copy`), `src/data/workflow.ts` (`skillIds`), home `sisters.items[2]` | A skill added, renamed or removed; a new harness in the Consumers table |
| [akitaonrails/ai-memory](https://github.com/akitaonrails/ai-memory) | `~/Projects/ai-memory` | `ai-memory run claude` and `ai-memory run codex --yolo` continuing the same workstream (README, "If in doubt, start your harness with ai-memory run"); the one-line product description | home `switch` section, `workflow.astro` start block, home `sisters.items[0]` | The `run` syntax changes. The full story belongs to the ai-memory site; link, do not repeat |
| [akitaonrails/ai-jail](https://github.com/akitaonrails/ai-jail) | `~/Projects/ai-jail` | One-line description only | home `sisters.items[1]` | The sister site's tagline changes (`~/Projects/ai-jail-web/src/i18n/locales/en/common.json` `site.tagline`) |
| [akitaonrails/llm-coding-benchmark](https://github.com/akitaonrails/llm-coding-benchmark) | not cloned | Repository link | `src/data/articles.ts` `benchmark.repo` | None; numbers come from the blog posts (section 3) |
| [akitaonrails/distrobox-gaming](https://github.com/akitaonrails/distrobox-gaming) | `~/Projects/distrobox-gaming` | Emulator list, recomp and port examples, Wine and NexusMods roles, playbook commands (README intro, "Quick Start", "Commands"); Steam inside the box (`docs/distrobox-gaming-prompts.md`, README "Steam"); NVIDIA and lib32 fix (README "GPU Preference"); host launchers and validation script (README "Host-side launchers"); save backups (`docs/save-backups.md`); Proton compatibility database (README, `docs/steam-proton-compatibility.md`); gaming workspace (`docs/hyprland-gaming.md`); ogm integration (`docs/ogm-launcher.md`); 96 notes in `docs/` and first commit 2026-04-11 (`src/data/games.ts`) | `games.json`, `games.astro`, `src/data/games.ts` | New emulators or roles in the README intro; the `docs/` count |
| [akitaonrails/omarchy-games-menu](https://github.com/akitaonrails/omarchy-games-menu) | `~/Projects/omarchy-games-menu` | `ogm` CLI plus QuickShell overlay; SteamGridDB covers; GitHub release checks; sort options; Super+G suggestion; AUR install; `screenshot.jpg` | `games.json` `menu`, `games.astro` `ogm`, `src/assets/img/shots/games-menu.jpg` | README "Using the overlay" changes; a new screenshot |

All repositories whose stars and releases the build reads are listed in `src/data/repos.json`. Add a repo there and `src/data/site.ts` `repoUrl()` and `RepoMeta` work for it.

## 3. The blog (akitaonrails.com)

Local checkout: `~/Projects/akitaonrails-hugo`. English posts are `index.en.md` next to the Portuguese `index.md`, published under `/en/`.

| Source | Facts taken | Lands in |
|---|---|---|
| Homepage highlights ("Destaques"), `content/_index.en.md`, block `aor-featured__list` | Which posts to feature, their English titles and descriptions | `src/data/articles.ts` (address, date, hue) and `articles.json` (title, summary, rewritten short) |
| [LLM Benchmark v4 Part 1](https://akitaonrails.com/en/2026/09/15/new-llm-benchmark-v4-retesting-all-top-llms-part-1/) | Rebuilt from scratch the third time; Rails app; over $4,000 in 9 days | `articles.ts` `benchmark`, `writing.json` `benchmark` |
| [LLM Benchmark v4 Part 2](https://akitaonrails.com/en/2026/09/15/new-llm-benchmark-v4-retesting-39-llms-part-2/) | 39 models; 7 sprints; 14 sabotages based on real CVEs; ranked by vigilance; the cost-score chart (`v4-cost-score-en.png`, S3) | same, plus `src/assets/img/shots/benchmark-v4-cost-en.png` |
| [LLM Benchmark v4: Opus 5.5, GPT 6...](https://akitaonrails.com/en/2026/09/23/llm-benchmark-v4-opus-5-5-gpt-6-sol-luna-mimo-2-6-grok-4-7/) | September 2026 v4 round: 5 models bringing the v4 table to 44 models (`benchmarkV4Sep23`). No new chart; the site keeps the Part 2 chart | `articles.ts` `benchmark.models` |
| [LLM Benchmark v5: How Much Does It Cost to Be Competent Enough?](https://akitaonrails.com/en/2026/11/20/llm-benchmark-v5-how-much-does-it-cost-to-be-competent-enough/) | 16 Tier-A commercial models on a greenfield Rails app: all passed with zero nudges, 95x cost spread ($0.15 on GPT-6 Luna to $14.19 on Grok 4.7) driven by prompt caching (`benchmarkLatest`, `benchmark.latestRound`) | `articles.ts`, `writing.json`, `/agi/` (`plateau`, `efficiency`), `/limits/` (`price`) |
| Oct–Nov 2026 posts (`benchmarkV4Final`, `benchmarkHomeHw`, `benchmarkOsVerdict`, `benchmarkB300`, `inkling2Mini`, `jensenHuang`, `vibecodedSecurity`, `formalProofs`, `noMoreHtmlCss`, `trainedOwnModel`, `btrfsNotExt4`, `jevBenchmark`, `riemannProof`) | Local RTX 5090 open-model results (`Qwen3.8 Flash-Next` on Basalt at 400 tok/s, `Inkling 2 Mini` at 100/100), B300 self-hosting math ($218–$864/day vs ~$1/run), vibecoded Linux GUI hardening (SQLCipher, TPM2, Bubblewrap), Jensen Huang / Nvidia circular deals, BTRFS snapshots | `articles.ts`, `writing.astro`, `/agi/`, `/limits/`, `/students/`, `/setup/` |
| Dec 2026 posts (`reaRecomp`, `artexSecurity`, `macosOnLinux`, `qwen4Champion`, `darioControl`, `reaQwen4`, `frankMediaGen`, `frankMegaRust`, `hybridQwen4`, `museGlimmer`, `frankMegaLessons`, `retro2026`) | Meta's Apache 2.0 `Muse Glimmer 1.5` 30B hitting 100.0/100 on `benchmark-v3` in 30.7 min on one RTX 5090 (0 GB RAM offload), `Gemini 4 Neon` as #1 commercial daily driver, hybrid Opus + local Qwen 4 cutting API spend 37.9%, Anthropic's ~$1.5T Nasdaq IPO (`ANT`) and December 2026 crypto panic vs Lean guided brute force, `FrankMega` rewritten in Rust/Topcoat, REA passing 505k stars, 18,397 newsletter subscribers and 45 issues | `articles.ts`, `writing.astro`, `index.astro`, `setup.json`, `frank.ts`, `newsletter.ts`, `/agi/`, `/limits/`, `/games/`, `/workflow/` |
| [Talking a Bit About My AI Skills](https://akitaonrails.com/en/2026/09/17/talking-about-my-ai-skills/) | The daily ritual and its one-line prompts; skill rules; "more than 40 repositories"; the second-monitor screenshot; knowledge over skills. (Its PR counts were replaced by the tally in section 9.) | `workflow.json`, home `desk`, `src/assets/img/shots/desk-second-monitor.png` |
| Second-monitor screenshot in that post | 43 projects checked, 6 with pending work | home `hero.shotCaption` |
| [Vibe Code: From Zero to Production in 6 Days](https://akitaonrails.com/en/2026/02/16/vibe-code-zero-to-production-in-6-days-the-m-akita-chronicles/) | Newsletter stack built in six days, 201 commits | `newsletter.json` `story` |
| `content/about.en.md` | Blogging since 2006; X account is protected per the blog, but the owner said on 2026-09-23 that none of his social accounts are protected (the site no longer says so); YouTube channel finished, still valuable; no sponsorships | `common.json` `social`, `writing.json` `hero` |

**"More on my blog" lists.** Every tool and technique page ends with (or, on the setup page, embeds per section) the owner's most recent posts on that subject, newest first. The map is `related` in `src/data/articles.ts`; titles and one-line summaries are in `articles.json`, rewritten from each post's `description`. The home page's tool blocks link each tool's dedicated post (`post` in the `tools` list of `index.astro`). To find candidates for a subject: `grep -l -i '<keyword>' content/2026/*/*/*/index.en.md | sort -r`, then read the post's `description` and check the context, since a keyword can appear in passing. The English address is `/en/<yyyy>/<mm>/<dd>/<slug>/` with `slug` from the post's front matter; check it answers 200 before adding it.

| Subject | Posts (ids in `articles.ts`) |
|---|---|
| ai-usagebar | usagebarPost, memorySwitch, tuiPost, toolkitTips |
| ghpending | ghpendingPost, githubBlock, bend2 (ported ghpending), skills |
| tclock | dayToDay, bend2 (ported tclock), tuiPost, skills |
| Workflow | skills, shipMore, hotTake, openSourceAi, marathon |
| Games | emuDistrobox, racingGames, dayToDay |
| Omarchy (setup) | omarchyDualGpu, omarchyThinkpad, nwOmarchy |
| Orchestrators (setup) | hotTake, typesafe, toolkitTips |
| Memory (setup) | aiMemory2, memorySwitch, memoryPost |

No post mentions Herdr or the games launcher by name yet (checked 2026-09-23); add one when it exists.

Gap signal: a new post in the highlights block that is about AI. Add it to `articles.ts` and `articles.json`, and to a group in `writing.astro`. When a new benchmark round is published, update `benchmark.latestRound` and add the post as `benchmarkLatest` (move the old one to its own id if it should stay listed).

## 4. The newsletter (The M.Akita Chronicles)

| Source | Facts taken | Lands in |
|---|---|---|
| `~/Projects/akitando-news` (private repo): `README.md`, `AGENTS.md`, `CLAUDE.md` | Weekly, in Portuguese, M.Arvin persona; Discord and X (every 30 min) intake; summaries and illustrations; credibility check for `#suspect` stories; Sunday sections list; Sunday night assembly and approval gate; podcast with a cloned voice and M.Arvin's; Monday 7 a.m. BRT email and blog; two Rails apps sharing a `content/` folder plus a Hugo blog | `newsletter.json` `pipeline`, `stack` |
| https://themakitachronicles.com (live / 2026 Retrospective screenshot) | Subscriber counter (18,397 on 2026-12-20); the screenshot | `src/data/newsletter.ts`, `src/assets/img/shots/newsletter-home.png` |
| The Spotify show, https://open.spotify.com/show/7MzG2UB7IAkC3GAwEXEIVD (owner's screenshot, `~/Pictures/Screenshots/screenshot-2026-09-23_16-53-38.png`) | Rating 4.6 from 126 ratings; blog posts now published as episodes too (owner, 2026-09-23); the screenshot | `src/data/newsletter.ts` `spotify`, `newsletter.json` `spotify`, `src/assets/img/shots/spotify-show.png`, home `newsletter.text` |
| https://blog.themakitachronicles.com (live / 2026 Retrospective) | Latest issue number (#45 on 2026-12-20); the screenshot | same, `newsletter-blog.png` |

The repository is private. Never quote code, prompts, credentials, environment variable values or infrastructure details from it. Model names change often there; the site does not name them on purpose.

## 5. Videos (podcasts page)

| Source | Facts taken | Lands in |
|---|---|---|
| The seven appearances the owner listed (Inteligência Ltda #1970 added 2026-11-02) (YouTube IDs in `src/data/videos.config.json` `appearances`) | Title, channel, date, duration, views; summary from each video's description, chapters and related clips | `src/data/videos.json` (generated), `podcasts.json` `items` (summaries, written by hand) |
| The owner's two YouTube playlists (2026-09-23): [podcasts, talks and lectures](https://www.youtube.com/playlist?list=PLdsnXVqbHDUf73fY4oNcXIuAjxGf8hTjj) and [interviews](https://www.youtube.com/playlist?list=PLdsnXVqbHDUcjiwcY87avf7RWuQX5cF9g) | Links only, for everything not on the page | `site.ts` `playlists`, `podcasts.json` `all` |
| The SBT News segment the owner sent on 2026-09-25 (`videos.config.json` `tv`) | Title, channel, date, duration, views; summary from the video's description (UN General Assembly on AI risks, AI companies' warnings, global security, AI and deepfakes in the Brazilian elections) | `videos.json` `tv` (generated), shown at the top of `/podcasts/` under "On TV"; `podcasts.json` `items` |
| [Cortes do Flow](https://www.youtube.com/@cortesdoflow) and [Talk Flow](https://www.youtube.com/@TalkFlow/videos) | Clips cut from the three Flow episodes | `videos.config.json` `cuts`, generated into `videos.json` |

How the cuts were found: list the channel's uploads with `yt-dlp --flat-playlist`, find the positions of a few known clips, fetch the neighbors, and keep only videos whose description says `ASSISTA COMPLETO: https://youtube.com/live/<episode id>`. Titles alone are not enough: several clips do not name the guest, and one clip about the owner ("Convidado é 100% SINCERO sobre FABIO AKITA") comes from another guest's episode and is left out. There are also clips from an August 2024 Flow appearance that is not on the owner's list.

YouTube answers bursts of requests with a bot check. `refresh-videos.mjs` caches every fetch in `.cache/videos/` and falls back to it; `--cached` skips YouTube entirely.

## 6. The owner's own words

| Source | Lands in |
|---|---|
| Owner's instructions (2026-09-23): to use distrobox-gaming, clone the repo, open Claude Code in it and ask for the container and the games you want; you provide your own path with ROMs and other binaries | `games.json` `use`, the "How to use it" section on `/games/` |
| Owner's instructions (2026-09-23): favorite models. With a paid Anthropic or OpenAI subscription on the Pro plan, the latest Opus or GPT Sol at medium effort covers about 90% of cases; Kimi K3 and GLM 5.3 on their own subscription plans are in the rotation when Claude or GPT hits quota, thanks to ai-memory | `setup.json` `models`. Model names change with each release: update when the owner's daily driver changes |
| Owner's instructions (2026-09-23): the loop does not end at release; kaizen, continuous improvement of tools, setup, harness instructions and skills from the problems found. The quote "Every line in these skills is a scar" and the two pr-bump rules are from the skills post (section 3) | `home.json` `loop`, `workflow.json` `kaizen`, diagrams `home-loop` and `workflow-pipeline` |
| Owner's instructions (2026-09-23): the intro line (programmer for 30+ years, entrepreneur, speaker, writer, former YouTuber) linking to LinkedIn | `home.json` `hero.intro` |
| Owner's instructions (2026-09-23): contact email `boss@akitaonrails.com` and the warning that goes with it (no sales, no sponsorship, no automatic reply, silence means no) | `site.ts` `site.email`, `home.json` `contact`, footer `Contact` link to `/#contact` |
| Owner's instructions (2026-09-23): runs Omarchy and donated to its foundation; tmux mainly so nothing dies when a terminal closes; tried Herdr and agent orchestrators and did not need them personally, without calling them useless; memory matters most | `setup.json`, `setup.astro`. Third-party facts below |
| Owner's instructions (2026-09-23): social networks and what each is for; the phrases he is known for; "not a paid content creator, no sponsorship, no Patreon, no subscriptions, no monetized views, self-sustained, does it for leisure" | `common.json` `social` and `footer.about`; `home.json` `independence`. The phrases are spread, one per place: "excitement is inversely proportional" in `home.json` `writing.quote`, "ship first, fix later" in `home.json` `loop.quote`, "voluntary trade" in `home.json` `independence.quote`, "AI is a mirror" in `workflow.json` `numbers.quote`, "apologize rather than ask permission" in `writing.json` `sections.opinions.quote` |
| Sister sites' designs: `~/Projects/ai-jail-web`, `~/Projects/ai-memory-web` | The component set, the scripts and the rules in `docs/design-system.md` |

## 6b. Third-party tools (setup page)

Checked 2026-09-23. Describe them fairly and link to the vendor; re-check before changing the wording.

| Tool | Facts taken | Source |
|---|---|---|
| Omarchy | DHH's Linux distribution, Arch plus Hyprland; tagline "the malleable OS for the age of agents" | https://omarchy.org |
| Omacom Foundation | The nonprofit that funds Omarchy and the open source projects under it; donations at donate.omarchy.org | https://omarchy.org/foundation/ (the domain `omacom.foundation` is a parked domain for sale; never link it) |
| tmux | Terminal multiplexer, sessions survive the terminal window | https://github.com/tmux/tmux |
| Herdr | Rust agent multiplexer: tmux-style panes and sessions plus a sidebar with each agent's state (working, blocked, done) | https://herdr.dev, https://github.com/herdrdev/herdr |
| Conductor | macOS app running several Claude Code or Codex agents in isolated git worktrees, one window for their diffs | https://www.conductor.build |
| Claude Squad | Terminal app giving each agent (Claude Code, Codex, Gemini, Aider) its own tmux session and git worktree | https://github.com/smtg-ai/claude-squad |

Vibe Kanban was considered and left out: its repository announced it is being sunset.

## 7. Images

| Image | Source |
|---|---|
| `src/assets/img/gen/*.webp` | Generated with Gemini from `scripts/prompts/`. See `docs/images.md` |
| `src/assets/img/og.png` | Generated from `scripts/prompts/og.txt`, cropped to 1200x630 |
| `src/assets/img/shots/omarchy-quattro-panel*.png`, `tui-openai.png`, `macos-tray-dashboard.png`, `windows-tray-dashboard.png`, `kde-plasmoid.png` | `~/Projects/ai-usagebar/screenshots/`, cropped: the Quattro panel to the open panel (`-crop`), the TUI to its top 1250 px, and the trays at card boundaries (macOS 640x550, Windows 488x556 from x=13, KDE 515x408) so they line up in one row |
| `ghpending-digest.png` | `~/Projects/github-pending/docs/screenshot.png` |
| `tclock-nerv.png`, `tclock-evangelion.png`, `public/media/tclock-*.mp4` | `~/Projects/clock-tui/assets/` (GIFs converted with ffmpeg, see `docs/images.md`) |
| `games-menu.jpg` | `~/Projects/omarchy-games-menu/screenshot.jpg` |
| `desk-second-monitor.png`, `benchmark-v4-cost-*.png` | The blog's S3 bucket, from the posts in section 3 |
| `newsletter-home.png`, `newsletter-blog.png` | Screenshots of the live sites, 1440 px wide, cropped |
| `src/assets/img/portrait/akita.png` | `~/Projects/akitando-news/docs/images/akita.jpg`, redrawn and cut out (docs/images.md, "Portrait") |
| `src/assets/img/video/*.jpg` | YouTube thumbnails, downloaded by `scripts/refresh-videos.mjs` |

## 8. Page by page

| Page | Built from |
|---|---|
| `/` | The hero carousel (the intro, then /limits/, /agi/, /students/, /workflow/, /podcasts/, /newsletter/: kickers and titles reuse each page's own strings, the one-line texts summarize those pages), blog post on skills (desk, loop), ai-memory README (switch), the three tool repos (tool blocks), sister sites, benchmark posts, blog highlights, owner's words (phrases next to the loop, the writing and the independence note; social) |
| `/workflow/` | my-skills repo, skills blog post, ai-memory README, the tally (section 9) |
| `/setup/` | Owner's words and the third-party sources in section 6b |
| `/ai-usagebar/` | ai-usagebar repo |
| `/ghpending/` | ghpending repo |
| `/clock-tui/` | clock-tui repo, owner's tclock config |
| `/writing/` | Blog highlights and the benchmark posts |
| `/newsletter/` | akitando-news repo, the two live newsletter sites, the six-days post |
| `/podcasts/` | The SBT News TV segment, the five videos, the two complete playlists (`site.ts` `playlists`), Cortes do Flow |
| `/games/` | distrobox-gaming and omarchy-games-menu repos; the REA launchers and rea-launcher-sdk (the owner's posts of 2026-10-29, "Playing with PC Ports: Colin McRae Rally 1", and 2026-11-02, "I Fixed Several Old Racing Games Using AI" and "Creating a Framework for AI with AI: REA Launcher SDK", read 2026-11-02: what each game needed before, what each launcher adds, the SDK steps, its numbers and its setup; the gameplay frames in `src/assets/img/shots/launchers/` are the poster frames of the videos in those posts, or a frame from the video where the poster had a play button; repos in `repos.json`, releases from the GitHub snapshot; distrobox-gaming now installs the racing games through the launchers; Rad Mobile from the rea-rad-mobile README, read 2026-11-12, its card image is the README's `docs/screenshots/widescreen.jpg`; the Initial D and Wangan Midnight series from the rea-teknoparrot-initial-d-series and rea-teknoparrot-wangan-series READMEs, read 2026-11-14, card images from their `docs/images/` (`ta5-race.jpg`, `mt3dxp-4k.jpg`); the Sega Racing Arcade and Nintendo Arcade series from `rea-teknoparrot-sega-series` and `rea-teknoparrot-nintendo-series` READMEs, read 2026-11-27, card images `sega.jpg` (SEGA Racing Classic gameplay frame) and `nintendo.jpg` (`docs/images/mkdx-race.jpg`)); Fun to Drive (playmate-fun-to-drive: README, its v0.9.0 playthrough video (`docs/media/playthrough-v090.mp4`) copied to `public/media/fun-to-drive.mp4` on 2026-10-19, the README's Features list as of v0.9.0, the live GitHub Pages build; the README calls the car "the Roadster", the Tesla Roadster framing is the owner's words) |
| `/agi/` | The owner's 2026 posts and his X post of 2026-09-26, plus the outside sources in section 11 |
| `/students/` | The owner's two X posts of 2026-09-25, his 2026 posts, Akitando, the ai-memory repository, and the outside sources in section 12 |
| `/book/` | The book repository (`~/Projects/ai-book-2026`): README, CHANGELOG, `book/outline.yml`, the release and its PDFs (section 14) |
| `/limits/` | The owner's posts of 2026-09-28, 2026-10-11, 2026-10-12 and 2026-10-13, the PhotoCraft and REA repositories, and the outside sources in section 13 |
| `/frank/` | The six Frank repos and their blog posts (section 10), owner's words on the name |

## 9. The yearly tally (workflow page, "What that adds up to")

`scripts/tally-projects.py` writes `src/data/tally.json`; the workflow page reads totals and the per-project table from it. Rerun it whenever the owner asks for current numbers, and always at a year boundary (`--year`).

**Which projects.** Every folder in `~/Projects` matching `ai*`, `frank*` or `Frank*`, plus `github-pending` (ghpending), `clock-tui`, `distrobox-gaming`, `akitaonrails-hugo` (the blog, remote `akitaonrails.github.io`), `llm-coding-benchmark`, `omarchy-games-menu`, `akitando-news`, `google-calendar-tui` and `tropicalruby2026` (the keynote; folder has no dash, repo `tropicalruby-2026`). The owner gave this list on 2026-09-23. A folder only counts when it is a git checkout with commits in the year, so the non-git folders (ai-babel, aitrepreneur-krea2-docker, frank_manga, frankmd_zed_extension, frank_oracle, Frank360, Frankenstein-AI) drop out on their own. `frank-sherlock-bin` is skipped: it is the AUR packaging of FrankSherlock. New projects matching the patterns are picked up automatically; new names outside them go in `EXTRA`.

**What is counted, all within the year.**

| Figure | How |
|---|---|
| Commits | `git rev-list --count --no-merges` on `origin/HEAD` after a fetch, so a checkout with local changes that cannot pull (llm-coding-benchmark and akitando-news had some) is still counted up to date |
| Lines of code added | Sum of added lines from `git log --numstat`, leaving out: lockfiles; minified, map, SVG, CSV, JSON and notebook files; images, fonts, audio and video; `.po` translations, `.eml` samples and `.sgf` game records; `node_modules`, `vendor`, `dist`, `target`, `public`; and per-project folders in `EXCLUDE` |
| Prose added | Added lines in Markdown and text files. Recorded in the JSON, not shown on the site |
| Merged PRs, closed issues | GitHub search API, `merged:`/`closed:` within the year. Needs `gh` logged in; the script sleeps between calls for the 30-a-minute limit |
| Blog posts | For the blog only: `content/<year>/*/*/*/index.md`. Lines are not counted for the blog, because most of its added lines in 2026 are edits and translations of old posts |
| Private | Flagged from `gh repo view`; private repos are counted but not linked |

**Per-project exclusions (`EXCLUDE`) and why.** `llm-coding-benchmark/results*`: code written by the models under test. `akitando-news` `content` folders: the newsletter bot's weekly output. `frank_go/data`: joseki and tsumego collections. `frank_fbi/suspects`: sample emails being analyzed. `frank_yomik/fonts`: a vendored font repository (336k lines). `FrankGeary/help`: upstream Geary's translated help pages. `FrankMDFast/tests/fixtures`: sample fixture corpus. `ai-book-2026/inventory`: generated post and link inventories (and `.qmd` chapters count as prose). `frank-japanese` `data` and `static/*-data.mjs` / `spoken-japanese.mjs`: vocabulary and kanji datasets.

**No "size of the tree" number.** It was tried and dropped: FrankGeary is a fork of GNOME Geary and clock-tui a fork of race604's, so counting the current tree credited upstream's code (FrankGeary alone measured 180k lines). Everything shown happened in the year.

**Sanity check before publishing.** Look at any project whose lines added are far above its commit count suggests (thousands of lines per commit). Find the folder with
`git -C <repo> log --no-merges --since=<year>-01-01 --numstat --format= origin/HEAD | awk -F'\t' '$1!="-"{split($3,p,"/"); a[p[1]"/"p[2]]+=$1} END{for(k in a) print a[k], k}' | sort -rn | head`
and add it to `EXCLUDE` when it is data, vendored or generated.

**First run, 2026-09-23:** 30 projects, 6,330 commits, 783 merged PRs, 486 closed issues, 1,077,444 lines of code added, 121 blog posts.

## 10. The Frank projects (`/frank/`)

**Which six.** Public repositories named `frank*`, listed with `gh repo list akitaonrails --limit 300 --json name,stargazerCount,pushedAt,description`, ranked by stars and kept only when still maintained (pushed in the last few weeks). On 2026-09-24: FrankMD, FrankSherlock, FrankYomik, FrankMega, frank_karaoke, frank_scanlation. Left out: frank_investigator and frank_fbi (owner's request), FrankClaw (README says not done, no push since May). The list, the stack line and the post ids live in `src/data/frank.ts`; the repos in `src/data/repos.json` (stars and releases come from `npm run snapshot:github`, which needs `GITHUB_TOKEN=$(gh auth token)` once the anonymous limit is hit).

**The smaller ones.** The owner added five more the same day, shown as compact cards (`small` in `frank.ts`): frank_mangaplus, frank_go, frank_type, frank_lyrics and frank_geary. Their "itch" lines come from the owner's own reasons in the day-to-day post (2026-07-12), the Frank GO post and the READMEs. For Frank Geary the README's sidebar screenshot is used, since its autocomplete screenshot shows real email addresses.

**Owner's swap (2026-09-24).** Frank Manga+ moved up to the main six (next to Frank Yomik) and Frank Karaoke down to the smaller ones (next to Frank Lyrics), so the main six are the owner's pick, no longer strictly the most starred. The main section's lede says "my main ones" for that reason.

**What each card says.** The first paragraph and feature list of each README (local checkouts in `~/Projects`: FrankMD, frank_sherlock, frank_yomik, frank_mega, frank_karaoke, frank_scanlation, FrankGeary, frank_type, frank_go, frank_lyrics; frank_mangaplus has no local checkout, clone it). The "itch" line paraphrases the README's own reason for the project. The screenshot is the README's main image, copied to `src/assets/img/shots/frank-*.jpg` (FrankMD's comes from its S3 link; Frank Karaoke's landscape score shot is cropped to 16:9 on the score side).

**The name.** Frank Rosenblatt and the Perceptron (1957): the FrankMD README and the FrankMD part 1 post; the first AI hype and AI winter: the "RANT: Did AI Kill Programmers?" post. The Frankenstein double meaning, "niche itches" and "test beds for the AI workflow": the owner's own words, 2026-09-24.

**Posts per card.** Search the blog for each project name in `content/2026/**/index.en.md` and link the post dedicated to it plus any post where it is a main subject. New post about a Frank project: add it to `articles.ts`, the `articles` catalogs (real Portuguese title in `pt-br`) and the project's `posts` in `frank.ts`.

**Refresh.** Rerun the `gh repo list` above; update `count` and `countDate` in `frank.ts`; swap a project only when another one clearly passes it in stars and activity.

## 11. Why AGI doesn't matter (`/agi/`)

An opinion page asked for by the owner on 2026-09-26. English first; he reviewed it and the five translations followed the same day. Structure in `src/data/agi.ts`, words in `en/agi.json`.

**His positions.** The main source is "You're an idiot if you believe the misleading ads from OpenAI, Anthropic and Nvidia" (2026-09-09): AGI as a deliberately empty marketing word, Huang declaring it for a model trained on his chips, the Navier-Stokes brute force, hype and doom as the same pitch, "demand proof". The rest comes from the 2026 posts linked in each section (the February rants for the Rosenblatt history and "AGI is not achievable", the v4 benchmark parts for saturation, the Fable 5 post for datacenter numbers). His framing at the owner's request: AGI is poorly defined, so poorly testable, so in his opinion a marketing term that keeps valuations and IPOs high. The X post (https://x.com/AkitaOnRails/status/2103930940179226812) gives the "tools, my servants" quote and the efficiency point; its Portuguese original is quoted as posted.

**Section 4, the scary stories (added 2026-09-26 at the owner's request).** His framing: the reported "AI attacks" are human decisions (a door left open, a tool pointed at a target), not AI out of control, and state hacking is decades old. Hugging Face and RubyGems come from his 2026-09-09 post and the OpenAI incident report it links; Replit from his 2026-07-11 post on agents deleting things and Fortune; the Chinese espionage case and the "blackmail" scenarios from Anthropic's own write-ups; Stuxnet from Wired (Zetter); North Korea from the DOJ charges (via PBS) and the FBI Bybit alert; China from Nextgov (OPM) and the FBI/CISA statement (Salt Typhoon). The quote is his X post https://x.com/AkitaOnRails/status/2103884967168065543, first lines only, as he asked; the gun-maker line is his usual saying.

**Section 3, the frontier (added 2026-09-28 at the owner's request).** Summarizes his post "The limits of LLMs: good at reproducing what exists, expensive for what doesn't" (2026-09-28): training sees only public code (The Stack v2, 67.5 TB from 104.2 million public repos; Octoverse 2025, 81.5% of GitHub contributions private), reproduction is fast and cheap when something similar was in training, novelty turns into long loops with no reward and costs dearly (Navier-Stokes as the example), and what helps (hand-fed references, oracles, objective tests). On 2026-09-28 the owner asked to keep the section on these conclusions, without his personal retro projects (nes-to-sms, the Super Mario ones), which stay in the linked post. The research and steelman points (ARC-AGI-2 0% for pure LLMs, LiveCodeBench, GSM-Symbolic, AlphaEvolve and o3 as search over a verifier, Navier-Stokes at about 130 billion output tokens and an estimated $15 million) come from the same post and its links. The quote is his closing line in both languages. The later sections were renumbered 4 to 9.

**Section 5, the doom (added 2026-09-26 at the owner's request).** His framing: the "I'm ex-lab" warnings bring feelings and forecasts, no checkable evidence; don't trust anybody. The Coxon facts come from his 2026-09-09 post as updated on 2026-09-25 (vesting, the Pirate Wires report on the PR firm DEY.). Keep the hedges: the amplification timing ("within minutes", "WSJ 18 minutes earlier") comes from Parker Thayer's thread and is not independently confirmed; the PR-firm booking rests on one email and two unnamed sources. The relationship map (`src/components/AgiNetwork.astro`) is drawn in code, not generated, so every name is exact and every label translatable. There is no diagram by David Sacks: he made the argument in text and on All-In; the map in the owner's post is by @Hesamation. Ours keeps only edges a source supports: solid for public records (Good Ventures funds Coefficient Giving, ex-Open Philanthropy, renamed November 2025; Karnofsky co-founded it, married Daniela Amodei in 2017 and joined Anthropic in 2025; Tallinn led Anthropic's Series A with Moskovitz investing personally; SFF grants to Encode, AI Futures Project and AIPI), dashed for reported ones (the amplification, DEY. booking interviews, the 2022 Good Ventures scholarship to Coxon). Left out: "Open Philanthropy was an early Anthropic investor" (wrong, it was Moskovitz personally) and the Irregular $6.8M link (unconfirmed). Two things in the owner's own post worth fixing there: NBC quotes Benton as "merely blistering", not "frenetic", and the Hugging Face remark was Josh Engels's.

**Outside sources.** Every URL in `agi.ts` was fetched on 2026-09-26 (openai.com, nytimes.com and x.com block bots; their text was checked through Wayback or search). Left out because they could not be verified: OpenAI's reported IPO filing and its size, a reported SWE-Bench Pro retraction, an Anthropic October 2026 listing target.

**Refresh.** New AGI claims or benchmark results: add the point to the section, its source to `agi.ts` with a date in the label when it matters, and keep the owner's own opinions marked as his.

**Sections 4 and 5, the plateau and learning (added 2026-10-13 at the owner's request).** The plateau summarizes "LLMs + Agents = competent enough" (2026-10-12): in his reading the last big leap in raw intelligence was reasoning (o1, 2024), 2025 made it cheaper (MoE, prompt caching), 2026 put it inside agents; Reuters (November 2024) on diminishing pre-training returns; Sutskever at NeurIPS 2024; Stanford AI Index 2025 (Arena gap between first and tenth model 11.9% to 5.4%); his benchmarks (no relevant change in general programming since Opus 4.5). The local-models point is his view on convergence, backed by Epoch AI: open-weight models about four months behind the closed frontier since January 2026 (2026-05-29) and a single consumer GPU running what was frontier 6 to 12 months earlier (2025-08-15; Epoch warns small models may be tuned to benchmarks). Left out on purpose: the 2026 AI Index shows the open versus closed gap widening again (0.5% to 3.3%), so the page cites Epoch's lag in months and marks the conclusion as his opinion. Learning comes from the later sections of the 2026-09-28 limits post (a served model is a static file; reinforcement learning needs a cheap verifiable reward; AlphaZero 2017, DeepSeek-R1). The owner asked on 2026-10-13 to leave the Genesys PI post out. The frontier section now keeps the novelty and brute-force points and sends the copying argument to `/limits/`; its public-code numbers and quote moved there. Sections renumbered to 11.

**Section 4, the math proofs (added 2026-11-27 at the owner's request).** Addresses the myth that proving old mathematical hypotheses brings AI closer to AGI. Sources: "Understanding the Alleged Proof of the Riemann Hypothesis" (2026-11-25) for Levent Alpöge and Claude's 17.4-million-line Lean 4 proof across 175,187 files, the Lean FRO / Mathlib joint statement and Andrew Sutherland's MIT verification log, dead scaffolding (`anyGeometry := True`, `mdlJunk`), and the near-zero practical impact (RSA/Bitcoin unaffected, algorithms already assume RH); "You're an idiot if you believe the misleading ads from OpenAI, Anthropic and Nvidia" (2026-09-09) and New Scientist for OpenAI's forced Navier-Stokes proof (~10,000 parallel agents, 88 hours, ~$15M) and CFD engineering already working without a proof. The distinction between closing the last leg of a 167-year-old problem and Bernhard Riemann originating the hypothesis in 1859 is marked as the owner's view. Sections renumbered to 12.

## 12. AI and students (`/students/`)

Asked for by the owner on 2026-09-27. English first; after a fact-check and his go-ahead, the five translations followed the same day. Structure in `src/data/students.ts`, words in `en/students.json`, the six Akitando episodes in `videos.config.json` `akitando` (refreshed with the other videos).

**His positions.** The trigger is his X post https://x.com/AkitaOnRails/status/2103300221799207150 (seniors can vibe code, students and juniors must write by hand, let AI do chores, review everything, tens of thousands of hours first; quoted in full with the Portuguese original; the post's typo "vibe codec" is shown as "vibe codar" at the owner's request) and https://x.com/AkitaOnRails/status/2103322331745604001 (ai-memory). Other points come from his 2026 posts: the mirror (2026-02-20), exoskeleton vs crutch (2026-04-11), the bootcamp bubble and "nobody becomes an engineer in a 1-month bootcamp" (2026-02-08), explaining goals and constraints (2026-06-24, 2026-04-15), review is not optional (2026-01-28), "a senior is someone who has been a junior in every topic they master" (2026-04-23). Why he made Akitando: the 2026-02-08 rant and episode #132 (2022). The "about 1,400 hours to a first junior job" is episode #72 (2020).

**Section 6, the question (added 2026-09-28 at the owner's request).** "If AI can do all the programming, why learn it?" Answered with his post of 2026-09-28 (the limits of LLMs): models replicate what was public (81.5% of GitHub contributions are private, per Octoverse 2025), novelty and private work are where they spin, someone has to define "right", build oracles, write objective tests and find unpublished references, legacy COBOL is mostly private (the 2026 arXiv paper he cites), and his closing line, quoted in both languages. The "next generation that closes the gaps" framing is his opinion and is marked "In my view". Later sections were renumbered 7 and 8.

**His X post of 2026-09-28** (https://x.com/AkitaOnRails/status/2104602262219771929), checked against both pages the same day: added the link between what bootcamps taught and what LLMs replace (section 2), the note to experienced resisters (section 1, with his "EU nunca vou ser" line as the quote, accent fixed), benchmark v4 Part 1 in section 3, and his closing "A única coisa que importa é realidade objetiva" after the takeaways. On /agi/, section 2 now says the frontier is hitting the ceiling.

**ai-memory numbers.** Measured on the checkout at 49147a5d, 2026-09-27: AGENTS.md 4,743 words (`wc -w`), 16 numbered invariants, 23 rows in `docs/security-boundaries.md` (22 enforced plus one proposal; the page shows 22), about 3,028 unit and 614 integration test attributes (the page shows 3,000+ and 600+, since the exact count depends on the grep). The "about 65 directives", "28 memory notes" and "more than 60 documents" come from his post (63 top-level docs, 69 with subfolders).

**Section 6, the language myth (added 2026-10-13).** From his post "Are There Better Languages for Programming with LLMs?" (2026-10-11) and the public repository akitaonrails/vibe-coding-benchmarks: 112 attempts (7 languages, 4 model configurations, 2 conditions, 2 repetitions); Sol and Opus correct in all 53 eligible attempts; Kimi and GLM 24 correct with the public tests (T1) against 16 without (T0); no failure was a type error. Section 4 also gained Indeed Hiring Lab of 2026-07-08 (software postings up almost 15% since Claude Code launched on 2025-02-24 while all postings fell 7%; 71% of the increase from May 2025 to May 2026 was senior roles; still about 27.5% below February 2020), fetched 2026-10-13.

**Fact-check, 2026-09-27.** An adversarial pass against every source corrected: the SignalFire 11% (big tech only), "ninefold 2012-2018" (Course Report: graduates about eightfold 2013-2018), the CFPB wording and link, "hired by Google" (the rant says "earn a Google salary" in two months), 23 boundaries (22 enforced), "added by hand" (reviewed and directed), "tens of thousands of hours" (his view; Ericsson's figure is 10,000 by age 20), the Anthropic sample (mostly junior), the unsourced "ten times", the vibe-coding review rule (for production), the #80 build (Ben Eater's kit), and the first X post's date (September 24 in São Paulo).

**Outside sources**, fetched 2026-09-26/27: Anthropic's skill-formation RCT (50% vs 67%), Bastani et al. in PNAS via PMC (+48% practice, -17% exam), METR (19% slower), the MIT "Your Brain on ChatGPT" preprint (marked as not peer reviewed), DORA 2025, Veracode 2025 (45%), the CFPB press release on Lambda School/BloomTech (86% advertised vs closer to 50%, as low as 30%), Course Report on bootcamp growth (graduates about eightfold 2013 to 2018), Inside Higher Ed and Higher Ed Dive on bootcamp closures and 2U, TechCrunch on 2024 layoffs (150,000+), SignalFire 2026 (new-grad hiring -65% at big tech and -76% at startups vs 2019; the -11% is engineering at big tech only), Indeed Hiring Lab (4.5% entry-level postings), Stanford Digital Economy Lab August 2026 (-19% relative to less-exposed jobs, descriptive, not causal), New York Fed CS unemployment 7.0% and underemployment 19% vs 39% overall (2024 ACS data, read 2026-09-27), the New York Fed recent-graduates page and BLS. Deliberate practice: Ericsson 1993 and the Macnamara replication (2019), used to say practice is not the whole story. Left out: bootcamp-vs-degree earnings figures (only from marketing sites) and unverified secondary numbers.

## 13. The limits of LLMs (`/limits/`)

Asked for by the owner on 2026-10-13, for readers who came from "Adobe is dead", "no binary is sacred" and "programmers are finished". Who it is for and how it sounds: [essays.md](essays.md). Structure in `src/data/limits.ts`, words in `en/limits.json`.

**His positions.** The main source is "AI Reverse Engineering: Is Adobe Dead?" (2026-10-13): reverse engineering is a 40-year-old discipline, AI sped up its grunt work, retro moves fast because the binary is small, documented and frozen, PhotoCraft is an alpha, what sells Photoshop is in the cloud, in data and in licenses, the Bun rewrite needed its author, frontier prices barely fell. The copying argument and the 81.5% figure come from "The limits of LLMs" (2026-09-28), which used to be section 3 of `/agi/`; the motto is its closing line. The price section also uses "LLMs + Agents = competent enough" (2026-10-12); the job section uses the languages post (2026-10-11). Quotes are his, in both languages: the Ferrari on a VW Beetle (2026-10-13) and "'It's over' headlines get clicks and don't compile" (same post).

**Read on 2026-10-13.** PhotoCraft (`storytold/photocraft`): created 2026-09-30, 56,692 stars, 968 open issues, 102 open issues matching "PSD" (GitHub API). REA (`morluto/rea`): 196,393 stars; the 42 tool calls and 300K input tokens come from its own `experiments/analysis-efficiency`, and "never imply REA automatically clones a program" from its own instructions, as quoted in the owner's post. Update these when you touch the page; the page states the date.

**Outside sources, fetched 2026-10-13.** Bun's post (535,496 lines of Zig, 1,448 files, 11 days from May 3 to May 14, about 64 Claudes at a time on a pre-release Claude Fable 5, about $165,000 at API prices, about 60,000 tests per platform with over a million `expect()` calls, 19 regressions fixed, "3 engineers with full context about a year"). Anthropic's C compiler (2026-02-05: 16 agents, nearly 2,000 sessions, under $20,000, builds Linux 6.9 on three architectures; no own assembler and linker, calls GCC for 16-bit boot code, output slower than GCC with optimizations off). DecompileBench (arXiv 2505.11340: LLM decompilers more readable, 52.2% lower functional correctness, 23,400 functions). Kotaku, 2026-10-05, on "slopcomps" (the Banjo-Tooie port "entirely AI-generated", patching from the wrong side, the recomp teams' no-AI stance). Indeed Hiring Lab, 2026-07-08 (see section 12). Prices: GPT-4 at launch (March 2023, $30/$60 per million tokens) against Fable 5.1 and GPT-6 Astra ($10/$50), from the vendors' pricing pages as cited in the owner's post; Epoch AI on the price of a fixed quality level (9 to 900 times a year in 2025, "very roughly 5 to 10 times per year" in its 2026 review). The history milestones (Phoenix BIOS, Sega v. Accolade, Sony v. Connectix, Ghidra, the Mario 64 decomp, Zelda 64: Recompiled), GIMP and CMYK, Adobe's cloud-only features, Camera Raw profiles and Pantone come from the owner's post and the links in it.

**Checked and corrected before publishing.** A research pass reported PhotoCraft as "ArtCraft" with other star counts and found no Gizmodo review; the GitHub API confirmed `storytold/photocraft` as the owner's post describes it, and the page does not cite the press reviews. Left out as unverified or contested: Amodei's Davos 2026 "six to 12 months" (secondary sources only), METR time horizons above 16 hours, claims that flagship token prices rose, and the September 2026 paper on LLM refinement of Ghidra output (cited in the owner's post, not re-checked).

## 14. The book (`/book/`)

Asked for by the owner on 2026-10-13. The book is *Competent Enough* (English) / *Competente o Suficiente* (Portuguese), source at https://github.com/akitaonrails/ai-book-2026, local checkout `~/Projects/ai-book-2026`. Structure and links in `src/data/book.ts`, words in `en/book.json`, the 3D covers in `src/assets/img/book/` (docs/images.md, "Book").

**Version.** The first stable edition is `v1.0.0` (2026-10-17), followed by `v1.1.0` (2026-11-18); the current one is `v1.1.1` (2026-12-07), which per its CHANGELOG fixes the PDF table of contents, clickable TOC links, bookmarks, running headers and stray front-matter blank pages across all PDF editions (issue #16), and clarifies Chapter 3 in both PT-BR and EN on agent versus harness and the mixed DeepSeek/Opus fallback score (issue #17). The page calls it "1.1.1," says what it fixed and continues to invite corrections through GitHub issues. Downloads point at that exact tag, and the page shows the tag-derived version and release date next to the download buttons and on each edition's card (`bookVersion` in `book.ts`). The tag stays fixed so the page and embedded reader cannot move underneath a visitor. The book repository keeps only its two newest releases: a tag two releases old stops having downloadable release assets, and the build then fails in `scripts/fetch-book.mjs`, which is the cue to move the tag.

**Numbers, read 2026-12-07 at `v1.1.1`.** Removing the accidental front-matter blank pages in `v1.1.1` moved the canonical print PDF page counts to 513 pages in English and 527 in Portuguese (from 517 and 531 in `v1.0.0`/`v1.1.0`); the ebook PDFs are 488 and 501 (local UICLAP 545). Version 1.0 also adds a separate PT-BR paperback production file and a local-only 16 × 23 cm UICLAP interior; these are print-production variants, not new book content. The 3D models were rendered at preview.5's 487 and 500 pages (0.0025 in per page). Glossary terms (146 in each edition) come from `book/back/glossary-*.yml`, references (320) from `book/back/references.yaml`, and the 22 chapters, five parts and ten appendices from `book/outline.yml`, all read at the tag. Preview.9 added chapter 21, "The World Won't Wait", and moved the former final chapter to 22. The English and Portuguese cover blob hashes match preview.8. `LICENSE.md` records that reuse permissions for the two author-selected photographs have not been verified; the book's own all-rights-reserved terms did not change. The five parts and their questions come from the README and the making-of post; the appendix sentence comes from the outline's back matter (preview.7 parked "the year's projects", which the sentence never named). The English and Portuguese hardcovers have ISBNs on their copyright pages; the site does not mention them.

**Making-of (added 2026-10-13).** Summarizes the owner's post "I Self-Published My Own Book/e-book: Competent Enough" (`bookMakingOf` in `articles.ts`): 131 posts and almost half a million words, the sealed inventory with a hash per post, the lineage map, the per-paragraph source marker and `rake drift`, the fact-check against posts, reference projects and primary sources (with corrections to his own blog), and the drafts by agents with every chapter read and approved by him. The quote is his line from that post, in both languages.

**Free, nonprofit, and the paid editions (added 2026-10-14 and updated 2026-10-17 at the owner's request).** A card under the downloads says the EPUB and PDFs stay free to download and read in every future version, and that the paid Kindle edition has the same content as the free EPUB. The owner describes this as a nonprofit project intended to give as many people as possible access to the book. Every paid format is sold at cost, with no profit to him. He first asked for "public domain"; the book's LICENSE.md says "© 2026 Fabio Akita. All rights reserved" (no redistribution, no derivatives, text and data mining reserved), so on 2026-10-14 he chose to say "free" and make no license claim. Change that wording only if LICENSE.md changes. The Amazon product pages are https://www.amazon.com/dp/B0HN85BTX2 for English (hardcover and Kindle) and https://www.amazon.com/dp/B0HN94HVZH for Brazilian Portuguese (hardcover, paperback and Kindle). Because Amazon US does not deliver these editions to Brazil and Amazon Brazil does not support KDP, the PT-BR page sends Brazilian Portuguese print orders to UICLAP at https://loja.uiclap.com/titulo/ua213594; the store URL returned HTTP 200 on 2026-10-17. Other locales keep the Amazon listings. The hardcovers have ISBNs already (en 9798162395362, pt 9798162465683, from the copyright pages of preview.6 and preview.7).

**Reading online.** The page embeds the book with epub.js (`src/components/BookReader.astro`). GitHub serves release files without CORS headers, so `scripts/fetch-book.mjs` (npm `prebuild` and `predev`) downloads the tag's EPUBs and unpacks them into `public/book/read/<edition>/`, which is not committed. The reader resumes where the visitor stopped (last edition and last page per edition, in that browser's localStorage). Preview.9 retains concise alternatives and complete descriptions for the figures in each language, table captions, localized accessibility summaries and EPUB landmarks; its release pipeline validates the EPUBs with EPUBCheck, DAISY Ace and book-specific checks, and strips unsupported markup for Kindle. Checked 2026-10-13 under the production CSP and `X-Frame-Options: DENY`: no violations from the reader.

**Gap signal.** A new tag in the book repository: update `tag`, `released`, the page counts, `label`, and the `preview.text` note that says what the version changed; re-render the 3D covers when the cover changes.

## 15. Education (`/education/`)

Added on 2026-12-26. Covers three bilingual language reading rooms (Frank Japanese at `https://japanese.akitaonrails.com/`, Frank Korean at `https://korean.akitaonrails.com/`, Frank Mandarin at `https://mandarin.akitaonrails.com/`) and Computer Workshop (`https://akitaonrails.github.io/frank-computer-workshop/`). Structure in `src/data/education.ts`, words in `en/education.json`, screenshots in `src/assets/img/shots/education/` captured live via headless Chromium on 2026-12-26.

**Counts, read 2026-12-26 from local checkouts:**
- `~/Projects/frank-japanese` (`akitaonrails/frank-japanese`): 53 stories in `content/stories/` across 4 reading levels; VOICEVOX study-pace audio, furigana, mora beats, kanji cards, EN/PT-BR.
- `~/Projects/frank-korean` (`akitaonrails/frank-korean`): 65 stories in `content/stories/` across 4 reading levels; Sherpa-ONNX (Mimic 3 KSS) study-pace audio, Hangul syllable blocks, sound-change rules, EN/PT-BR.
- `~/Projects/frank-mandarin` (`akitaonrails/frank-mandarin`): 34 stories in `content/stories/` across 4 age bands; Sherpa-ONNX AISHELL-3 audio, toggleable pinyin, pitch-arrow tone hints, EN/PT-BR.
- `~/Projects/frank-children-computer` (`akitaonrails/frank-computer-workshop`): Glowbox workbench + 21 interactive practice labs for ages 8 to 11 with a Grown-up guide on every lesson, EN/PT-BR.

## 16. Retro Computing (`/retro/`)

Added on 2026-12-26. Covers Infinite 8-Bit (`https://infinite8bit.org/`), Infinite PC (`https://infinitepc.org/`), my Infinite Mac homelab fork (`akitaonrails/infinite-mac`, crediting Mihai Parparita's `https://infinitemac.org/`), and 86Box-Enhanced (`akitaonrails/86Box-Enhanced`, fork of `https://86box.net/`). Structure in `src/data/retro.ts`, words in `en/retro.json`, screenshots in `src/assets/img/shots/retro/` converted from each repository's README screenshots on 2026-12-26.

**Counts, read 2026-12-26 from local checkouts:**
- `~/Projects/infinite-8bit` (`akitaonrails/infinite-8bit`): 20 classic 8-bit microcomputers in `src/catalog.json` (1977 to 1992, including Brazil's Unitron AP II / TK2000 II and Prológica CP-400 Color clone era), 293 curated titles listed in README, WebAssembly + WebGL2 CRT shader, automated WASM core and Chromium browser boot checks.
- `~/Projects/infinite-pc` (`akitaonrails/infinite-pc`): 27 exhibits in `src/catalog.json` (1981 to 2000, v86 and PCem), 266 prepared disk/CD images listed in README, 73 passing unit tests (`node --test scripts/test-*.mjs`), plus full Chromium compatibility audit (`docs/compatibility-audit.md`).
- `~/Projects/infinite-mac` (`akitaonrails/infinite-mac`): self-hosted `workerd`/Docker fork of `mihaip/infinite-mac` adding 11 reproducibly built historical OS releases (A/UX 1.1.1 to 3.1.1, OPENSTEP 4.1, MkLinux DR3, BeOS R4.5.1/4.5.2, Mac OS 8.5.1 and 9.2.1, NetBSD 1.6.2).
- `~/Projects/86Box-Enhanced` (`akitaonrails/86Box-Enhanced`): Wizard with 67 curated illustrated period PCs in `tools/preset-builder/catalog/catalog.json`, 26 unattended OS recipes in `tools/preset-builder/recipes/`, SHA-256 verified ROM download, Arch AUR `86box-enhanced`, Linux AppImages and portable Windows x64 zip.

## 17. 2026 GitHub Projects (`/projects/`)

Added on 2026-12-26. Categorized directory of all 89 public repositories and actively maintained forks created under `github.com/akitaonrails` during 2026 (81 original repositories + 8 maintained forks with own commits, excluding private repositories and 9 untouched upstream PR mirrors). Snapshot fetched via `gh api --paginate "/users/akitaonrails/repos?type=public&per_page=100"` on 2026-12-26 into `src/data/projects2026.json`, wrapped by `src/data/projects2026.ts`, descriptions in `en/projects.json`.



