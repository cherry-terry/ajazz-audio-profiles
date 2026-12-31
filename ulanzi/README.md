# Audio Profiles for Ulanzi decks (beta)

**Not tested on a real Ulanzi deck yet.** It was tested on a simulated Ulanzi Studio only. If something does not work, please [open an issue](https://github.com/cherry-terry/ajazz-audio-profiles/issues/new) and name your model.

## Install

1. Download [AudioProfiles-Ulanzi-beta.zip](https://github.com/cherry-terry/ajazz-audio-profiles/releases/latest/download/AudioProfiles-Ulanzi-beta.zip) and unpack it.
2. Quit Ulanzi Studio completely.
3. Copy the `com.ulanzi.diyaudioprofiles.ulanziPlugin` folder to
   `%APPDATA%\Ulanzi\UlanziDeck\Plugins\`
4. Start Ulanzi Studio and drag actions from the **Audio Profiles** category onto your keys or dials.

Needs Windows 10 or 11 and Ulanzi Studio. Made for the D200, D200H, D200X and Dial.

## Notes

- Volume, App Volume and App Switcher also work on the dials of the D200X and Dial: turn to change, press to mute. Without a dial the volume cannot be changed, only muted.
- Profiles and auto profile rules are kept in `.audioprofiles-ulanzi.json` in your user folder, apart from the Stream Dock version.
- `com.ulanzi.diyaudioprofiles.ulanziPlugin` is the source of the same plugin.
