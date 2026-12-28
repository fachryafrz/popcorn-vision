# Changelog

All notable changes to Popcorn Vision are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.14.0] - 2026-12-28

### Added
- **Add playback skipping troubleshooting dialog**: Fitur Baru: Add playback skipping troubleshooting dialog.

---

## [2.13.14] - 2026-12-19

### Improved
- **Even Lighter Browsing & Faster Repeat Visits**: Stopped background pre-loading on navigation menus, footers, modals, and static pages so pages only load when you open them.
- **Better Static Asset Caching**: Logos, icons, and app metadata now stay cached longer in your browser, reducing repeat downloads on every visit.
- **Fewer Background Checks**: Reduced unnecessary background notification and account checks when switching browser tabs or opening pages as a guest.

---

## [2.13.13] - 2026-12-16

### Improved
- **Cleaner Search & Input Experience**: Disabled distracting browser autofill popups across search bars, filters, chats, comments, and profile inputs while keeping password manager support active on sign-in and password forms.

---

## [2.13.12] - 2026-12-16

### Changed
- **Lighter Browsing & Lower Data Usage**: Disabled automatic background pre-loading of every movie, TV show, person, and collection card while scrolling so pages only load details when you actually click them, reducing unnecessary network traffic.

---

## [2.13.11] - 2026-12-14

### Changed
- **Grid-Style Episode Navigation**: Replaced the episode dropdown in the TV show player with a quick-select grid of numbered episode boxes and a season selector that clearly displays the active season.
- **Consistent Dark Scrollbars**: Unified scrollbars across sidebars, modals, and scrollable lists to match the dark theme so bright white scrollbars no longer appear inside dark panels.

---

## [2.13.10] - 2026-12-14

### Fixed
- **Eliminated Stuck Navigation Progress Bar**: Removed the top loading bar that could occasionally keep creeping across the screen after a page had already finished opening, resulting in cleaner and distraction-free page transitions.

---

## [2.13.9] - 2026-12-11

### Fixed
- **Reliable Home Banner Title Logos**: Fixed an issue where featured movie and TV show title logos on the home slider could occasionally fall back to plain text and stay missing until browser data was cleared.
- **International & Crisp Title Artwork**: Improved logo loading for international releases and high-resolution title artwork across home slider slides.

---

## [2.13.8] - 2026-12-05

### Fixed
- **Account & Platform Security**: Strengthened sign-in, session protection, and core platform security to keep your account and data safe.
- **Google Account Disconnection**: Updated the Settings security flow so disconnecting a linked Google account works reliably.

---

## [2.13.7] - 2026-12-05

### Changed
- **Animated Release & Episode Countdowns**: Upcoming movie, series premiere, and next episode countdowns now feature smooth rolling digit animations as each second ticks down.

### Fixed
- **Consistent Episode Card Colors**: Fixed the fallback TV icon on upcoming episode cards so its accent color matches the rest of the card when an episode is airing soon or available now.

---

## [2.13.6] - 2026-11-19

### Added
- **Automatic Region Detection**: Automatically detects and sets your country/region if not yet configured, so streaming availability and recommendations match your area (editable anytime in Settings).
- **Hero Keyboard Navigation**: Switch between featured slides on the home hero banner using the Left and Right arrow keys.

### Changed
- **Cleaner Home Layout**: Removed decorative icons from home section headings and moved personalized recommendations directly above Trending Now.
- **Privacy Policy Update**: Updated our Privacy Policy to explain automatic country/region detection and how it is used for localized streaming availability.

### Fixed
- **Localized Streaming Availability**: Fixed an issue where diary logs, imports, and viewing insights could default to US streaming providers instead of your selected country.

---

## [2.13.5] - 2026-11-17

### Fixed
- **Reliable Detail & Profile Page Loading**: Fixed an issue that could cause an error when opening movie, TV show, cast, collection, studio, custom list, or user profile pages directly.

---

## [2.13.4] - 2026-11-14

### Performance
- **Faster Search & Discovery Loading**: Opening search and filter pages now loads immediately without extra waiting time.
- **Snappier Detail & Profile Pages**: Movie, TV show, cast, collection, studio, custom list, and user profile pages load faster on repeat visits.

---

## [2.13.3] - 2026-11-14

### Added
- **Streaming Services Quick Bar**: Browse movies and series directly by your favorite streaming platform right from the home page.
- **Popular Collections & Dedicated Collection Pages**: Explore curated movie franchises and view every title in a collection in chronological order.
- **Personalized Recommendations**: Get tailored suggestions based on what you recently watched or added to your watchlist.
- **Trending People & Korean Spotlight**: Discover popular actors, directors, and trending Korean movies and series right from the home screen.

### Changed
- **Edge-to-Edge Widescreen Layout**: Expanded browsing pages and horizontal carousels to make full use of your screen width while keeping reading sections comfortable.
- **Smoother Navigation Bar**: Refined the scrolling pill transition, active menu pills, and compact search button when scrolling.
- **Cleaner Detail Pages**: Improved production studio cards, added a smooth fade on long reviews, and switched "More Like This" recommendations to a clean grid.

### Performance
- **Faster Home Screen Loading**: Lower home sections now load as you scroll toward them for quicker initial startup and smoother scrolling.

---

## [2.13.2] - 2026-11-08

### Changed
- **Streamlined Footer Navigation**: Cleaned up the footer layout to keep links focused directly on release updates and legal policies.

### Removed
- **Simplified Discovery Focus**: Kept our interface straightforward and centered on discovering entertainment, removing redundant static pages.

---

## [2.13.1] - 2026-11-07

### Changed
- **Refreshed Privacy & Terms of Service**: Redesigned our legal and policy documents with a clean, easy-to-read single-column format that presents data safety, user rights, and community terms with zero clutter.
- **Non-Intrusive Welcome Notice**: Replaced the blocking full-screen welcome modal with an elegant, dismissible banner at the bottom of the screen so you can start browsing movies immediately.
- **Clean & Familiar Header Branding**: Streamlined the header logo to the familiar "POVI" name while maintaining full accessibility and screen reader support.

### Removed
- **Lighter & Cleaner Browsing**: Removed unused third-party tracking scripts to give you a faster, more private, and lightweight browsing experience.

---

## [2.13.0] - 2026-11-01

### Added
- **Polished App Icon for Installed Devices**: When installed on your mobile home screen or computer desktop, Popcorn Vision now features a dedicated app icon with smooth rounded corners that fits beautifully on your screen.

### Changed
- **Charming Modern Flat Mascot**: Refreshed the beloved popcorn mascot with cinema 3D glasses into a clean, high-contrast modern flat style across headers, footers, and dialog windows.
- **Seamless In-App Visuals**: The mascot now blends naturally with transparent backgrounds across cards, actor placeholders, and profile dialogs for a cleaner look in both dark and light modes.

### Fixed
- **Crisp Status Bar & Notification Alerts**: Push notifications now display a clean, contoured mascot icon in your mobile status bar, preventing unwanted solid square boxes on your phone.

---
## [2.12.6] - 2026-10-31

### Added
- **Collapsible Release Notes Timeline**: Milestone cards on the release notes page can now be expanded or collapsed to easily browse through updates.

### Changed
- **Streamlined Media Details & Hero Player**: Watch trailers and play videos directly from the backdrop cover, with a cleaner layout placing cast navigation and details right where you need them.
- **Snappier Media Browsing & Smoother Loading**: Exploring movies, TV series, and actor filmographies is faster and lighter, paired with updated placeholder screens that smoothly match the layout.

---

## [2.12.5] - 2026-10-15

### Added
- **Dependable Chat & Activity Alerts**: Notifications for new messages, replies, and friend activities now arrive more reliably in your browser with lower battery and background resource usage.

### Changed
- **Snappier Screen Loading**: Fine-tuned app delivery for faster startup and smoother transitions when exploring movies, TV series, and curated watchlists.
- **Smoother Page Navigation**: Navigating between community feeds, chat windows, and user profiles feels lighter and more responsive.

---

## [2.12.4] - 2026-10-14

### Changed
- **Lag-Free Real-Time Chat & Typing**: Streamlined live typing indicators and chat updates so messaging conversations feel buttery smooth without causing background interface stutter or delays.
- **Lightning-Fast Custom Lists & Watch Diary**: Accelerated loading times when browsing curated community lists, personal watch diaries, and watchlist collections.
- **Instant Community Ratings & Activity Feeds**: Refined rating calculations and social feed updates to load instantaneously when exploring movies and TV series.

### Fixed
- **Faster User Search & Account Interactions**: Enhanced search speed when finding friends or fellow movie enthusiasts and improved responsiveness across notification alerts.

---

## [2.12.3] - 2026-10-12

### Changed
- **Streamlined Media Loading**: Optimized data delivery for movies, TV series, and search results to ensure faster and leaner page loads.
- **Cloud Service Stability**: Eliminated heavy background data buildup to keep services running smoothly and reliably around the clock.
- **Instant Page Revisits**: Retained instant 0-millisecond revisitation for recently viewed titles and actor filmographies without re-fetching delays.

---

## [2.12.2] - 2026-10-10

### Changed
- **Mobile Hero & Network Optimization**: Optimized home screen banner images to consume drastically less mobile data while loading noticeably faster on slower network connections.
- **Responsive Hero Display**: Adapted hero banners specifically for mobile screens to eliminate downloading redundant desktop imagery.
- **Visual Loading Prioritization**: Prioritized high-importance initial banner slides and deferred offscreen carousels for faster visual load times.
- **Fast Initial Feed Delivery**: Delivered initial trending and category feeds instantly without waiting on network delays.
- **Crisp Responsive Media Visuals**: Enhanced responsive image delivery to ensure sharp visuals across all devices without shifting page layouts.

---

## [2.12.1] - 2026-10-04

### Changed
- **Changelog Timeline Layout**: Refined milestone card layout to prevent badge cramping and text overflow on smaller screens.
- **Overall App Responsiveness**: Improved overall app responsiveness and faster page transitions throughout the platform.

---

## [2.12.0] - 2026-10-04

### Added
- **Instant Media Details**: Exploring movies, TV shows, and cast pages now loads near-instantly with zero delay across all devices.
- **Fresh & Adaptive Content**: Automated smart background refresh ensures trending charts, upcoming releases, and ratings always stay current.

### Changed
- **Zero-Latency Browsing**: Drastically reduced initial loading times across all media categories, seasons, and actor filmographies.

---

## [2.11.1] - 2026-10-04

### Added
- **Instant Page Revisits**: Previously viewed movies, series, and people now open immediately without waiting for loading animations.
- **High-Speed Artwork Delivery**: High-resolution posters and backdrops now stream directly from global delivery networks for crisper visuals.

### Changed
- **Flicker-Free Navigation**: Eliminated page loading flickers when navigating back and forth between the discovery feed and media details.
- **Optimized Background Sync**: Streamlined real-time data synchronization for a noticeably snappier and battery-friendly browsing experience.

---

## [2.10.0] - 2026-10-04

### Added
- **In-App Release Notes Hub (/changelog)**: Added dedicated changelog page with chronological milestone cards and detailed update summaries.
- **Interactive What's New Dialog**: Implemented interactive modal dialog with shareable links and seamless back-button support.
- **Quick Release Notes Links**: Integrated release notes links in the footer version badge, desktop user menu, and mobile drawer.

### Changed
- **Accessible Milestone Cards**: Crafted high-contrast, accessible milestone cards with clear status badges and responsive layout.

---

## [2.9.0] - 2026-09-27

### Added
- **Offline Resilience & Caching**: Added offline resilience and faster page loading when exploring movies without an internet connection.
- **Browser Push Notifications**: Receive timely alerts and notifications directly through your browser.
- **Visual Page Loading Feedback**: Added top progress bar for smooth and clear page loading feedback during navigation.

### Fixed
- **Mobile Viewport Stability**: Resolved launch flickering and unexpected restart issues on mobile browsers.

---

## [2.8.0] - 2026-09-17

### Added
- **Smart Data Caching**: Instant browsing with smart data caching so your favorite lists and media load immediately.

### Changed
- **Modular App Architecture**: Smoother scrolling and improved app responsiveness across all screens.
- **Fast Initial Page Loads**: Accelerated initial page load times across all media routes.

---

## [2.7.0] - 2026-09-15

### Added
- **Live Release Countdown Timers**: Added live countdown timers for upcoming cinema releases and scheduled TV episodes.
- **Automatic Scroll to Top**: Smooth automatic scroll-to-top whenever you navigate to a new page.

### Changed
- **Harmonized Status Badges**: Unified status badge styling for upcoming, in-production, and released media items.

---

## [2.5.0] - 2026-09-11

### Added
- **Guest Mode Exploration**: Enabled Guest Mode allowing visitors to maintain a local watchlist and watch progress without logging in.
- **Global Keyboard Shortcuts**: Introduced global keyboard navigation shortcuts including quick search and shortcuts dialog.
- **Offline Status Indicator**: Added offline status indicator and refined native application feel when disconnected.

---

## [2.4.5] - 2026-08-28

### Added
- **Mobile Bottom Navigation Bar**: Overhauled mobile bottom navigation bar and desktop header UX for easier one-handed use.
- **Rich Text Reviews**: Added rich text styling support for your written media reviews.

### Changed
- **Expandable Movie Overviews**: Expandable synopsis descriptions so you can read full movie overviews comfortably on mobile.

---

## [2.4.0] - 2026-08-22

### Added
- **Community Reviews & Video Players**: Integrated community reviews and media gallery video players.
- **Snappy Messaging Interactions**: Instant messaging interactions with immediate message delivery feedback.
- **Spotlight Search Overlay**: Added instant Spotlight search overlay triggered via keyboard shortcuts.

---

## [2.3.0] - 2026-08-08

### Added
- **Shareable Dialog Links**: Share quick view and login dialogs directly via links with seamless back-button support.
- **Real-Time Push Alerts**: Receive real-time push notification alerts for new activity, mentions, and friend requests.

### Changed
- **Placeholder Loading Skeletons**: Media feeds now display clean placeholder animations while loading.

---

## [2.2.0] - 2026-07-25

### Added
- **Production Company Profiles**: Created dedicated production company profile pages with complete movie and show catalogs.
- **Admin User Console**: Introduced Admin User Management console and role assignment features.
- **Role & Permission Badges**: Added user role badges for platform owners and administrators.

---

## [2.1.0] - 2026-06-08

### Added
- **Actor Quick View Dialog**: Built Person quick view modal for instant actor and crew exploration.
- **Bulk Diary Deletion**: Added Diary selection mode allowing bulk watch log deletions.
- **Dynamic Currency Conversion**: Automatic currency conversion for box office figures in your preferred currency.

---

## [2.0.0] - 2026-06-01

### Added
- **Real-Time Cloud Synchronization**: Real-time synchronization across all your devices for watchlist, ratings, and social interactions.
- **Enhanced Account Security**: Fast, secure sign-in with Google and email with enhanced account privacy.
- **Direct & Group Messaging**: Built real-time messaging system supporting 1-on-1 direct chats, group channels, and media card attachments.
- **Collaborative Lists & Discussions**: Created custom and collaborative media list system with community upvoting and discussions.
- **Social Activity Feed & Diary**: Introduced real-time social activity feed, friend requests, user blocking, 10-star ratings, and watch diary.

---

## [1.9.0] - 2025-12-16

### Changed
- **Shareable Search & Media Links**: Reliable shareable links for media popups and search filters with full browser history support.
- **Fast Discovery Feeds**: Faster and more reliable connection when loading media discovery feeds.
- **Backdrop Blur Navbar**: Added dynamic backdrop blur transitions on navbar scroll for a sleek look.

---

## [1.8.0] - 2025-08-03

### Added
- **International & Local Release Dates**: Added dual release date tracking comparing international premieres with country-specific dates.

### Changed
- **Smooth Modal Routing**: Improved navigation when opening popup media and person modals.

### Fixed
- **Mobile Tooltip Responsiveness**: Enhanced tooltip responsiveness on mobile touchscreen interactions.

---

## [1.7.5] - 2025-05-06

### Added
- **Add to Calendar Reminders**: Schedule calendar reminders for upcoming film and episode premieres with one click.

### Changed
- **Optimized App Delivery**: Streamlined app delivery for faster releases and updates.
- **Unified Share Controls**: Unified mobile and desktop share button controls and sizing.

---

## [1.7.0] - 2025-04-07

### Added
- **User Disclaimer & Privacy**: Introduced user disclaimer modal dialog and privacy policy updates.
- **Seamless Account Connection**: Secure, seamless account connection for syncing your ratings and watchlist.

### Changed
- **Collection Tab Switcher**: Added film type tab switcher on user profile collection views.

---

## [1.6.5] - 2025-02-25

### Added
- **Built-In Media Streaming**: Integrated film streaming player with server selection and episode watch history.
- **Cast & Crew Photo Carousel**: Added image carousel modal for actor and crew photo exploration.
- **Multi-Director Support**: Enhanced film director component to support multiple directors.

---

## [1.6.2] - 2025-01-30

### Added
- **Dynamic Search Autocomplete**: Updated search input text dynamically when cycling through autocomplete results.

### Changed
- **Instant Profile Updates**: Real-time profile updates that automatically refresh your watchlist and collection counts.
- **Polished Collection Labels**: Polished wording and counter labels across all collections.

---

## [1.6.0] - 2025-01-28

### Added
- **Live Autocomplete Search**: Built search bar autocomplete dropdown fetching live movie and TV matches.
- **Keyboard Arrow Navigation**: Added full keyboard arrow navigation for dropdown suggestions.

### Changed
- **Fast Search Responsiveness**: Optimized search responsiveness and eliminated unnecessary network requests.

---

## [1.5.0] - 2025-01-13

### Added
- **Native Mobile Sharing**: One-tap native sharing to apps and messages on mobile devices.

### Changed
- **Smooth Loading Placeholders**: Implemented clean skeleton placeholders for person details and media preview dialogs.
- **Snappy Animations & Scrolling**: Smoother animations and snappier scrolling on all devices.

---

## [1.4.8] - 2024-11-08

### Added
- **Desktop Filter Sidebar**: Added toggleable filter sidebar menu for desktop search views.

### Changed
- **Clean Filter Reset**: Streamlined filter reset button behavior to cleanly reset input states.
- **Adaptive Image Resolution**: Optimized image resolution scaling for mobile and desktop viewports.

---

## [1.4.5] - 2024-07-01

### Added
- **Release Window Classification**: Added release date classification distinguishing theatrical, digital, and physical release windows.

### Changed
- **Parallel Feed Fetching**: Faster feed loading speeds across all movie and TV show sections.

### Fixed
- **Localized Release Dates**: Accurate localized release dates based on your country and region.

---

## [1.4.2] - 2024-04-13

### Added
- **Open Source Documentation**: Published open-source license documentation.

### Changed
- **Lightweight State Architecture**: Snappier app performance and reduced battery usage during extended browsing.

### Fixed
- **Modal Navigation Fixes**: Resolved navigation issues when closing person and media modal dialogs.

---

## [1.4.0] - 2024-03-24

### Added
- **TMDB Account Synchronization**: Connect your TMDB account to sync watchlists and favorite movies.
- **10-Star Rating System**: Rate movies and shows on a 1-to-10 star scale with average community scores.
- **Watchlist & Favorites**: Added personal Watchlist and Favorites collections with instant 1-click toggles.

---

## [1.3.0] - 2024-02-26

### Changed
- **Fast App Foundation**: Upgraded core application foundation for faster initial load times and smoother navigation across all pages.
- **Visual Placeholders**: Instant visual placeholders while media data is being fetched.
- **Refined Theme & Typography**: Updated base theme colors and typography for a cleaner, modern look.

---

## [1.2.0] - 2024-01-13

### Added
- **Interactive Hover Previews**: Interactive hover preview card displaying synopsis, rating, and trailer playback.
- **Premiere Countdown Timers**: Dynamic countdown timers for upcoming cinema releases.
- **Episode Keyboard Navigation**: Easy keyboard navigation support for TV series episodes.

---

## [1.1.8] - 2024-01-09

### Added
- **Unified Multi-Search**: Multi-search query matching movies, TV shows, and cast members simultaneously.
- **Rich Review Snippets**: Enhanced search engine snippets with aggregate ratings.
- **Grid Recommendations**: Added grid recommendation section with smooth auto loading.

---

## [1.1.5] - 2023-12-28

### Added
- **Network & Studio Filters**: Filter by TV broadcast networks, series status, and production studios.
- **Cast Filmography Explorer**: Cast and crew filmography explorer with comprehensive role-based credits.
- **Infinite Discovery Scroll**: Seamless infinite scroll on search and media discovery feeds.

### Changed
- **Search Discovery Indexing**: Enhanced search discovery indexing for movie and actor profiles.

---

## [1.1.4] - 2023-12-20

### Added
- **Movie Release Countdowns**: Added live countdown for upcoming movie releases.

### Changed
- **Dark Aesthetic Redesign**: Redesigned homepage, search page, and film detail layouts with polished dark aesthetics.
- **Filter Dropdown Navigation**: Smoother search filter dropdowns with keyboard navigation support.

---

## [1.1.2] - 2023-12-11

### Added
- **Header Search Bar**: Global search bar integrated directly into the navigation header.
- **Home Screen App Prompt**: Added web app installation prompt support for your home screen.

### Changed
- **Fast Detail Page Loading**: Media detail pages now load rich preview content even faster.

---

## [1.1.0] - 2023-10-19

### Added
- **Regional Streaming Availability**: Find where to stream, rent, or buy movies and TV shows in your country.
- **Smart Title Recommendations**: Recommendations carousel suggesting similar titles you might enjoy.
- **Comprehensive Studio & Cast Info**: Rich director, actor, and production studio information.

---

## [1.0.8] - 2023-09-02

### Added
- **TV Series & Season Switcher**: TV series explorer with multi-season switcher and episode overviews.

### Changed
- **Season State Indicators**: Clear visual indicators for selected TV series seasons.
- **Optimized Season Details**: Optimized season details for faster page display.

---

## [1.0.5] - 2023-08-25

### Added
- **Search Engine Optimization**: Enhanced search engine results and preview cards.
- **Accessibility & Keyboard Support**: Full screen reader accessibility and keyboard support across cards and navigation.

### Changed
- **Smooth Loading Placeholders**: Smooth placeholder animations across sliders, cards, and detail sections.

---

## [1.0.2] - 2023-08-09

### Added
- **Poster Rating Overlay**: Rating badge overlay directly on media card posters.
- **Streaming Platform Guides**: Where-to-watch streaming platforms section.

### Changed
- **Responsive Film Details**: Updated film details layout with responsive mobile viewport adjustments.

---

## [1.0.0] - 2023-07-01

### Added
- **Comprehensive Media Catalog**: Explore a rich catalog of movies and TV series with real-time ratings and synopses.
- **Trending Hero & Categories**: Trending hero carousel, category discovery rows, and dedicated media detail pages.
- **Official Trailers & Media**: Official YouTube trailer playback and responsive navigation.

---

## [0.1.0] - 2023-02-17

### Added
- **Technical Prototype**: Established project concept and technical architecture design for movie discovery.
- **Media Catalog Schemas**: Prototyped core data schemas for media catalogs, watch status, and rating models.
