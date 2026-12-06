import './globals.css';
import './telegram-messenger.css';
import './social-first-navigation.css';
import './iconography.css';
import './knowme-icon-motion.css';
import '../components/knowme-icon-button.css';
import './accessibility-overrides.css';
import '../components/knowme-feedback.css';
import '../components/network-connectivity-notice.css';
import { KnowMeDialogHost } from '../components/knowme-feedback';
import { NetworkConnectivityNotice } from '../components/network-connectivity-notice';
import { BottomNavigation } from '../components/bottom-navigation';
import { SecondaryPageBack } from '../components/secondary-page-back';
import { I18nRuntime } from '../components/i18n-provider';
import { ServiceWorkerRegistration } from '../components/service-worker-registration';
import { ThemeRuntime } from '../components/theme-runtime';
import { RuntimeExperienceProvider } from '../components/runtime-experience-provider';

export const metadata = {
  title: 'KnowMe — Application sociale et de messagerie | HONTAVYR',
  description: 'KnowMe est une application sociale et de messagerie créée par HONTYX (Trésor HONTONNOU). Découvrez les profils, échanges, groupes et contenus de la communauté KnowMe.',
  applicationName: 'KnowMe',
  creator: 'HONTYX — Trésor HONTONNOU',
  publisher: 'HONTAVYR',
  authors: [{ name: 'HONTYX', url: 'https://tresor-hontonnou-portfolio-six.vercel.app/' }, { name: 'HONTAVYR', url: 'https://hontavyr.vercel.app/' }],
  metadataBase: new URL('https://knowme-android.vercel.app'),
  openGraph: { type: 'website', siteName: 'KnowMe', title: 'KnowMe — Application sociale et de messagerie | HONTAVYR', description: 'KnowMe est une application sociale et de messagerie créée par HONTYX (Trésor HONTONNOU). Découvrez les profils, échanges, groupes et contenus de la communauté KnowMe.' },
  twitter: { card: 'summary_large_image' as const, title: 'KnowMe — Application sociale et de messagerie | HONTAVYR', description: 'KnowMe est une application sociale et de messagerie créée par HONTYX (Trésor HONTONNOU). Découvrez les profils, échanges, groupes et contenus de la communauté KnowMe.', images: ['/opengraph-image'] },
  icons: { icon: '/brand/knowme-logo.svg', apple: '/brand/knowme-logo.svg' },
  appleWebApp: {
    capable: true,
    title: 'KnowMe',
    statusBarStyle: 'black-translucent'
  }
};

const localeBootstrap = `
(function () {
  try {
    var stored = localStorage.getItem('knowme-locale');
    var detected = stored || (navigator.languages && navigator.languages[0]) || navigator.language || 'fr';
    var language = String(detected).toLowerCase().replace('_', '-').split('-')[0];
    var locale = language === 'en' ? 'en' : 'fr';
    var rtl = ['ar', 'fa', 'he', 'ps', 'ur'].indexOf(language) >= 0;
    var root = document.documentElement;
    root.lang = locale;
    root.dir = rtl ? 'rtl' : 'ltr';
    root.dataset.locale = locale;
  } catch (_) {
    document.documentElement.lang = 'fr';
    document.documentElement.dir = 'ltr';
  }
})();`;

const appearanceBootstrap = `
(function () {
  try {
    var raw = localStorage.getItem('knowme-appearance');
    var stored = raw ? JSON.parse(raw) : null;
    var preference = stored && stored.preference ? stored.preference : null;
    var themes = stored && Array.isArray(stored.themes) ? stored.themes : [];
    var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    var systemReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var systemReducedTransparency = window.matchMedia('(prefers-reduced-transparency: reduce)').matches;
    var light = {
      background:'#f6f7fc',backgroundAccent:'#e7ebfd',surface:'#ffffff',surfaceRaised:'#eff1fb',
      surfaceGlass:'rgba(255,255,255,.9)',text:'#1b2543',muted:'#6e7790',accent:'#485fd2',
      secondary:'#7463d2',border:'rgba(72,95,210,.16)',danger:'#b42318',onAccent:'#ffffff',statusBar:'dark'
    };
    var dark = {
      background:'#090e1c',backgroundAccent:'#171d39',surface:'#131b30',surfaceRaised:'#1e2945',
      surfaceGlass:'rgba(20,27,48,.72)',text:'#f1f4ff',muted:'#a3aec9',accent:'#92a9ff',
      secondary:'#a793fc',border:'rgba(153,171,255,.19)',danger:'#ff867a',onAccent:'#111a33',statusBar:'light'
    };
    var selected = preference && preference.selectedThemeKey ? preference.selectedThemeKey : 'system';
    var effective = preference && preference.effectiveThemeKey ? preference.effectiveThemeKey : selected;
    var theme = themes.find(function (entry) { return entry.key === effective; });
    var blendMode = preference && preference.effectiveThemeBlendMode || 'OFF';
    var secondaryTheme = themes.find(function (entry) {
      return preference && entry.key === preference.effectiveSecondaryThemeKey;
    });
    function themePalette(entry) {
      return !entry || entry.mode === 'SYSTEM' ? (prefersLight ? light : dark) : entry.palette;
    }
    var basePalette = themePalette(theme);
    var secondaryPalette = secondaryTheme ? themePalette(secondaryTheme) : null;
    var palette = basePalette;
    if (secondaryPalette && blendMode === 'ACCENT') {
      palette = Object.assign({}, basePalette, {
        accent: secondaryPalette.accent, secondary: secondaryPalette.secondary,
        onAccent: secondaryPalette.onAccent
      });
    } else if (secondaryPalette && blendMode === 'BALANCED') {
      palette = Object.assign({}, basePalette, {
        backgroundAccent: secondaryPalette.backgroundAccent,
        surfaceRaised: secondaryPalette.surfaceRaised,
        accent: secondaryPalette.accent, secondary: secondaryPalette.secondary,
        border: secondaryPalette.border, onAccent: secondaryPalette.onAccent
      });
    }
    var root = document.documentElement;
    root.dataset.theme = effective;
    root.dataset.selectedTheme = selected;
    root.dataset.secondaryTheme = preference && preference.effectiveSecondaryThemeKey || '';
    root.dataset.themeBlend = preference && preference.effectiveThemeBlendMode
      ? String(preference.effectiveThemeBlendMode).toLowerCase()
      : 'off';
    root.dataset.iconPack = preference && preference.effectiveIconPackKey || (theme && theme.iconPackKey) || 'soft-glass';
    root.dataset.appIcon = preference && preference.effectiveAppIconKey || '';
    root.dataset.chatBubbles = theme && theme.chatBubbleStyle || 'soft-glass';
    var effects = (theme && Array.isArray(theme.effects) ? theme.effects : []).slice();
    if (secondaryTheme && (blendMode === 'EFFECTS' || blendMode === 'BALANCED') &&
        Array.isArray(secondaryTheme.effects)) {
      effects = effects.concat(secondaryTheme.effects);
    }
    root.dataset.effects = effects.join(' ');
    root.dataset.effectIntensity = preference && preference.effectIntensity
      ? String(preference.effectIntensity).toLowerCase()
      : 'balanced';
    root.dataset.contrast = preference && preference.contrast
      ? String(preference.contrast).toLowerCase()
      : 'standard';
    root.dataset.reduceTransparency = String(Boolean(preference && preference.reduceTransparency));
    root.dataset.effectiveReducedMotion = String(
      systemReducedMotion || Boolean(preference && preference.animationsEnabled === false)
    );
    root.dataset.effectiveReduceTransparency = String(
      systemReducedTransparency || Boolean(preference && preference.reduceTransparency)
    );
    root.dataset.animations = String(!preference || preference.animationsEnabled !== false);
    root.dataset.animatedIcons = String(!preference || (preference.animationsEnabled !== false && preference.animatedIconsEnabled !== false));
    root.dataset.uiSounds = String(Boolean(preference && preference.uiSoundsEnabled));
    root.dataset.weatherEffects = String(Boolean(preference && preference.weatherEffectsEnabled));
    var high = preference && preference.contrast === 'HIGH';
    var opaque = systemReducedTransparency || Boolean(preference && preference.reduceTransparency);
    var tokens = {
      '--bg': palette.background,
      '--bg-accent': palette.backgroundAccent,
      '--surface': palette.surface,
      '--surface-2': palette.surfaceRaised,
      '--surface-glass': opaque ? palette.surface : palette.surfaceGlass,
      '--nav-glass': opaque ? palette.surface : palette.surfaceGlass,
      '--input-bg': palette.surface,
      '--text': palette.text,
      '--muted': high ? palette.text : palette.muted,
      '--mint': palette.accent,
      '--orange': palette.secondary,
      '--border': high ? palette.text : palette.border,
      '--soft-border': high ? palette.text : palette.border,
      '--on-primary': palette.onAccent,
      '--on-accent': palette.onAccent,
      '--danger': palette.danger
    };
    Object.keys(tokens).forEach(function (name) { root.style.setProperty(name, tokens[name]); });
    root.style.colorScheme = palette.statusBar === 'dark' ? 'light' : 'dark';
  } catch (_) {
    document.documentElement.dataset.theme = window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';
  }
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Person\",\"@id\":\"https://tresor-hontonnou-portfolio-six.vercel.app/#person\",\"name\":\"Trésor HONTONNOU\",\"alternateName\":[\"HONTYX\",\"ʜᴏɴᴛʏx\",\"Tresor562\",\"HONTONNOU Trésor\",\"Tresor Hontonnou\"],\"url\":\"https://tresor-hontonnou-portfolio-six.vercel.app/\",\"sameAs\":[\"https://github.com/Tresor562\",\"https://t.me/tresor20001\"],\"knowsAbout\":[\"Cybersecurity\",\"Artificial Intelligence\",\"AI model evaluation\",\"Software engineering\",\"Automation\"],\"jobTitle\":\"Fondateur et CEO de HONTAVYR\",\"worksFor\":{\"@id\":\"https://hontavyr.vercel.app/#organization\"}},{\"@type\":\"Organization\",\"@id\":\"https://hontavyr.vercel.app/#organization\",\"name\":\"HONTAVYR\",\"logo\":\"https://hontavyr.vercel.app/hontavyr-logo.webp\",\"alternateName\":[\"HONTAVYR Bénin\",\"Nexus Tech\",\"NexTech\"],\"url\":\"https://hontavyr.vercel.app/\",\"description\":\"Organisation technologique née au Bénin, spécialisée dans l’intelligence artificielle, la cybersécurité, les logiciels, l’automatisation et la recherche.\",\"areaServed\":{\"@type\":\"Country\",\"name\":\"Bénin\"},\"founder\":{\"@id\":\"https://tresor-hontonnou-portfolio-six.vercel.app/#person\"},\"sameAs\":[\"https://github.com/Nexus-tech-01\",\"https://t.me/thenexusorigin\"]},{\"@type\":\"SoftwareApplication\",\"name\":\"KnowMe\",\"url\":\"https://hontavyr.vercel.app/projects/knowme\",\"description\":\"Plateforme sociale et de messagerie propriétaire conçue pour mieux se connaître et échanger. Le site web est accessible ; les fonctionnalités évoluent encore.\",\"@id\":\"https://hontavyr.vercel.app/projects/knowme#project\",\"publisher\":{\"@id\":\"https://hontavyr.vercel.app/#organization\"},\"creator\":{\"@id\":\"https://tresor-hontonnou-portfolio-six.vercel.app/#person\"},\"sameAs\":[\"https://knowme-android.vercel.app/\"]},{\"@type\":\"WebSite\",\"@id\":\"https://knowme-android.vercel.app/#website\",\"url\":\"https://knowme-android.vercel.app/\",\"name\":\"KnowMe\",\"publisher\":{\"@id\":\"https://hontavyr.vercel.app/#organization\"},\"about\":{\"@id\":\"https://hontavyr.vercel.app/projects/knowme#project\"}}]}" }} />
        <script dangerouslySetInnerHTML={{ __html: localeBootstrap }} />
        <script dangerouslySetInnerHTML={{ __html: appearanceBootstrap }} />
      </head>
      <body>
        <I18nRuntime />
        <ThemeRuntime />
        <ServiceWorkerRegistration />
        <RuntimeExperienceProvider>
          <KnowMeDialogHost />
          <NetworkConnectivityNotice />
          {children}
          <BottomNavigation />
          <SecondaryPageBack />
        </RuntimeExperienceProvider>
      </body>
    </html>
  );
}
