export type ChangelogType = "feat" | "fix" | "perf" | "refactor" | "ui";

export interface ChangelogItem {
  type: ChangelogType;
  title: string;
  description?: string;
}

export interface ChangelogMilestone {
  version: string;
  title: string;
  releaseDate: string; // ISO format: YYYY-MM-DD
  isLatest?: boolean;
  isMajor?: boolean;
  summary: string;
  changes: ChangelogItem[];
}

export const CHANGELOG_MILESTONES: readonly ChangelogMilestone[] = [
  // ==========================================
  // --- 2026 Milestones ---
  // ==========================================
  {
    version: "2.14.0",
    title: "Fitur Baru & Penyempurnaan Pengalaman",
    releaseDate: "2026-12-28",
    isLatest: true,
    summary:
      "Pembaruan versi 2.14.0 menghadirkan 1 peningkatan dan perbaikan untuk pengalaman menonton serta menjelajah yang lebih nyaman.",
    changes: [
      {
        type: "feat",
        title: "Add playback skipping troubleshooting dialog",
        description:
          "Fitur Baru: Add playback skipping troubleshooting dialog.",
      },
    ],
  },
  {
    version: "2.13.14",
    title: "Lighter Browsing & Smarter Caching",
    releaseDate: "2026-12-19",
    summary:
      "Further reduces unnecessary background requests by turning off remaining menu pre-loads, caching logos and icons longer, and trimming idle account and notification checks.",
    changes: [
      {
        type: "perf",
        title: "No Background Menu Pre-Loading",
        description:
          "Disabled automatic background pre-loading on remaining navigation bars, drawers, footers, modals, and static pages so content only loads when you visit it.",
      },
      {
        type: "perf",
        title: "Longer Icon & Logo Caching",
        description:
          "Improved browser caching for logos, favicons, and app manifest assets so repeat visits feel snappier and make fewer repeat requests.",
      },
      {
        type: "perf",
        title: "Fewer Background Account & Push Checks",
        description:
          "Eliminated redundant notification setup checks on page load and stopped automatic account re-checks every time you return to a browser tab.",
      },
    ],
  },
  {
    version: "2.13.13",
    title: "Cleaner Search & Input Experience",
    releaseDate: "2026-12-16",
    summary:
      "Removes distracting browser autofill suggestions from search, filter, and social inputs while preserving password manager support where needed.",
    changes: [
      {
        type: "ui",
        title: "Autofill-Free Search & Filters",
        description:
          "Disabled browser autofill popups across search bars, discovery filters, chat, and comment inputs for a cleaner typing experience.",
      },
      {
        type: "ui",
        title: "Preserved Sign-In & Password Support",
        description:
          "Kept standard browser password manager support intact on sign-in, sign-up, and password update forms.",
      },
    ],
  },
  {
    version: "2.13.12",
    title: "Lighter Browsing & Lower Data Usage",
    releaseDate: "2026-12-16",
    summary:
      "Reduces unnecessary background network requests while scrolling through movie, TV show, and profile feeds.",
    changes: [
      {
        type: "perf",
        title: "On-Demand Page Loading",
        description:
          "Stopped automatically pre-loading every visible card and link in the background while scrolling, saving data and keeping browsing lightweight.",
      },
    ],
  },
  {
    version: "2.13.11",
    title: "Grid Episode Navigation & Dark Scrollbars",
    releaseDate: "2026-12-14",
    summary:
      "Makes switching TV episodes faster with a numbered box grid and unifies scrollbars across the app to match the dark theme.",
    changes: [
      {
        type: "ui",
        title: "Grid-Style Episode Navigation",
        description:
          "Replaced the episode dropdown in the TV show player with a numbered box grid for one-click episode switching, paired with a clear active season label.",
      },
      {
        type: "ui",
        title: "Consistent Dark Scrollbars",
        description:
          "Unified scrollbars across sidebars, lists, and modals to match the main dark theme instead of showing bright white browser scrollbars.",
      },
    ],
  },
  {
    version: "2.13.10",
    title: "Cleaner Page Navigation",
    releaseDate: "2026-12-14",
    summary:
      "Removes the top loading progress bar so page transitions feel cleaner and never get stuck after a page has already opened.",
    changes: [
      {
        type: "fix",
        title: "Eliminated Stuck Navigation Progress Bar",
        description:
          "Removed the top loading bar that could occasionally keep creeping across the screen after a page had already finished opening.",
      },
    ],
  },
  {
    version: "2.13.9",
    title: "Reliable Home Banner Title Logos",
    releaseDate: "2026-12-11",
    summary:
      "Improves reliability of featured movie and TV show title logos on the home slider so they display consistently without needing to clear browser data.",
    changes: [
      {
        type: "fix",
        title: "Reliable Home Banner Title Logos",
        description:
          "Resolved an issue where featured movie and TV show title logos on the home slider could occasionally fall back to plain text and remain missing until browser data was cleared.",
      },
      {
        type: "fix",
        title: "International & Crisp Title Artwork",
        description:
          "Improved title logo display for international movies and series as well as high-resolution logo artwork across featured home slides.",
      },
    ],
  },
  {
    version: "2.13.8",
    title: "Security & Account Protection Update",
    releaseDate: "2026-12-05",
    summary:
      "Strengthens account sign-in, session security, and core platform stability, while keeping Google account disconnection in Settings working smoothly.",
    changes: [
      {
        type: "fix",
        title: "Account & Platform Security",
        description:
          "Applied important security updates across sign-in, session handling, and core platform dependencies to better protect your account and data.",
      },
      {
        type: "fix",
        title: "Google Account Disconnection",
        description:
          "Updated the Settings security flow so unlinking a connected Google account works reliably.",
      },
    ],
  },
  {
    version: "2.13.7",
    title: "Animated Release & Episode Countdowns",
    releaseDate: "2026-12-05",
    summary:
      "Brings smooth rolling digit animations to upcoming premiere and next episode countdowns, along with a visual color fix on episode cards.",
    changes: [
      {
        type: "ui",
        title: "Animated Release & Episode Countdowns",
        description:
          "Upcoming movie, series premiere, and next TV episode countdowns now roll smoothly with each passing second.",
      },
      {
        type: "fix",
        title: "Consistent Episode Card Colors",
        description:
          "Updated the fallback TV icon on upcoming episode cards so its border and icon color match the card's airing status.",
      },
    ],
  },
  {
    version: "2.13.6",
    title: "Automatic Region Detection & Home Polish",
    releaseDate: "2026-11-19",
    summary:
      "Automatically sets your region for localized streaming availability, adds keyboard navigation to the hero banner, and refines the home screen layout.",
    changes: [
      {
        type: "feat",
        title: "Automatic Region Detection",
        description:
          "Automatically sets your country/region when not yet configured so streaming providers and recommendations match your area, while remaining editable in Settings.",
      },
      {
        type: "feat",
        title: "Hero Keyboard Navigation",
        description:
          "Browse featured hero slides using the Left and Right arrow keys on your keyboard.",
      },
      {
        type: "ui",
        title: "Cleaner Home Layout",
        description:
          "Removed decorative icons from home section headings and placed personalized recommendations right above Trending Now.",
      },
      {
        type: "fix",
        title: "Localized Streaming Availability",
        description:
          "Fixed an issue where diary logs, imports, and viewing insights could fall back to US streaming providers instead of your selected country.",
      },
    ],
  },
  {
    version: "2.13.5",
    title: "Detail Page Reliability Fix",
    releaseDate: "2026-11-17",
    summary:
      "Resolves a loading error when opening movie, TV show, cast, collection, studio, custom list, and user profile pages.",
    changes: [
      {
        type: "fix",
        title: "Reliable Detail & Profile Page Loading",
        description:
          "Fixed an issue that could cause an error when opening movie, TV show, cast, collection, studio, custom list, or user profile pages directly.",
      },
    ],
  },
  {
    version: "2.13.4",
    title: "Faster Search & Detail Page Loading",
    releaseDate: "2026-11-14",
    summary:
      "Improves page loading speed across search, movie and TV details, profiles, and custom lists for a snappier browsing experience.",
    changes: [
      {
        type: "perf",
        title: "Faster Search & Discovery Loading",
        description:
          "Opening search and filter pages now loads immediately without waiting for extra page preparation.",
      },
      {
        type: "perf",
        title: "Snappier Detail & Profile Pages",
        description:
          "Movie, TV show, cast, collection, studio, custom list, and user profile pages load faster on repeat visits.",
      },
    ],
  },
  {
    version: "2.13.3",
    title: "Widescreen Discovery, Collections & Personalized Home",
    releaseDate: "2026-11-14",
    summary:
      "Brings an edge-to-edge widescreen browsing experience, new home discovery rows for streaming platforms, popular collections, trending people, Korean titles, and personalized recommendations.",
    changes: [
      {
        type: "feat",
        title: "Streaming Services Quick Bar",
        description:
          "Jump straight into titles from your favorite streaming platforms right from the top of the home page.",
      },
      {
        type: "feat",
        title: "Popular Collections & Dedicated Pages",
        description:
          "Browse iconic movie franchises on the home screen and open dedicated collection pages with titles ordered chronologically.",
      },
      {
        type: "feat",
        title: "Personalized Recommendations, Trending People & Korean Spotlight",
        description:
          "Added tailored 'Because you watched' suggestions, a trending actors and directors row, and a K-Drama & Korean Cinema section.",
      },
      {
        type: "ui",
        title: "Edge-to-Edge Layout & Refined Navigation",
        description:
          "Expanded browsing pages to full screen width, smoothed the scrolling navigation pill and compact search button, and polished detail page cards and long reviews.",
      },
      {
        type: "perf",
        title: "Faster Home Screen Startup",
        description:
          "Lower home page sections now load as you scroll down, keeping initial page loads snappy and responsive.",
      },
    ],
  },
  {
    version: "2.13.2",
    title: "Streamlined Navigation & Direct Discovery",
    releaseDate: "2026-11-08",
    summary:
      "Streamlines site navigation by keeping the focus directly on movie and TV show discovery, while retaining clear access to privacy policies and the welcome notice.",
    changes: [
      {
        type: "ui",
        title: "Streamlined Footer Navigation",
        description:
          "Cleaned up the footer layout to keep links focused directly on release updates and legal policies.",
      },
      {
        type: "refactor",
        title: "Simplified Discovery Focus",
        description:
          "Kept our interface straightforward and centered on discovering entertainment, removing redundant static pages.",
      },
    ],
  },
  {
    version: "2.13.1",
    title: "Simplified Legal Pages & Non-Intrusive Notices",
    releaseDate: "2026-11-07",
    summary:
      "Redesigns Privacy Policy and Terms of Service into a clean top-to-bottom reading experience, makes the welcome notice non-intrusive, and cleans up external tracking scripts.",
    changes: [
      {
        type: "ui",
        title: "Refreshed Privacy & Terms of Service",
        description:
          "Redesigned our legal and policy documents with a clean, easy-to-read single-column format that presents data safety, user rights, and community terms with zero clutter.",
      },
      {
        type: "ui",
        title: "Non-Intrusive Welcome Notice",
        description:
          "Replaced the blocking full-screen welcome modal with an elegant, dismissible banner at the bottom of the screen so you can start browsing movies immediately.",
      },
      {
        type: "ui",
        title: "Clean & Familiar Header Branding",
        description:
          "Streamlined the header logo to the familiar 'POVI' name while maintaining full accessibility and screen reader support.",
      },
      {
        type: "refactor",
        title: "Lighter & Cleaner Browsing",
        description:
          "Removed unused third-party tracking scripts to give you a faster, more private, and lightweight browsing experience.",
      },
    ],
  },
  {
    version: "2.13.0",
    title: "Modern Flat Rebranding",
    releaseDate: "2026-11-01",
    summary:
      "A sleek modern flat brand refresh for Popcorn Vision, featuring a sharp new app icon for installed devices, seamless transparent visuals, and a crisp icon.",
    changes: [
      {
        type: "feat",
        title: "Polished App Icon for Installed Devices",
        description:
          "When installed on your phone or desktop, Popcorn Vision now features a dedicated app icon with smooth rounded corners that fits beautifully on your home screen.",
      },
      {
        type: "ui",
        title: "Charming Modern Flat Mascot",
        description:
          "Enjoy a clean, high-contrast modern flat look for our popcorn mascot with cinema 3D glasses across headers, footers, dialogs, and community features.",
      },
      {
        type: "fix",
        title: "Crisp Status Bar & Notification Alerts",
        description:
          "Notification alerts now display a clean, contoured mascot icon in your mobile status bar, preventing unwanted solid square boxes on your phone.",
      },
      {
        type: "ui",
        title: "Seamless In-App Visuals",
        description:
          "The mascot now blends naturally with transparent backgrounds across cards, actor placeholders, and profile dialogs for a cleaner look in both dark and light themes.",
      },
    ],
  },
  {
    version: "2.12.6",
    title: "Streamlined Media Details & Interactive Release Notes",
    releaseDate: "2026-10-31",
    summary:
      "A cleaner and more intuitive media details experience with direct hero trailer playback, streamlined cast navigation, and an interactive collapsible release notes timeline.",
    changes: [
      {
        type: "ui",
        title: "Streamlined Media Details & Hero Player",
        description:
          "Watch trailers and play videos directly from the backdrop cover, with a cleaner layout placing cast navigation and details right where you need them.",
      },
      {
        type: "feat",
        title: "Collapsible Release Notes Timeline",
        description:
          "Milestone cards on the release notes page can now be expanded or collapsed to easily browse through updates.",
      },
      {
        type: "perf",
        title: "Snappier Media Browsing & Smoother Loading",
        description:
          "Exploring movies, TV series, and actor filmographies is faster and lighter, paired with updated placeholder screens that smoothly match the layout.",
      },
    ],
  },
  {
    version: "2.12.5",
    title: "More Responsive Alerts & Quicker Browsing",
    releaseDate: "2026-10-15",
    summary:
      "Improved notification delivery so you stay instantly up to date with new messages and activity, paired with background speed polishes for smoother navigation.",
    changes: [
      {
        type: "feat",
        title: "Dependable Chat & Activity Alerts",
        description:
          "Notifications for new messages, replies, and friend activities now arrive more reliably in your browser with lower battery and background resource usage.",
      },
      {
        type: "perf",
        title: "Snappier Screen Loading",
        description:
          "Fine-tuned app delivery for faster startup and smoother transitions when exploring movies, TV series, and curated watchlists.",
      },
      {
        type: "ui",
        title: "Smoother Page Navigation",
        description:
          "Navigating between community feeds, chat windows, and user profiles feels lighter and more responsive.",
      },
    ],
  },
  {
    version: "2.12.4",
    title: "Real-Time Chat & Browsing Performance Boost",
    releaseDate: "2026-10-14",

    summary:
      "Deep performance enhancements across live messaging, community lists, ratings, and social feeds for a smoother, ultra-fast browsing and chatting experience.",
    changes: [
      {
        type: "perf",
        title: "Lag-Free Real-Time Chat & Typing",
        description:
          "Streamlined live typing indicators and chat updates so messaging conversations feel buttery smooth without causing background interface stutter or delays.",
      },
      {
        type: "perf",
        title: "Lightning-Fast Custom Lists & Watch Diary",
        description:
          "Accelerated loading times when browsing curated community lists, personal watch diaries, and watchlist collections.",
      },
      {
        type: "perf",
        title: "Instant Community Ratings & Activity Feeds",
        description:
          "Refined rating calculations and social feed updates to load instantaneously when exploring movies and TV series.",
      },
      {
        type: "fix",
        title: "Faster User Search & Account Interactions",
        description:
          "Enhanced search speed when finding friends or fellow movie enthusiasts and improved responsiveness across notification alerts.",
      },
    ],
  },
  {
    version: "2.12.3",
    title: "Lighter Media Streaming & Reliability Optimization",
    releaseDate: "2026-10-12",
    summary:
      "Streamlined background media data delivery for a lighter, more dependable browsing experience with instant screen transitions and zero slowdowns.",
    changes: [
      {
        type: "perf",
        title: "Streamlined Media Loading",
        description:
          "Optimized data delivery for movies, TV series, and search results to ensure faster and leaner page loads.",
      },
      {
        type: "fix",
        title: "Cloud Service Stability",
        description:
          "Eliminated heavy background data buildup to keep services running smoothly and reliably around the clock.",
      },
      {
        type: "perf",
        title: "Instant Page Revisits",
        description:
          "Retained instant 0-millisecond revisitation for recently viewed titles and actor filmographies without re-fetching delays.",
      },
    ],
  },
  {
    version: "2.12.2",
    title: "Home Screen Mobile & Slow Network Performance Optimization",
    releaseDate: "2026-10-10",
    summary:
      "High-impact performance optimizations for mobile devices and slower network conditions, featuring responsive art-directed hero backdrops, prioritized media streaming, and zero-waterfall server prefetching.",
    changes: [
      {
        type: "perf",
        title: "Mobile Hero & Network Optimization",
        description:
          "Switched desktop hero backdrop to lightweight w1280 (~95% smaller file size) and mobile backdrop to adaptive w780/w342.",
      },
      {
        type: "perf",
        title: "Responsive Art-Directed Hero",
        description:
          "Implemented semantic picture elements to prevent downloading redundant desktop images on mobile screens.",
      },
      {
        type: "perf",
        title: "LCP & Feed Prioritization",
        description:
          "Prioritized high-importance initial hero slides and deferred offscreen carousels for faster visual load times.",
      },
      {
        type: "perf",
        title: "Server Prefetching",
        description:
          "Prefetched initial hero, trending, and category feeds on the server to eliminate initial client-side network delay.",
      },
      {
        type: "refactor",
        title: "Centralized Media Image Utilities",
        description:
          "Type-safe responsive image helper functions ensuring crisp visuals without layout shift.",
      },
    ],
  },
  {
    version: "2.12.1",
    title: "Changelog Responsive Layout & Performance Improvements",
    releaseDate: "2026-10-04",
    summary:
      "Enhanced responsive formatting for changelog milestone cards across all mobile and desktop viewports, and improved overall app speed and responsiveness.",
    changes: [
      {
        type: "ui",
        title: "Changelog Timeline Layout",
        description:
          "Refined milestone card layout to prevent badge cramping and text overflow on smaller screens.",
      },
      {
        type: "perf",
        title: "App Performance",
        description:
          "Improved overall app responsiveness and faster page transitions throughout the platform.",
      },
    ],
  },
  {
    version: "2.12.0",
    title: "Instant Cloud Cache & Lightning-Fast Discovery",
    releaseDate: "2026-10-04",
    summary:
      "Experience near-instant cross-device media discovery. Movies, TV shows, and cast filmographies now load in milliseconds for everyone worldwide.",
    changes: [
      {
        type: "perf",
        title: "Instant Movie Details",
        description:
          "Exploring movies, TV shows, and cast pages now loads near-instantly with zero delay.",
      },
      {
        type: "perf",
        title: "Fresh & Adaptive Content",
        description:
          "Automated smart background refresh ensures trending charts, upcoming releases, and ratings always stay current.",
      },
      {
        type: "ui",
        title: "Zero-Latency Browsing",
        description:
          "Drastically reduced initial loading times across all media categories, seasons, and actor filmographies.",
      },
    ],
  },
  {
    version: "2.11.1",
    title: "Instant Media Loading & Seamless Navigation",
    releaseDate: "2026-10-04",
    summary:
      "Enjoy faster, smoother browsing with instant media previews and zero loading delays when exploring movies, TV shows, and cast profiles you've already visited.",
    changes: [
      {
        type: "perf",
        title: "Instant Page Revisits",
        description:
          "Previously viewed movies, series, and people now open immediately without waiting for loading animations.",
      },
      {
        type: "perf",
        title: "High-Speed Artwork Delivery",
        description:
          "High-resolution posters and backdrops now stream directly from global delivery networks for crisper visuals.",
      },
      {
        type: "ui",
        title: "Flicker-Free Navigation",
        description:
          "Eliminated page loading flickers when navigating back and forth between the discovery feed and media details.",
      },
      {
        type: "refactor",
        title: "Optimized Background Sync",
        description:
          "Streamlined real-time data synchronization for a noticeably snappier and battery-friendly browsing experience.",
      },
    ],
  },
  {
    version: "2.10.0",
    title: "In-App Release Notes & What's New System",
    releaseDate: "2026-10-04",
    summary:
      "A centralized release tracking hub and interactive What's New dialog documenting the evolution of Popcorn Vision since 2023.",
    changes: [
      {
        type: "feat",
        title: "In-App Release Notes Hub (/changelog)",
        description:
          "Added dedicated changelog page with chronological milestone cards and detailed update summaries.",
      },
      {
        type: "feat",
        title: "Interactive What's New Dialog",
        description:
          "Implemented interactive modal dialog with shareable links and seamless back-button support.",
      },
      {
        type: "feat",
        title: "Quick Release Notes Links",
        description:
          "Integrated release notes links in the footer version badge, desktop user menu, and mobile drawer.",
      },
      {
        type: "ui",
        title: "Accessible Milestone Cards",
        description:
          "Crafted high-contrast, accessible milestone cards with semantic status badges and responsive layout.",
      },
    ],
  },
  {
    version: "2.9.0",
    title: "Progressive Web App, Web Push & Offline Support",
    releaseDate: "2026-09-27",
    summary:
      "Transforming Popcorn Vision into a full Progressive Web App with background push notifications and reliable offline caching.",
    changes: [
      {
        type: "feat",
        title: "Offline Resilience & Caching",
        description:
          "Added offline resilience and faster page loading when exploring movies without an internet connection.",
      },
      {
        type: "feat",
        title: "Browser Push Notifications",
        description:
          "Receive timely alerts and notifications directly through your browser.",
      },
      {
        type: "perf",
        title: "Visual Page Loading Feedback",
        description:
          "Added top progress bar for smooth and clear page loading feedback.",
      },
      {
        type: "fix",
        title: "Mobile Viewport Stability",
        description:
          "Resolved WebView launch flickering and mobile restart issues.",
      },
    ],
  },
  {
    version: "2.8.0",
    title: "Instant Browsing & UI Performance Polish",
    releaseDate: "2026-09-17",
    summary:
      "Major performance optimizations for faster screen loading, instant search responses, and smoother browsing.",
    changes: [
      {
        type: "perf",
        title: "Smart Data Caching",
        description:
          "Instant browsing with smart data caching so your favorite lists and media load immediately.",
      },
      {
        type: "refactor",
        title: "Modular UI Architecture",
        description:
          "Smoother scrolling and improved app responsiveness across all screens.",
      },
      {
        type: "perf",
        title: "Fast Initial Page Loads",
        description:
          "Accelerated initial page load times across all media routes.",
      },
    ],
  },
  {
    version: "2.7.0",
    title: "Live Countdown Timers & Route Polish",
    releaseDate: "2026-09-15",
    summary:
      "Dynamic release tracking countdowns for upcoming films and episodes with unified visual status indicators.",
    changes: [
      {
        type: "feat",
        title: "Live Release Countdown Timers",
        description:
          "Added live countdown timers for upcoming cinema releases and scheduled TV episodes.",
      },
      {
        type: "feat",
        title: "Automatic Scroll to Top",
        description:
          "Smooth automatic scroll-to-top whenever you navigate to a new page.",
      },
      {
        type: "ui",
        title: "Harmonized Status Badges",
        description:
          "Unified status badge styling for upcoming, in-production, and released media items.",
      },
    ],
  },
  {
    version: "2.5.0",
    title: "Guest Mode & Global Keyboard Shortcuts",
    releaseDate: "2026-09-11",
    summary:
      "Local exploration without immediate login and fast desktop keyboard navigation.",
    changes: [
      {
        type: "feat",
        title: "Guest Mode Exploration",
        description:
          "Enabled Guest Mode allowing visitors to maintain a local watchlist and watch progress without logging in.",
      },
      {
        type: "feat",
        title: "Global Keyboard Shortcuts",
        description:
          "Introduced global keyboard navigation shortcuts including Cmd/Ctrl+K and the shortcuts dialog.",
      },
      {
        type: "ui",
        title: "Offline Status Indicator",
        description:
          "Added offline status indicator and refined native application feel.",
      },
    ],
  },
  {
    version: "2.4.5",
    title: "Mobile Bottom Navigation & Markdown Reviews",
    releaseDate: "2026-08-28",
    summary:
      "Modernized mobile bottom bar navigation, markdown-formatted reviews, and expandable overview cards.",
    changes: [
      {
        type: "feat",
        title: "Mobile Bottom Navigation Bar",
        description:
          "Overhauled mobile bottom navigation bar and desktop header UX for easier one-handed use.",
      },
      {
        type: "feat",
        title: "Rich Text Reviews",
        description:
          "Added rich text styling support for your written media reviews.",
      },
      {
        type: "ui",
        title: "Expandable Movie Overviews",
        description:
          "Expandable synopsis descriptions so you can read full movie overviews comfortably on mobile.",
      },
    ],
  },
  {
    version: "2.4.0",
    title: "TMDB Reviews & Instant Chat Workspaces",
    releaseDate: "2026-08-22",
    summary:
      "Integration of community TMDB reviews, media gallery players, and snappy chat messaging.",
    changes: [
      {
        type: "feat",
        title: "Community Reviews & Video Players",
        description:
          "Integrated TMDB community reviews and media gallery video players.",
      },
      {
        type: "feat",
        title: "Snappy Messaging Interactions",
        description:
          "Instant messaging interactions with immediate message delivery feedback.",
      },
      {
        type: "feat",
        title: "Spotlight Search Overlay",
        description:
          "Added instant Spotlight search overlay triggered via keyboard shortcuts.",
      },
    ],
  },
  {
    version: "2.3.0",
    title: "Shareable Dialog Links & Push Notifications",
    releaseDate: "2026-08-08",
    summary:
      "Deep-linked quick view dialogs and browser Web Push notification infrastructure.",
    changes: [
      {
        type: "feat",
        title: "Shareable Dialog Links",
        description:
          "Share quick view and login dialogs directly via links with seamless back-button support.",
      },
      {
        type: "feat",
        title: "Real-Time Push Alerts",
        description:
          "Receive real-time push notification alerts for new activity, mentions, and friend requests.",
      },
      {
        type: "perf",
        title: "Placeholder Loading Skeletons",
        description:
          "Media feeds now display clean placeholder animations while loading.",
      },
    ],
  },
  {
    version: "2.2.0",
    title: "Production Companies & Admin Console",
    releaseDate: "2026-07-25",
    summary:
      "Dedicated company production profile pages, role badges, and user management console for administrators.",
    changes: [
      {
        type: "feat",
        title: "Production Company Profiles",
        description:
          "Created dedicated production company profile pages with complete movie and show catalogs.",
      },
      {
        type: "feat",
        title: "Admin User Console",
        description:
          "Introduced Admin User Management console and role assignment features.",
      },
      {
        type: "ui",
        title: "Role & Permission Badges",
        description:
          "Added user role badges for platform owners and administrators.",
      },
    ],
  },
  {
    version: "2.1.0",
    title: "Person Quick View, Insights & Diary Selection",
    releaseDate: "2026-06-08",
    summary:
      "Instant actor previews, insight filmography navigation, multi-item diary selection, and currency exchange integration.",
    changes: [
      {
        type: "feat",
        title: "Actor Quick View Dialog",
        description:
          "Built Person quick view modal for instant actor and crew exploration.",
      },
      {
        type: "feat",
        title: "Bulk Diary Deletion",
        description:
          "Added Diary selection mode allowing bulk watch log deletions.",
      },
      {
        type: "feat",
        title: "Dynamic Currency Conversion",
        description:
          "Automatic currency conversion for box office figures in your preferred currency.",
      },
    ],
  },
  {
    version: "2.0.0",
    title: "Version 2: The Major Social Cinema Overhaul",
    releaseDate: "2026-06-01",
    isMajor: true,
    summary:
      "A complete architectural rebirth turning Popcorn Vision from a static catalog into a full-stack real-time social platform.",
    changes: [
      {
        type: "feat",
        title: "Real-Time Cloud Synchronization",
        description:
          "Real-time synchronization across all your devices for watchlist, ratings, and social interactions.",
      },
      {
        type: "feat",
        title: "Enhanced Account Security",
        description:
          "Fast, secure sign-in with Google and email with enhanced account privacy.",
      },
      {
        type: "feat",
        title: "Direct & Group Messaging",
        description:
          "Built real-time messaging system supporting 1-on-1 direct chats, group channels, and media card attachments.",
      },
      {
        type: "feat",
        title: "Collaborative Lists & Discussions",
        description:
          "Created custom and collaborative media list system with community upvoting and discussions.",
      },
      {
        type: "feat",
        title: "Social Activity Feed & Diary",
        description:
          "Introduced real-time social activity feed, friend requests, user blocking, 10-star ratings, and watch diary.",
      },
    ],
  },

  // ==========================================
  // --- 2025 Milestones ---
  // ==========================================
  {
    version: "1.9.0",
    title: "Shareable Links & Navigation Improvements",
    releaseDate: "2025-12-16",
    summary:
      "Share search results and media views easily with instant browser history and shareable link support.",
    changes: [
      {
        type: "refactor",
        title: "Shareable Search & Media Links",
        description:
          "Reliable shareable links for media popups and search filters.",
      },
      {
        type: "refactor",
        title: "Fast Discovery Feeds",
        description:
          "Faster and more reliable connection when loading media discovery feeds.",
      },
      {
        type: "ui",
        title: "Backdrop Blur Navbar",
        description:
          "Added dynamic backdrop blur transitions on navbar scroll.",
      },
    ],
  },
  {
    version: "1.8.0",
    title: "Original vs Country Release Tracking & Modal Routing",
    releaseDate: "2025-08-03",
    summary:
      "Detailed release date comparisons and deep-link popup modal routing improvements.",
    changes: [
      {
        type: "feat",
        title: "International & Local Release Dates",
        description:
          "Added dual release date tracking comparing international premieres with country-specific dates.",
      },
      {
        type: "refactor",
        title: "Smooth Modal Routing",
        description:
          "Improved URL routing when opening popup media and person modals.",
      },
      {
        type: "fix",
        title: "Mobile Tooltip Responsiveness",
        description:
          "Enhanced tooltip responsiveness on mobile viewport touch interactions.",
      },
    ],
  },
  {
    version: "1.7.5",
    title: "Add to Calendar & Sharing Enhancements",
    releaseDate: "2025-05-06",
    summary:
      "Calendar scheduling integration for movie and TV premieres, and unified sharing buttons.",
    changes: [
      {
        type: "feat",
        title: "Add to Calendar Reminders",
        description:
          "Schedule calendar reminders for upcoming film and episode premieres with one click.",
      },
      {
        type: "refactor",
        title: "Optimized App Delivery",
        description:
          "Optimized app build processes for faster delivery of new features.",
      },
      {
        type: "ui",
        title: "Unified Share Controls",
        description:
          "Unified mobile and desktop share button logic and button sizing.",
      },
    ],
  },
  {
    version: "1.7.0",
    title: "Disclaimer Modal & Session Security",
    releaseDate: "2025-04-07",
    summary:
      "User disclaimer modal, secure session management, and collection view layout polish.",
    changes: [
      {
        type: "feat",
        title: "User Disclaimer & Privacy",
        description:
          "Introduced user disclaimer modal dialog and privacy policy updates.",
      },
      {
        type: "feat",
        title: "Seamless Account Connection",
        description:
          "Secure, seamless account connection for syncing your ratings and watchlist.",
      },
      {
        type: "ui",
        title: "Collection Tab Switcher",
        description:
          "Added film type tab switcher on user profile collection views.",
      },
    ],
  },
  {
    version: "1.6.5",
    title: "Media Streaming Integration & Crew Carousels",
    releaseDate: "2025-02-25",
    summary:
      "Built-in streaming media player with server selection, watch history, and crew image sliders.",
    changes: [
      {
        type: "feat",
        title: "Built-In Media Streaming",
        description:
          "Integrated film streaming player with server selection and episode watch history.",
      },
      {
        type: "feat",
        title: "Cast & Crew Photo Carousel",
        description:
          "Added image carousel modal for actor and crew photo exploration.",
      },
      {
        type: "feat",
        title: "Multi-Director Support",
        description:
          "Enhanced film director component to support multiple directors.",
      },
    ],
  },
  {
    version: "1.6.2",
    title: "Live Profile Sync & Search Autocomplete",
    releaseDate: "2025-01-30",
    summary:
      "Live profile collection updates, polished phrasing, and keyboard autocomplete enhancements.",
    changes: [
      {
        type: "refactor",
        title: "Instant Profile Updates",
        description:
          "Real-time profile updates that automatically refresh your watchlist and collection counts.",
      },
      {
        type: "feat",
        title: "Dynamic Search Autocomplete",
        description:
          "Updated search input text dynamically when cycling through autocomplete results.",
      },
      {
        type: "refactor",
        title: "Polished Collection Labels",
        description:
          "Polished wording and counter labels across all collections.",
      },
    ],
  },
  {
    version: "1.6.0",
    title: "Smart Autocomplete Search Box",
    releaseDate: "2025-01-28",
    summary:
      "Instant autocomplete search bar with keyboard arrow selection and debounced querying.",
    changes: [
      {
        type: "feat",
        title: "Live Autocomplete Search",
        description:
          "Built search bar autocomplete dropdown fetching live movie and TV matches.",
      },
      {
        type: "feat",
        title: "Keyboard Arrow Navigation",
        description:
          "Added full keyboard arrow navigation for dropdown suggestions.",
      },
      {
        type: "perf",
        title: "Fast Search Responsiveness",
        description:
          "Optimized search responsiveness and eliminated unnecessary network requests.",
      },
    ],
  },
  {
    version: "1.5.0",
    title: "Performance Polish & Native Web Share",
    releaseDate: "2025-01-13",
    summary:
      "Optimized layout responsiveness, smoother modal transitions, and native sharing capabilities.",
    changes: [
      {
        type: "ui",
        title: "Smooth Loading Placeholders",
        description:
          "Implemented clean skeleton placeholders for person details and media preview dialogs.",
      },
      {
        type: "feat",
        title: "Native Mobile Sharing",
        description:
          "One-tap native sharing to apps and messages on mobile devices.",
      },
      {
        type: "perf",
        title: "Snappy Animations & Scrolling",
        description:
          "Smoother animations and snappier scrolling on all devices.",
      },
    ],
  },

  // ==========================================
  // --- 2024 Milestones ---
  // ==========================================
  {
    version: "1.4.8",
    title: "Desktop Filter Drawer & Responsive Layout",
    releaseDate: "2024-11-08",
    summary:
      "Collapsible desktop filter sidebar, refined reset controls, and responsive image quality scaling.",
    changes: [
      {
        type: "ui",
        title: "Desktop Filter Sidebar",
        description:
          "Added toggleable filter sidebar menu for desktop search views.",
      },
      {
        type: "refactor",
        title: "Clean Filter Reset",
        description:
          "Streamlined filter reset button behavior to cleanly reset input states.",
      },
      {
        type: "perf",
        title: "Adaptive Image Resolution",
        description:
          "Optimized image resolution scaling for mobile and desktop viewports.",
      },
    ],
  },
  {
    version: "1.4.5",
    title: "Release Localization & Fetch Optimization",
    releaseDate: "2024-07-01",
    summary:
      "Precise theatrical versus digital release tracking and asynchronous data fetching improvements.",
    changes: [
      {
        type: "feat",
        title: "Release Window Classification",
        description:
          "Added release date classification distinguishing theatrical, digital, and physical release windows.",
      },
      {
        type: "perf",
        title: "Parallel Feed Fetching",
        description:
          "Faster feed loading speeds across all movie and TV show sections.",
      },
      {
        type: "fix",
        title: "Localized Release Dates",
        description:
          "Accurate localized release dates based on your country and region.",
      },
    ],
  },
  {
    version: "1.4.2",
    title: "Smooth State Management & Open Source Release",
    releaseDate: "2024-04-13",
    summary:
      "Lightweight app state management, MIT open source licensing, and dialog fix.",
    changes: [
      {
        type: "refactor",
        title: "Lightweight State Architecture",
        description:
          "Snappier app performance and reduced battery usage during extended browsing.",
      },
      {
        type: "fix",
        title: "Modal Navigation Fixes",
        description:
          "Resolved navigation issues when closing person and media modal dialogs.",
      },
      {
        type: "feat",
        title: "Open Source Documentation",
        description:
          "Published open-source license documentation.",
      },
    ],
  },
  {
    version: "1.4.0",
    title: "TMDB Authentication, Ratings & Watchlist",
    releaseDate: "2024-03-24",
    summary:
      "Initial personal account features including TMDB session login, 10-star rating, and watchlist management.",
    changes: [
      {
        type: "feat",
        title: "TMDB Account Synchronization",
        description:
          "Connect your TMDB account to sync watchlists and favorite movies.",
      },
      {
        type: "feat",
        title: "10-Star Rating System",
        description:
          "Rate movies and shows on a 1-to-10 star scale with average community scores.",
      },
      {
        type: "feat",
        title: "Watchlist & Favorites",
        description:
          "Added personal Watchlist and Favorites collections with instant 1-click toggles.",
      },
    ],
  },
  {
    version: "1.3.0",
    title: "Modern Platform Upgrade & Refreshed Design System",
    releaseDate: "2024-02-26",
    summary:
      "Upgraded core foundation for faster page loads and a refined visual theme.",
    changes: [
      {
        type: "refactor",
        title: "Fast App Foundation",
        description:
          "Faster initial load times and smoother navigation across all pages.",
      },
      {
        type: "perf",
        title: "Visual Placeholders",
        description:
          "Instant visual placeholders while media data is being fetched.",
      },
      {
        type: "ui",
        title: "Refined Theme & Typography",
        description:
          "Updated base theme colors and typography for a cleaner, modern look.",
      },
    ],
  },
  {
    version: "1.2.0",
    title: "Interactive Hover Previews & Countdown Timers",
    releaseDate: "2024-01-13",
    summary:
      "Rich media hover previews with background playback and release countdown calculations.",
    changes: [
      {
        type: "feat",
        title: "Interactive Hover Previews",
        description:
          "Interactive hover preview card displaying synopsis, rating, and trailer playback.",
      },
      {
        type: "feat",
        title: "Premiere Countdown Timers",
        description:
          "Dynamic countdown timers for upcoming cinema releases.",
      },
      {
        type: "feat",
        title: "Episode Keyboard Navigation",
        description:
          "Easy keyboard navigation support for TV series episodes.",
      },
    ],
  },
  {
    version: "1.1.8",
    title: "Multi-Search & Structured Review Scores",
    releaseDate: "2024-01-09",
    summary:
      "Unified multi-search matching movies, shows, and people, with search engine review integration.",
    changes: [
      {
        type: "feat",
        title: "Unified Multi-Search",
        description:
          "Multi-search query matching movies, TV shows, and cast members simultaneously.",
      },
      {
        type: "feat",
        title: "Rich Review Snippets",
        description:
          "Enhanced search engine snippets with aggregate ratings.",
      },
      {
        type: "feat",
        title: "Grid Recommendations",
        description:
          "Added grid recommendation section with smooth auto loading.",
      },
    ],
  },

  // ==========================================
  // --- 2023 Milestones ---
  // ==========================================
  {
    version: "1.1.5",
    title: "Advanced Discovery Filters & Person Credits",
    releaseDate: "2023-12-28",
    summary:
      "In-depth discovery filters by TV networks, production companies, cast filmographies, and infinite scroll.",
    changes: [
      {
        type: "feat",
        title: "Network & Studio Filters",
        description:
          "Filter by TV broadcast networks, series status, and production studios.",
      },
      {
        type: "feat",
        title: "Cast Filmography Explorer",
        description:
          "Cast and crew filmography explorer with comprehensive role-based credits.",
      },
      {
        type: "feat",
        title: "Infinite Discovery Scroll",
        description:
          "Seamless infinite scroll on search and media discovery feeds.",
      },
      {
        type: "perf",
        title: "Search Discovery Indexing",
        description:
          "Enhanced search discovery indexing for movie and actor profiles.",
      },
    ],
  },
  {
    version: "1.1.4",
    title: "Redesigned Home, Search & Details UI",
    releaseDate: "2023-12-20",
    summary:
      "Visual redesign of home page, search sidebar, and polished film detail layouts.",
    changes: [
      {
        type: "ui",
        title: "Dark Aesthetic Redesign",
        description:
          "Redesigned homepage, search page, and film detail layouts with polished dark aesthetics.",
      },
      {
        type: "refactor",
        title: "Filter Dropdown Navigation",
        description:
          "Smoother search filter dropdowns with keyboard navigation support.",
      },
      {
        type: "feat",
        title: "Movie Release Countdowns",
        description:
          "Added live countdown for upcoming movie releases.",
      },
    ],
  },
  {
    version: "1.1.2",
    title: "Fast Detail Pages & Global Search Bar",
    releaseDate: "2023-12-11",
    summary:
      "Faster detail page loading, clean URLs, and global search bar in navigation.",
    changes: [
      {
        type: "feat",
        title: "Header Search Bar",
        description:
          "Global search bar integrated directly into the navigation header.",
      },
      {
        type: "perf",
        title: "Fast Detail Page Loading",
        description:
          "Media detail pages now load rich preview content even faster.",
      },
      {
        type: "feat",
        title: "Home Screen App Prompt",
        description:
          "Added web app installation prompt support for your home screen.",
      },
    ],
  },
  {
    version: "1.1.0",
    title: "Regional Streaming Providers & Recommendations",
    releaseDate: "2023-10-19",
    summary:
      "Watch provider availability based on visitor location and media recommendation carousels.",
    changes: [
      {
        type: "feat",
        title: "Regional Streaming Availability",
        description:
          "Find where to stream, rent, or buy movies and TV shows in your country.",
      },
      {
        type: "feat",
        title: "Smart Title Recommendations",
        description:
          "Recommendations carousel suggesting similar titles you might enjoy.",
      },
      {
        type: "feat",
        title: "Comprehensive Studio & Cast Info",
        description:
          "Rich director, actor, and production studio information.",
      },
    ],
  },
  {
    version: "1.0.8",
    title: "TV Series Collections & Season Selector",
    releaseDate: "2023-09-02",
    summary:
      "TV series collection explorer with season selectors, episode overviews, and date sorting.",
    changes: [
      {
        type: "feat",
        title: "TV Series & Season Switcher",
        description:
          "TV series explorer with multi-season switcher and episode overviews.",
      },
      {
        type: "ui",
        title: "Season State Indicators",
        description:
          "Clear visual indicators for selected TV series seasons.",
      },
      {
        type: "perf",
        title: "Optimized Season Payload",
        description:
          "Optimized season details for faster page display.",
      },
    ],
  },
  {
    version: "1.0.5",
    title: "SEO, Accessibility & Smooth Placeholders",
    releaseDate: "2023-08-25",
    summary:
      "Search engine optimization, screen reader accessibility, and smooth loading placeholders.",
    changes: [
      {
        type: "feat",
        title: "Search Engine Optimization",
        description:
          "Enhanced search engine results and preview cards.",
      },
      {
        type: "feat",
        title: "Accessibility & Keyboard Support",
        description:
          "Full screen reader accessibility and keyboard support across cards and navigation.",
      },
      {
        type: "ui",
        title: "Smooth Loading Placeholders",
        description:
          "Smooth placeholder animations across sliders, cards, and detail sections.",
      },
    ],
  },
  {
    version: "1.0.2",
    title: "Film Details Layout & Mobile Viewport Updates",
    releaseDate: "2023-08-09",
    summary:
      "Updated media details layout, responsive mobile poster scaling, and rating display formatting.",
    changes: [
      {
        type: "ui",
        title: "Responsive Film Details",
        description:
          "Updated film details layout with responsive mobile viewport adjustments.",
      },
      {
        type: "feat",
        title: "Poster Rating Overlay",
        description:
          "Rating badge overlay directly on media card posters.",
      },
      {
        type: "feat",
        title: "Streaming Platform Guides",
        description:
          "Where-to-watch streaming platforms section.",
      },
    ],
  },
  {
    version: "1.0.0",
    title: "The Genesis: Initial Launch",
    releaseDate: "2023-07-01",
    isMajor: true,
    summary:
      "The initial launch of Popcorn Vision as a modern web application for discovering movies and TV series.",
    changes: [
      {
        type: "feat",
        title: "Comprehensive Media Catalog",
        description:
          "Explore a rich catalog of movies and TV series with real-time ratings and synopses.",
      },
      {
        type: "feat",
        title: "Trending Hero & Categories",
        description:
          "Trending hero carousel, category discovery rows, and dedicated media detail pages.",
      },
      {
        type: "feat",
        title: "Official Trailers & Media",
        description:
          "Official YouTube trailer playback and responsive navigation.",
      },
    ],
  },
  {
    version: "0.1.0",
    title: "Project Conception & Architecture Prototype",
    releaseDate: "2023-02-17",
    summary:
      "Initial project conception, domain modeling, and technical prototype exploration for tracking movies and television shows.",
    changes: [
      {
        type: "feat",
        title: "Technical Prototype",
        description:
          "Established project concept and technical architecture design for TMDB movie discovery.",
      },
      {
        type: "feat",
        title: "Media Catalog Schemas",
        description:
          "Prototyped core data schemas for media catalogs, watch status, and rating models.",
      },
    ],
  },
] as const;

export function getLatestMilestone(): ChangelogMilestone {
  return CHANGELOG_MILESTONES[0];
}
