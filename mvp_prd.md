To create the MVP for Starlight’s local music file playback engine, focus squarely on file system ingestion, metadata display, and robust, Spotify/iTunes-style audio controls—before adding tags, filtering, or cloud sync. Here’s a structured PRD draft for this core module, grounded in current best practices and React Native/desktop tech:

### MVP Music Playback Engine: PRD

#### Objective
Build a local file music player for macOS (and optionally Windows) that scans a directory for MP3 files, imports track metadata, displays a scrollable library, and supports gapless, reliable playback with familiar play/pause/skip UI[1][2][3][4].

***

### Functional Requirements

#### 1. Local File Library Ingestion
- User selects one or more directories to scan for files (.mp3 required; .wav/.flac next up).
- App recursively walks directory, parsing metadata (title, artist, album, duration; album art if present) using a background thread to avoid UI stalls.
- List of discovered tracks persists on device (SQLite or Realm)[1][3].
- Refresh/rescan option to pick up new files.

#### 2. Library Browsing UI
- Infinite-scroll/virtualized list for smooth navigation of large libraries (tested >10,000 tracks).
- Each item shows song title, artist, duration, album art (if available).
- Indicator for currently playing track.

#### 3. Playback Engine
- Play/pause/skip controls (UI + keyboard shortcuts/media keys if feasible)[2][3].
- Seek/scrub bar on main player (track timeline).
- Robust gapless playback—playing one song immediately starts the next, with no delay[2][4].
- Accurate duration/progress updates; support for jumping to a position in track.
- Repeat/shuffle buttons are optional stretch goals.

#### 4. File Management Basics
- User may remove files or rescan library via UI.
- Minimal error handling: prevent accidental playback errors or crashes on corrupt/missing files.

***

### Technical Stack
- React Native desktop (Mac+Win), TypeScript.
- react-native-track-player for audio playback[2][3][4].
- react-native-sqlite-storage or Realm for metadata storage.
- Background indexing handled off JS thread.

***

### Performance & Quality Goals
- Library loads to first paint in <200 ms on cold start (pre-indexed).
- No jank or lag scrolling/tested on 10,000+ tracks.
- Playback starts in <100 ms after pressing play.
- No playback interruption on UI interaction[1][3].

***

### Out of Scope (For This MVP)
- Tagging/filtering engine.
- Spotify or cloud sync.
- Custom theming and non-essential UI animations.

***

### Stretch Goals (If Core Complete)
- File drag-and-drop import.
- Album/artist sorting/grouping.
- Configurable keyboard/media key support.

***

### Non-Functional Requirements
- Ship as standalone Mac .app; Windows build if time allows.
- Clean, minimal, non-distracting UI; test with keyboard and screen readers.

***

This PRD enables rapid iteration—delivering the essential playback engine as a real desktop iTunes/Spotify alternative for local files[1][2][3][4].

Sources
[1] Create a Music Player using React-Native https://www.geeksforgeeks.org/reactjs/create-a-music-player-using-react-native/
[2] React Native Track Player Complete Tutorial https://www.scaler.com/topics/react-native-track-player/
[3] React Native track player: A complete guide https://blog.logrocket.com/react-native-track-player-complete-guide/
[4] Playing Audio in React Native with react-native-track-player https://addjam.com/blog/2025-04-04/playing-audio-in-react-native/
[5] How to Build an MVP for a Music App – A Quick Guide https://www.jploft.com/blog/build-an-mvp-for-a-music-app
[6] mpv.io https://mpv.io
[7] What Is an MVP App? A Guide to Building Successful ... https://www.netsolutions.com/hub/minimum-viable-product/app/
[8] When Wouldn't You Want a Fast MVP? https://www.linkedin.com/pulse/when-wouldnt-you-want-fastmvp-debbie-levitt-mba-h1pae
[9] Building an MVP - Minimum Viable Product https://www.ncntechnology.com/building-an-mvp-minimum-viable-product/
[10] How to Build an MVP App? A Complete Guide https://www.nimbleappgenie.com/blogs/how-to-build-an-mvp-app/
[11] React Native Track Player https://rntp.dev
[12] 🎵 Build a Custom Music Player in React Native with ... https://dev.to/amitkumar13/building-a-custom-music-player-in-react-native-with-react-native-track-player-8gb
[13] mpv-player/mpv: 🎥 Command line media player https://github.com/mpv-player/mpv
[14] Build a Music Player app with React Native, Expo ... https://www.youtube.com/watch?v=9CElrkFwiBU
[15] React Native Track Player Setup and Play A Single Song ... https://www.youtube.com/watch?v=WA72RImGXEo
[16] 19 Music App Features That Will Definitely Impress the Users https://devabit.com/blog/music-app-features/
[17] Issue #2443 · doublesymmetry/react-native-track-player https://github.com/doublesymmetry/react-native-track-player/issues/2443
[18] How can I install MPV on Windows and where do I keep my ... https://www.reddit.com/r/mpv/comments/irx6tm/how_can_i_install_mpv_on_windows_and_where_do_i/
[19] How to Build an Audio Player in React Native https://jscrambler.com/blog/how-to-build-an-audio-player-in-react-native
[20] How to Build a Minimal Viable Product (MVP) https://www.digitalocean.com/resources/articles/minimum-viable-product

