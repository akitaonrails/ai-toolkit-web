// Data for the Retro Computing pavilion (/retro/): browser-based 8-bit, PC and Mac museums plus 86Box-Enhanced.
// Counts read from the local repositories on 2026-12-26.
import type { RepoId } from './site';

export const retroStats = {
  eightBitMachines: 20, // src/catalog.json in infinite-8bit (including CoCo 2 / CP-400 and Model 4)
  eightBitTitles: 293, // curated software titles listed in README
  pcExhibits: 27, // src/catalog.json in infinite-pc (1981 to 2000)
  pcDisks: 266, // prepared disk and CD images in README
  macExtras: 11, // extra historical OS releases built in akitaonrails/infinite-mac
  boxPresets: 67, // curated period PCs in 86Box-Enhanced catalog.json
  boxRecipes: 26, // unattended OS recipes in tools/preset-builder/recipes/
  pcUnitTests: 73, // node --test scripts/test-*.mjs in infinite-pc
  readOn: '2026-12-26',
};

export const retroProjects = {
  infinite8bit: {
    repo: 'infinite8bit' as RepoId,
    url: 'https://infinite8bit.org/',
  },
  infinitePc: {
    repo: 'infinitePc' as RepoId,
    url: 'https://infinitepc.org/',
  },
  infiniteMac: {
    repo: 'infiniteMac' as RepoId,
    upstream: 'https://infinitemac.org/',
    upstreamRepo: 'https://github.com/mihaip/infinite-mac',
  },
  box86Enhanced: {
    repo: 'box86Enhanced' as RepoId,
    upstream: 'https://86box.net/',
    releases: 'https://github.com/akitaonrails/86Box-Enhanced/releases',
    aurInstall: 'yay -S 86box-enhanced\n86box-enhanced',
  },
};
