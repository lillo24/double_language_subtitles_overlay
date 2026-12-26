# Double Language Subtitles Overlay

Local-first personal experiment. No accounts, server, or uploads.

## Run
Open player.html in Chrome, or load this repository folder as an unpacked extension from chrome://extensions (Developer mode → Load unpacked). Click its toolbar icon. Select a compatible MP4/WebM video and two UTF-8 SRT/VTT files. Each track has independent timing offsets; positive delay displays it later. Fullscreen applies to the whole stage.

Manual matching mode: click a token in each language to create a colored group. Link additional tokens to an existing group to extend it. Matching pauses playback. Groups are in memory for the session, keyed by displayed sentence pair; replacing a subtitle file clears them. Normal mode hides all markings. This is manual, not automatic translation.

## References and direction
- https://github.com/asbplayer/asbplayer — multiple tracks and browser playback architecture (AGPL).
- https://github.com/mkpoli/word-order — token equivalence groups and alignment visualization (MIT).
- https://github.com/cisnlp/simalign — candidate local automatic word matching.
- https://github.com/lillo24/AI-live-transcript-and-translator — original blurred overlay design.

The implementation is independently written; no third-party source files are vendored. Next: automatic contextual phrase matching, persistent alignment cache, and active-tab website injection. Website compatibility and semantic alignment are not implemented yet. Supported video codecs depend on Chrome. Run parser tests with node test-subtitles.js.
