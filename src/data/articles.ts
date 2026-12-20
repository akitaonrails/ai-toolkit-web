// Blog posts this site points to. Titles and summaries live in the `writing` catalog under articles.<id>;
// the address, date and subject stay here. Every address is the English edition on akitaonrails.com.
import type { Hue } from './site';

export interface Article { id: string; path: string; ptPath?: string; date: string; hue: Hue }

const blog = 'https://akitaonrails.com';
/** The blog publishes every post in English (under /en/) and Portuguese. Portuguese readers get the Portuguese post;
    every other language gets the English one. `ptPath` comes from the post's folder in the blog repo. */
export const articleUrl = (a: Article, locale?: string) => `${blog}${locale === 'pt-br' && a.ptPath ? a.ptPath : a.path}`;
/** The blog's home and archive in the reader's language. */
export const blogHome = (locale?: string) => (locale === 'pt-br' ? `${blog}/` : `${blog}/en/`);
export const blogArchive = (locale?: string) => `${blogHome(locale)}archives/`;

export const articles = {
  benchmarkLatest: { path: '/en/2026/11/20/llm-benchmark-v5-how-much-does-it-cost-to-be-competent-enough/', ptPath: '/2026/11/20/llm-benchmark-v5-quanto-custa-ser-competente-o-suficiente/', date: '2026-11-20', hue: 'mauve' },
  benchmarkV4Sep23: { path: '/en/2026/09/23/llm-benchmark-v4-opus-5-5-gpt-6-sol-luna-mimo-2-6-grok-4-7/', ptPath: '/2026/09/23/llm-benchmark-v4-opus-5-5-gpt-6-sol-luna-mimo-2-6-grok-4-7/', date: '2026-09-23', hue: 'mauve' },
  benchmarkV4Final: { path: '/en/2026/10/28/llm-benchmark-v4-gemini-4-argon-gpt-6-1-sol-terra-kimi-k3-1-pro-claude-sonnet-5-5/', ptPath: '/2026/10/28/llm-benchmark-v4-gemini-4-argon-gpt-sol-6-1-terra-kimi-k3-1-pro-claude-sonnet-5-5/', date: '2026-10-28', hue: 'mauve' },
  benchmarkHomeHw: { path: '/en/2026/10/27/llm-benchmark-best-open-source-llms-for-home-hardware/', ptPath: '/2026/10/27/llm-benchmark-melhores-llms-open-source-hardware-caseiro/', date: '2026-10-27', hue: 'mauve' },
  benchmarkOsVerdict: { path: '/en/2026/10/22/llm-benchmark-v4-the-open-source-verdict-as-of-oct-2026/', ptPath: '/2026/10/22/llm-benchmark-v4-o-veredito-de-open-source-ate-out-2026/', date: '2026-10-22', hue: 'mauve' },
  benchmarkB300: { path: '/en/2026/10/19/llm-benchmark-v4-the-top-open-source-llms-on-a-b300/', ptPath: '/2026/10/19/llm-benchmark-v4-os-top-llms-open-source-numa-b300/', date: '2026-10-19', hue: 'mauve' },
  inkling2Mini: { path: '/en/2026/11/27/a-new-challenger-to-qwen-3-8-27b-inkling-2-mini/', ptPath: '/2026/11/27/novo-competidor-do-qwen-3-8-27bi-inkling-2-mini/', date: '2026-11-27', hue: 'mauve' },
  benchmarkPart1: { path: '/en/2026/09/15/new-llm-benchmark-v4-retesting-all-top-llms-part-1/', ptPath: '/2026/09/15/novo-llm-benchmark-v4-retestando-todos-llms-parte-1/', date: '2026-09-15', hue: 'mauve' },
  benchmarkPart2: { path: '/en/2026/09/15/new-llm-benchmark-v4-retesting-39-llms-part-2/', ptPath: '/2026/09/15/novo-llm-benchmark-v4-retestando-todos-llms-parte-2/', date: '2026-09-15', hue: 'mauve' },
  shipMore: { path: '/en/2026/09/22/stop-making-excuses-and-ship-more-the-premise-changed/', ptPath: '/2026/09/22/parem-de-inventar-desculpas-e-facam-mais-deploy-a-premissa-mudou/', date: '2026-09-22', hue: 'amethyst' },
  skills: { path: '/en/2026/09/17/talking-about-my-ai-skills/', ptPath: '/2026/09/17/falando-um-pouco-sobre-minhas-skills-de-ia/', date: '2026-09-17', hue: 'amethyst' },
  nesToSms: { path: '/en/2026/09/07/ai-challenge-converting-nes-roms-to-master-system-sms/', ptPath: '/2026/09/07/desafio-pra-ia-converter-roms-de-nes-pra-master-system-sms/', date: '2026-09-07', hue: 'copper' },
  aiMemory2: { path: '/en/2026/09/02/ai-memory-2-0-best-memory-system-for-agents-and-teams/', ptPath: '/2026/09/02/ai-memory-2-0-melhor-sistema-memoria-agentes-e-times/', date: '2026-09-02', hue: 'patina' },
  hotTake: { path: '/en/2026/08/18/hot-take-harness-loop-engineering-graph-engineering-are-bullshit/', ptPath: '/2026/08/18/hot-take-harness-loop-engineering-graph-engineering-sao-bullshit/', date: '2026-08-18', hue: 'pennant' },
  dayToDay: { path: '/en/2026/07/12/using-ai-to-solve-my-little-day-to-day-problems/', ptPath: '/2026/07/12/usando-ia-pra-resolver-meus-probleminhas-do-dia-a-dia/', date: '2026-07-12', hue: 'jade' },
  protect: { path: '/en/2026/07/11/how-to-protect-yourself-from-agents-deleting-your-stuff/', ptPath: '/2026/07/11/como-me-precaver-pros-meus-agentes-nao-apagarem-minhas-coisas/', date: '2026-07-11', hue: 'copper' },
  openSourceAi: { path: '/en/2026/06/05/ai-controversy-open-source-project-contributions-my-take/', ptPath: '/2026/06/05/controversia-ia-contribuicoes-projetos-codigo-aberto-minha-opiniao/', date: '2026-06-05', hue: 'amethyst' },
  bestPractices: { path: '/en/2026/05/30/open-source-best-practices-llm-the-minimum/', ptPath: '/2026/05/30/boas-praticas-projetos-codigo-aberto-llm-o-minimo/', date: '2026-05-30', hue: 'cerulean' },
  cleanCode: { path: '/en/2026/04/20/clean-code-for-ai-agents/', ptPath: '/2026/04/20/clean-code-para-agentes-de-ia/', date: '2026-04-20', hue: 'cerulean' },
  multiModel: { path: '/en/2026/04/18/llm-benchmarks-part-2-multi-model/', ptPath: '/2026/04/18/llm-benchmarks-parte-2-multiplos-modelos/', date: '2026-04-18', hue: 'mauve' },
  chronicles: { path: '/en/2026/02/16/vibe-code-zero-to-production-in-6-days-the-m-akita-chronicles/', ptPath: '/2026/02/16/vibe-code-do-zero-a-producao-em-6-dias-the-m-akita-chronicles/', date: '2026-02-16', hue: 'copper' },
  aiKilled: { path: '/en/2026/02/08/rant-ai-killed-programmers/', ptPath: '/2026/02/08/rant-ia-acabou-com-programadores/', date: '2026-02-08', hue: 'pennant' },
  usagebarPost: { path: '/en/2026/05/24/i-built-a-waybar-widget-for-omarchy-to-monitor-llm-usage-ai-usagebar/', ptPath: '/2026/05/24/criei-widget-waybar-omarchy-monitorar-uso-llms-ai-usagebar/', date: '2026-05-24', hue: 'cerulean' },
  toolkitTips: { path: '/en/2026/05/24/akita-ai-tips-toolkit-ai-jail-ai-memory-ai-usagebar/', ptPath: '/2026/05/24/dicas-e-toolkit-de-ia-do-akita-ai-jail-ai-memory-ai-usagebar/', date: '2026-05-24', hue: 'amethyst' },
  tuiPost: { path: '/en/2026/06/08/playing-with-tuis-llms-ratatui-bubbletea/', ptPath: '/2026/06/08/brincando-tui-llms-ratatui-bubbletea/', date: '2026-06-08', hue: 'pennant' },
  memorySwitch: { path: '/en/2026/07/20/whats-new-ai-memory-switch-agents-without-losing-session/', ptPath: '/2026/07/20/novidades-no-meu-ai-memory-cada-vez-melhor-pra-usar-com-suas-ias/', date: '2026-07-20', hue: 'patina' },
  ghpendingPost: { path: '/en/2026/05/23/i-built-a-cli-to-check-my-github-pending-stuff-ghpending/', ptPath: '/2026/05/23/criei-cli-pra-checar-pendencias-github-ghpending/', date: '2026-05-23', hue: 'jade' },
  githubBlock: { path: '/en/2026/06/11/bypassing-github-api-block-brazil/', ptPath: '/2026/06/11/burlando-bloqueio-api-github-brasil/', date: '2026-06-11', hue: 'jade' },
  bend2: { path: '/en/2026/09/19/new-ai-language-just-released-bend-2/', ptPath: '/2026/09/19/nova-linguagem-voltada-pra-ia-bend-2/', date: '2026-09-19', hue: 'pennant' },
  memoryPost: { path: '/en/2026/05/23/i-built-memory-system-for-coding-agents-ai-memory/', ptPath: '/2026/05/23/criei-sistema-memoria-agentes-codigo-ai-memory/', date: '2026-05-23', hue: 'patina' },
  jailUpdate: { path: '/en/2026/07/25/ai-jail-security-update-docker-opt-in/', ptPath: '/2026/07/25/ai-jail-update-seguranca-docker-opt-in/', date: '2026-07-25', hue: 'copper' },
  typesafe: { path: '/en/2026/09/16/why-things-like-typesafe-ai-dont-interest-me/', ptPath: '/2026/09/16/por-que-coisas-como-typesafe-ia-nao-me-interessam/', date: '2026-09-16', hue: 'pennant' },
  omarchyDualGpu: { path: '/en/2026/01/21/omarchy-3-dual-gpu-setup-with-amd-and-nvidia/', ptPath: '/2026/01/21/omarchy-3-setup-de-dual-gpus-com-amd-e-nvidia/', date: '2026-01-21', hue: 'cerulean' },
  omarchyThinkpad: { path: '/en/2026/04/18/omarchy-on-thinkpad-t14-gen-6/', ptPath: '/2026/04/18/omarchy-no-thinkpad-t14-gen-6/', date: '2026-04-18', hue: 'cerulean' },
  nwOmarchy: { path: '/en/2026/05/01/nw-omarchy-xlibre-inaugural/', ptPath: '/2026/05/01/omarchy-no-xlibre/', date: '2026-05-01', hue: 'cerulean' },
  emuDistrobox: { path: '/en/2026/04/11/emulation-distrobox-with-claude-code/', ptPath: '/2026/04/11/distrobox-de-emulacao-com-claude-code/', date: '2026-04-11', hue: 'copper' },
  cmr1Launcher: { path: '/en/2026/10/29/playing-with-pc-ports-colin-mcrae-rally-1/', ptPath: '/2026/10/29/brincando-de-pc-ports-com-colin-mcrae-1/', date: '2026-10-29', hue: 'copper' },
  racingLaunchers: { path: '/en/2026/11/02/i-fixed-several-old-racing-games-using-ai/', ptPath: '/2026/11/02/consertei-varios-jogos-de-corrida-antigos-usando-ia/', date: '2026-11-02', hue: 'copper' },
  launcherSdk: { path: '/en/2026/11/02/creating-a-framework-for-ai-with-ai-rea-launcher-sdk/', ptPath: '/2026/11/02/criando-um-framework-para-ia-com-ia-rea-launcher-sdk/', date: '2026-11-02', hue: 'copper' },
  racingGames: { path: '/en/2026/04/19/my-favorite-retro-racing-games-on-distrobox/', ptPath: '/2026/04/19/retrogames-de-corrida-favoritos-no-distrobox/', date: '2026-04-19', hue: 'copper' },
  marathon: { path: '/en/2026/05/14/wrapping-up-my-ai-marathon-success-or-failure/', ptPath: '/2026/05/14/terminando-maratona-ia-sucesso-ou-fracasso/', date: '2026-05-14', hue: 'amethyst' },
  frankmdPost: { path: '/en/2026/02/01/frankmd-markdown-editor-vibe-code-part-1/', ptPath: '/2026/02/01/vibe-code-fiz-um-editor-de-markdown-do-zero-com-claude-code-frankmd-part-1/', date: '2026-02-01', hue: 'amethyst' },
  megaPost: { path: '/en/2026/02/21/vibe-code-built-a-mega-clone-in-rails-in-1-day-frankmega/', ptPath: '/2026/02/21/vibe-code-fiz-um-clone-do-mega-em-rails-em-1-dia-pro-meu-home-server/', date: '2026-02-21', hue: 'amethyst' },
  sherlockPost: { path: '/en/2026/02/23/vibe-code-built-a-smart-image-indexer-with-ai-in-2-days-frank-sherlock/', ptPath: '/2026/02/23/vibe-code-fiz-um-indexador-inteligente-de-imagens-com-ia-em-2-dias/', date: '2026-02-23', hue: 'amethyst' },
  neverDone: { path: '/en/2026/03/01/software-is-never-done-4-projects-life-after-deploy-one-shot-prompt-myth/', ptPath: '/2026/03/01/software-nunca-esta-pronto-4-projetos-a-vida-pos-deploy-e-por-que-one-shot-prompt-e-mito/', date: '2026-03-01', hue: 'amethyst' },
  yomikFail: { path: '/en/2026/03/05/my-first-vibe-code-failure-frank-yomik/', ptPath: '/2026/03/05/meu-primeiro-fracasso-com-vibe-code-e-como-consertei-frank-yomik/', date: '2026-03-05', hue: 'amethyst' },
  karaokePost: { path: '/en/2026/04/05/turning-youtube-into-a-karaoke-app-frank-karaoke/', ptPath: '/2026/04/05/transformando-youtube-num-app-de-karaoke-frank-karaoke/', date: '2026-04-05', hue: 'amethyst' },
  mangaSolution: { path: '/en/2026/05/30/manga-plus-shueisha-on-the-desktop-frank-manga-plus/', ptPath: '/2026/05/30/manga-plus-shueisha-desktop-frank-manga-plus/', date: '2026-05-30', hue: 'amethyst' },
  frankGoPost: { path: '/en/2026/07/06/frank-go-playing-go-with-ai/', ptPath: '/2026/07/06/frank-go-brincando-de-go-com-ia/', date: '2026-07-06', hue: 'amethyst' },
  misleadingAds: { path: '/en/2026/09/09/propagandas-enganosas-da-openai-anthropic-nvidia/', ptPath: '/2026/09/09/propagandas-enganosas-da-openai-anthropic-nvidia/', date: '2026-09-09', hue: 'pennant' },
  akitaCaved: { path: '/en/2026/02/24/rant-akita-caved-to-ai/', ptPath: '/2026/02/24/rant-o-akita-abriu-as-pernas-pra-ia/', date: '2026-02-24', hue: 'pennant' },
  fableSoap: { path: '/en/2026/06/11/llm-benchmark-fable-5-anthropic-soap-opera/', ptPath: '/2026/06/11/llm-benchmark-fable-5-e-a-novela-da-anthropic/', date: '2026-06-11', hue: 'mauve' },
  llmsFail: { path: '/en/2026/06/24/why-llms-will-fail-at-your-company/', ptPath: '/2026/06/24/por-que-llms-vao-falhar-na-sua-empresa/', date: '2026-06-24', hue: 'amethyst' },
  highestScore: { path: '/en/2026/07/19/llm-benchmark-should-i-use-the-highest-scoring-model/', ptPath: '/2026/07/19/llm-benchmark-devo-usar-o-que-tem-nota-maior/', date: '2026-07-19', hue: 'mauve' },
  businessModels: { path: '/en/2026/03/05/37-days-of-vibe-coding-immersion-conclusions-on-business-models/', ptPath: '/2026/03/05/37-dias-de-imersão-em-vibe-coding-conclusão-quanto-a-modelos-de-negócio/', date: '2026-03-05', hue: 'amethyst' },
  zeroToPost: { path: '/en/2026/02/20/zero-to-post-production-in-1-week-using-ai-on-real-projects-behind-the-m-akita-chronicles/', ptPath: '/2026/02/20/do-zero-a-pos-producao-em-1-semana-como-usar-ia-em-projetos-de-verdade-bastidores-do-the-m-akita-chronicles/', date: '2026-02-20', hue: 'amethyst' },
  punchCard: { path: '/en/2026/04/11/vs-code-is-the-new-punch-card/', ptPath: '/2026/04/11/vs-code-e-o-novo-cartao-perfurado/', date: '2026-04-11', hue: 'amethyst' },
  talkClaude: { path: '/en/2026/04/15/how-to-talk-to-claude-code-effectively/', ptPath: '/2026/04/15/como-falar-com-o-claude-code-efetivamente/', date: '2026-04-15', hue: 'amethyst' },
  tvClipboard: { path: '/en/2026/01/28/vibe-code-built-a-little-app-fully-with-glm-4-7-tv-clipboard/', ptPath: '/2026/01/28/vibe-code-eu-fiz-um-appzinho-100-com-glm-4-7-tv-clipboard/', date: '2026-01-28', hue: 'amethyst' },
  driveclub: { path: '/en/2026/04/23/driveclub-shadps4-e-ia-como-aprender/', ptPath: '/2026/04/23/driveclub-shadps4-e-ia-como-aprender/', date: '2026-04-23', hue: 'copper' },
  bookMakingOf: { path: '/en/2026/10/13/i-self-published-my-own-book-ebook-competent-enough/', ptPath: '/2026/10/13/auto-publiquei-meu-proprio-livro-ebook-competente-o-suficiente/', date: '2026-10-13', hue: 'mauve' },
  adobeRe: { path: '/en/2026/10/13/ai-reverse-engineering-is-adobe-dead/', ptPath: '/2026/10/13/engenharia-reversa-com-ia-a-adobe-morreu/', date: '2026-10-13', hue: 'cerulean' },
  competentEnough: { path: '/en/2026/10/12/llms-agents-competent-enough/', ptPath: '/2026/10/12/llms-agentes-competente-o-suficiente/', date: '2026-10-12', hue: 'pennant' },
  languages: { path: '/en/2026/10/11/are-there-better-languages-for-programming-with-llms/', ptPath: '/2026/10/11/existem-linguagens-melhores-pra-programar-com-llms/', date: '2026-10-11', hue: 'mauve' },
  llmLimits: { path: '/en/2026/09/28/llms-are-good-at-reproducing-what-exists-what-about-new-things/', ptPath: '/2026/09/28/llms-sao-boas-em-reproduzir-o-que-existe-e-coisas-novas/', date: '2026-09-28', hue: 'pennant' },
  riemannProof: { path: '/en/2026/11/25/understanding-the-alleged-proof-of-the-riemann-hypothesis/', ptPath: '/2026/11/25/entendendo-a-suposta-prova-da-hipotese-de-riemann/', date: '2026-11-25', hue: 'pennant' },
  jensenHuang: { path: '/en/2026/11/25/why-i-dont-like-jensen-huang/', ptPath: '/2026/11/25/por-que-eu-nao-gosto-do-jensen-huang/', date: '2026-11-25', hue: 'pennant' },
  vibecodedSecurity: { path: '/en/2026/11/06/adding-proper-security-to-your-vibecoded-linux-gui-apps/', ptPath: '/2026/11/06/adicionando-seguranca-de-verdade-nos-seus-apps-gui-linux-vibecoded/', date: '2026-11-06', hue: 'copper' },
  formalProofs: { path: '/en/2026/10/24/why-dont-we-write-definitive-formal-proofs-of-bug-free-code/', ptPath: '/2026/10/24/por-que-nao-fazemos-provas-formais-definitivas-de-codigo-sem-bug/', date: '2026-10-24', hue: 'amethyst' },
  noMoreHtmlCss: { path: '/en/2026/10/16/living-in-the-future-cars-fly-no-more-html-css/', ptPath: '/2026/10/16/estamos-no-futuro-carros-voam-e-nao-temos-mais-que-fazer-html-css/', date: '2026-10-16', hue: 'pennant' },
  trainedOwnModel: { path: '/en/2026/10/14/i-trained-my-own-ai-model-spoiler-its-just-for-study/', ptPath: '/2026/10/14/treinei-meu-proprio-modelo-de-ia-spoiler-e-so-pra-estudo/', date: '2026-10-14', hue: 'copper' },
  btrfsNotExt4: { path: '/en/2026/10/12/linux-users-always-choose-btrfs-not-ext4/', ptPath: '/2026/10/12/usuarios-linux-sempre-escolham-btrfs-nao-ext4/', date: '2026-10-12', hue: 'cerulean' },
  jevBenchmark: { path: '/en/2026/10/10/which-jev-like-ai-decision-classifier-model-is-best/', ptPath: '/2026/10/10/qual-modelo-de-decisao-classificador-de-ia-tipo-jev-e-melhor/', date: '2026-10-10', hue: 'mauve' },
  reaRecomp: { path: '/en/2026/12/01/how-to-recomp-retro-games-with-rea/', ptPath: '/2026/12/01/como-fazer-recomp-de-jogos-com-rea/', date: '2026-12-01', hue: 'copper' },
  artexSecurity: { path: '/en/2026/12/03/checking-your-web-apps-security-with-artex/', ptPath: '/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/', date: '2026-12-03', hue: 'copper' },
  macosOnLinux: { path: '/en/2026/12/03/running-macos-apps-on-windows-and-linux/', ptPath: '/2026/12/03/rodando-apps-de-macos-em-windows-e-linux/', date: '2026-12-03', hue: 'cerulean' },
  qwen4Champion: { path: '/en/2026/12/04/llm-open-source-benchmark-qwen-4-35b-the-new-champion/', ptPath: '/2026/12/04/llm-open-source-benchmark-qwen-4-35b-o-novo-campeao/', date: '2026-12-04', hue: 'mauve' },
  darioControl: { path: '/en/2026/12/07/how-dario-threatens-the-world-to-get-his-control/', ptPath: '/2026/12/07/como-dario-ameaca-o-mundo-pra-conseguir-seu-controle/', date: '2026-12-07', hue: 'pennant' },
  reaQwen4: { path: '/en/2026/12/07/trying-qwen-4-35b-on-a-reverse-engineering-project-with-rea/', ptPath: '/2026/12/07/tentando-usar-qwen-4-35bi-num-projeto-de-engenharia-reversa-com-rea/', date: '2026-12-07', hue: 'copper' },
  frankMediaGen: { path: '/en/2026/12/09/frank-media-generation-i-built-a-self-hosted-mini-nano-banana/', ptPath: '/2026/12/09/frank-media-generation-fiz-um-mini-nano-banana-self-hosted/', date: '2026-12-09', hue: 'copper' },
  frankMegaRust: { path: '/en/2026/12/10/i-rewrote-my-frank-mega-from-rails-to-rust-topcoat/', ptPath: '/2026/12/10/reescrevi-meu-frank-mega-de-rails-pra-rust-topcoat/', date: '2026-12-10', hue: 'amethyst' },
  hybridQwen4: { path: '/en/2026/12/15/orchestrating-with-claude-gpt-and-delegating-to-qwen-4-35b-is-it-worth-it/', ptPath: '/2026/12/15/orchestrando-com-claude-gpt-e-delegando-pra-qwen-4-35bi-vale-a-pena/', date: '2026-12-15', hue: 'mauve' },
  museGlimmer: { path: '/en/2026/12/19/muse-glimmer-1-5-the-new-king-of-local-open-weight-models/', ptPath: '/2026/12/19/muse-glimmer-1-5-o-novo-topo-dos-open-weight-locais/', date: '2026-12-19', hue: 'mauve' },
  frankMegaLessons: { path: '/en/2026/12/20/frank-mega-from-ruby-on-rails-to-rust-topcoat-lessons-learned/', ptPath: '/2026/12/20/frank-mega-de-ruby-on-rails-a-rust-topcoat-licoes-aprendidas/', date: '2026-12-20', hue: 'amethyst' },
  retro2026: { path: '/en/2026/12/20/my-2026-retrospective-ai-like-there-was-no-tomorrow/', ptPath: '/2026/12/20/minha-retrospectiva-2026-ia-como-se-nao-houvesse-amanha/', date: '2026-12-20', hue: 'amethyst' },
} satisfies Record<string, Omit<Article, 'id'> & { ptPath: string }>;

export type ArticleId = keyof typeof articles;
export const pick = (...ids: ArticleId[]): Article[] => ids.map((id) => ({ id, ...articles[id] }));
/** The same posts, newest first. Used by the "More on my blog" lists. */
export const newest = (...ids: ArticleId[]): Article[] => pick(...ids).sort((a, b) => b.date.localeCompare(a.date));

/** "More on my blog" on each page: the owner's most recent posts on that subject (docs/sources.md, section 3). */
export const related = {
  usagebar: ['usagebarPost', 'memorySwitch', 'tuiPost', 'toolkitTips'],
  ghpending: ['ghpendingPost', 'githubBlock', 'bend2', 'skills'],
  tclock: ['dayToDay', 'bend2', 'tuiPost', 'skills'],
  workflow: ['retro2026', 'hybridQwen4', 'artexSecurity', 'skills', 'shipMore', 'hotTake'],
  games: ['reaRecomp', 'reaQwen4', 'launcherSdk', 'racingLaunchers', 'cmr1Launcher', 'racingGames'],
  omarchy: ['macosOnLinux', 'vibecodedSecurity', 'btrfsNotExt4', 'omarchyDualGpu', 'omarchyThinkpad'],
  orchestration: ['hybridQwen4', 'hotTake', 'typesafe', 'toolkitTips'],
  memory: ['aiMemory2', 'memorySwitch', 'memoryPost'],
  jail: ['artexSecurity', 'jailUpdate', 'protect'],
} satisfies Record<string, ArticleId[]>;

/** The LLM Benchmark v4 numbers, from the Part 1 and Part 2 posts and the latest update. */
export const benchmark = {
  repo: 'https://github.com/akitaonrails/llm-coding-benchmark',
  models: 44, // 39 in Part 2, plus 5 added on 2026-09-23
  sabotages: 14,
  sprints: 7,
  costUsd: 4000,
  days: 9,
  // The most recent benchmark follow-up (v5 cost benchmark).
  latestRound: { models: 16, date: '2026-11-20' },
};
