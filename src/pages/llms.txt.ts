// A plain-text map of the site for AI assistants (https://llmstxt.org).
import type { APIRoute } from 'astro';
import { nav, extras, site, social, sisters, repoUrl } from '@/data/site';
import common from '@/i18n/locales/en/common.json';

export const GET: APIRoute = () => {
  const page = (id: string, href: string) => {
    const n = (common.nav as Record<string, { label: string; note?: string }>)[id];
    return `- [${n.label}](${new URL(href, site.url).href}): ${n.note ?? ''}`;
  };
  const body = `# ${site.name}

> ${common.site.description}

${common.footer.about}

## Pages

${[...nav, ...extras].map((l) => page(l.id, l.href)).join('\n')}

## Related sites

- [AkitaOnRails Blog (Portuguese)](${site.blog}/): ${site.author}'s main blog
- [AkitaOnRails Blog (English)](${site.blogEn}/): ${site.author}'s blog in English
- [ai-memory](${sisters.memory.url}): long-term memory for coding agents
- [ai-jail](${sisters.jail.url}): an OS sandbox for AI coding agents
- [my-skills](${repoUrl('skills')}): the agent skills behind the workflow
- [Frank Japanese](https://japanese.akitaonrails.com/): bilingual Japanese reading room with illustrated stories and study-pace audio
- [Frank Korean](https://korean.akitaonrails.com/): bilingual Korean reading room with illustrated stories and study-pace audio
- [Frank Mandarin](https://mandarin.akitaonrails.com/): bilingual Mandarin reading room with illustrated stories, pinyin and audio
- [Computer Workshop](https://akitaonrails.github.io/frank-computer-workshop/): interactive computer fundamentals workbench for parents and children
- [Infinite 8-Bit](https://infinite8bit.org/): 20 classic 8-bit microcomputers (1977 to 1992) running in the browser
- [Infinite PC](https://infinitepc.org/): 27 classic IBM-compatible PCs (1981 to 2000) running in the browser
- [86Box-Enhanced](${repoUrl('box86Enhanced')}): 86Box fork with period PC wizard and unattended OS recipes

## Follow

${social.map((s) => `- [${(common.social as Record<string, { name: string }>)[s.id].name}](${s.url})`).join('\n')}
`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
