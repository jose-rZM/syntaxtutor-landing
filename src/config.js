// Single place for every external link. All URLs were checked on 2026-11-20
// against the GitHub API (release v2.0.0, published 2026-10-04).
// When a new release is published, update VERSION and the asset names.

export const VERSION = '2.0.0';
// Publication date of v${VERSION} from the GitHub API (published_at
// 2026-10-04T21:46:29Z). Shown as an absolute date on the downloads section.
export const RELEASE_DATE = '2026-10-04';

const ISSUE_TEMPLATE =
  '**Sistema:** (por ejemplo Windows 11, macOS 15, Ubuntu 24.04)\n' +
  `**Versión de SyntaxTutor:** ${VERSION}\n` +
  '**Qué ocurre y qué mensaje aparece:**\n\n\n' +
  '(Si puedes, adjunta una captura de pantalla.)\n';

const REPO = 'https://github.com/jose-rZM/SyntaxTutor';
const DL = `${REPO}/releases/download/v${VERSION}`;

export const LINKS = {
  repo: REPO,
  // Full release history (older versions included), not just the latest.
  releases: `${REPO}/releases`,
  manualEs: `${DL}/SyntaxTutor-Manual-ES.pdf`,
  manualEn: `${DL}/SyntaxTutor-Manual-EN.pdf`,
  devDocs: 'https://jose-rzm.github.io/SyntaxTutor/',
  license: `${REPO}/blob/main/LICENSE`,
  changelog: `${REPO}/blob/main/CHANGELOG.md`,
  issues: `${REPO}/issues`,
  // All issues, open and closed (closed ones often contain the fix). There is
  // no installation label yet; when one exists, add +label%3A<name> here.
  knownIssues: `${REPO}/issues?q=is%3Aissue`,
  // New issue with a short template: system, version and the message seen.
  // It holds no visitor data; GitHub asks for a (free) account.
  newIssue: `${REPO}/issues/new?body=${encodeURIComponent(ISSUE_TEMPLATE)}`,
  releaseNotes: `${REPO}/releases/tag/v${VERSION}`,
  author: 'https://github.com/jose-rZM',
};

// sha256: asset digests as published by GitHub for each release asset
// (API field "digest", checked on 2026-11-28). Update with every release.
export const DOWNLOADS = {
  windows: {
    label: 'Windows',
    sha256: '4dc013b45f553ac4b44bdb0a7d8701ba01f244963766f76f4faa11a903e767db',
    file: `SyntaxTutor-${VERSION}-windows-x64.zip`,
    size: '48 MB',
    url: `${DL}/SyntaxTutor-${VERSION}-windows-x64.zip`,
  },
  macos: {
    label: 'macOS',
    sha256: '3528af8f4b0ddeff7b2b38ea0b33c3942f6c820791c94eb307091648507f775b',
    file: `SyntaxTutor-${VERSION}-macos-arm64.zip`,
    size: '32 MB',
    url: `${DL}/SyntaxTutor-${VERSION}-macos-arm64.zip`,
  },
  linux: {
    label: 'Linux',
    sha256: '23fe8f690c8c3e73de935641dc5b878c222b85803e7f806d005a4e060533cd7c',
    file: `SyntaxTutor-${VERSION}-x86_64.AppImage`,
    size: '33 MB',
    url: `${DL}/SyntaxTutor-${VERSION}-x86_64.AppImage`,
  },
};

// Previous release kept only as an alternative for Intel Macs (2.0 is Apple
// Silicon only). Checked on 2026-11-25 against the GitHub API: release v1.0.4,
// published 2025-11-08, asset SyntaxTutor-macos-intel.zip, 37,696,601 bytes.
// Built by the v1.0.4 workflow on runs-on: macos-15-intel, x86_64.
export const LEGACY_MAC_INTEL = {
  version: '1.0.4',
  file: 'SyntaxTutor-macos-intel.zip',
  size: '38 MB',
  url: `${REPO}/releases/download/v1.0.4/SyntaxTutor-macos-intel.zip`,
  sha256: '7851180ea642ced184e35c654e04539da31cb5dd5d96e16cca4e0cb91e909ff8',
  releaseUrl: `${REPO}/releases/tag/v1.0.4`,
};

// Analytics stays off the network. 'debug' only logs events locally
// (console and, with ?analytics=debug, an on-page panel). See
// DEPLOY.md before switching to 'umami'.
// localStorage preference read by this app before it loads Umami; set only by the opt-out button
// on privacidad.html.
export const OPT_OUT_KEY = 'umami.disabled';

export const ANALYTICS = {
  provider: 'umami', // 'debug' | 'umami' | 'none'; Umami remains OFF
  // Umami Cloud. The script is only injected when provider
  // is 'umami', both values are set and the visitor has not refused
  // measurement. Attribute names checked against Umami's tracker source
  // on 2026-11-21. Copy scriptUrl and websiteId from
  // the tracking code shown in the Umami dashboard.
  umami: {
    scriptUrl: 'https://cloud.umami.is/script.js', // URL of script.js in the tracking code
    websiteId: 'a2df6beb-f363-47c9-8236-7e87d7587c9f', // UUID of the site in Umami
    domains: 'syntaxtutor.jram.me', // production hostname only
  },
};

// Whitelist of section labels stored in Umami and their DOM section ids.
// Extra docs/faq sections are optional breakdowns, not steps in the main funnels.
export const TRACKED_SECTIONS = Object.freeze({
  fit: 'te-sirve',
  how: 'como-funciona',
  demo: 'demo',
  features: 'funciones',
  downloads: 'descargar',
  docs: 'documentacion',
  faq: 'preguntas',
});
