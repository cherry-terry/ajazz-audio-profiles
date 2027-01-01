<div align="center">

![Social banner](screenshots/audio-profile-social-banner.jpg)

# 🎧 Audio Profiles

**Switch Windows speakers, headphones, microphones and whole audio setups from your Stream Dock. Turn volume on the knobs, mix programs, push to talk and let games pick their own profile.**

Made for the Ajazz AKP03E. Also for MiraBox, VSDinside and [Fifine AmpliGame D6](#which-devices-work), which use the same app. There are also versions for [Elgato Stream Deck](elgato) and, in beta, for [Ulanzi decks](ulanzi).

[![Download](https://img.shields.io/badge/⬇_Download-ZIP-2ecc71?style=for-the-badge)](https://github.com/cherry-terry/ajazz-audio-profiles/releases/latest)
[![Live demo](https://img.shields.io/badge/▶_Live_demo-deck.k10pixel.com-f3fe39?style=for-the-badge)](https://deck.k10pixel.com/?app=audio-profiles)
[![Downloads](https://img.shields.io/github/downloads/cherry-terry/ajazz-audio-profiles/total?style=for-the-badge&label=downloads&color=2ecc71)](https://github.com/cherry-terry/ajazz-audio-profiles/releases)
[![Report a problem](https://img.shields.io/badge/Report_a_problem-GitHub-ff6b5e?style=for-the-badge)](https://github.com/cherry-terry/ajazz-audio-profiles/issues/new)

![Device](https://img.shields.io/badge/device-Ajazz_AKP03E_%7C_any_Stream_Dock-3ddc84)
![Platform](https://img.shields.io/badge/platform-Windows_10%2F11-0078d4)
![No admin](https://img.shields.io/badge/admin_rights-not_needed-3ddc84)
[![Elgato](https://img.shields.io/badge/Elgato_Stream_Deck-supported-3ddc84)](elgato)
[![Ulanzi](https://img.shields.io/badge/Ulanzi-beta-f3fe39)](ulanzi)
![License](https://img.shields.io/github/license/cherry-terry/ajazz-audio-profiles)

<img src="screenshots/keys.png" alt="Audio Profiles keys" width="820">

</div>

---

## ✨ Features

- 🔊 **One tap to switch** the default speakers, headphones or microphone for every app.
- 🎚️ **Profiles**: an output, a microphone, an icon and an LED color in one key. Flip between two setups (say, *Gaming* and *Desktop*) with a single tap.
- 💡 **LEDs follow the real Windows state**: change devices in the tray or in a game and the keys update on their own.
- 🔇 **Mic mute** with a hold, shown as a red crossed-out mic or a red badge on the profile key.
- 🔌 **Devices are remembered** by ID and by name, so a headset in a different USB port is still found.
- 🎛️ **Volume on the knobs**: output and microphone, a program, or a program picker. Press a knob to mute.
- 🗣️ **Push to talk** for Discord (sends F13 or another key) or for the Windows mic itself.
- 🎮 **Auto profile**: a game starts, its profile turns on. The game closes, your devices come back.
- 🎯 **Focus mode**: one program (Discord by default) stays loud, everything else is turned down to 20%.
- 📈 **Mic level** meter and a **Previous profile** key.
- 🪶 **Nothing to install**: no admin rights, no account. The bundled helper starts and stops with the plugin.

## Which devices work

| Device | Knobs | Status |
|---|---|---|
| Ajazz AKP03E | 3 | Tested |
| Other Ajazz, MiraBox and VSDinside devices with the Stream Dock app | depends on the model | Should work, not tested |
| Fifine AmpliGame D6 with the fifine Control Deck app | none | Should work, not tested |
| Elgato Stream Deck | only Stream Deck + | [Works](elgato), tested with Stream Deck Mobile |
| Ulanzi D200, D200H, D200X, Dial | only D200X and Dial | [Beta](ulanzi), not tested on a device |

### No knobs on your device?

Switching devices and profiles, push to talk and the rest work from keys. **Changing the volume needs a knob**:

| What you want | With a knob | With keys only |
|---|---|---|
| Change the volume of a device or a program | Turn **Volume** or **App Volume** | Not available |
| Mute it | Press | Tap the same action on a key |
| See the volume | On a key with the same action | On a key with the same action |
| Choose a program | Turn **App Switcher** | Tap **App Switcher** to go to the next one, hold to mute it |

## 📦 Installation

### Ajazz, MiraBox, VSDinside and Fifine

> [!IMPORTANT]
> Quit Stream Dock completely, including the tray icon, before copying files.

1. Copy the `com.diy.audioprofiles.sdPlugin` folder to
   `%APPDATA%\HotSpot\StreamDock\plugins\`
2. Start Stream Dock.
3. Drag actions from the **Audio Profiles** category onto your keys.

On a Fifine D6 the app is called **fifine Control Deck** (3.10.188 or newer). The folder and the steps are the same.

### Elgato Stream Deck

1. Download [com.diy.audioprofiles.streamDeckPlugin](https://github.com/cherry-terry/ajazz-audio-profiles/releases/latest/download/com.diy.audioprofiles.streamDeckPlugin).
2. Double-click the file and confirm the installation in the Stream Deck app.
3. Drag actions from the **Audio Profiles** category onto your keys, or onto the dials of a Stream Deck +.

Needs Windows and the Stream Deck app 7.1 or newer. If something does not work, please [open an issue](https://github.com/cherry-terry/ajazz-audio-profiles/issues/new).

**Stream Deck +** shows every dial on the touch strip. Turn a dial to change the volume or choose a program. Press it, or tap the strip, to mute.

<img src="screenshots/elgato-touch-strip.png" alt="Touch strip of Stream Deck +: headphones volume, Spotify, Discord and a muted microphone" width="820">

### Ulanzi (beta)

1. Download [AudioProfiles-Ulanzi-beta.zip](https://github.com/cherry-terry/ajazz-audio-profiles/releases/latest/download/AudioProfiles-Ulanzi-beta.zip) and unpack it.
2. Quit Ulanzi Studio completely.
3. Copy the `com.ulanzi.diyaudioprofiles.ulanziPlugin` folder to
   `%APPDATA%\Ulanzi\UlanziDeck\Plugins\`
4. Start Ulanzi Studio and drag actions from the **Audio Profiles** category onto your keys or dials.

Needs Windows 10 or 11 and Ulanzi Studio. Tested on a simulated Ulanzi Studio only: if something does not work, please [open an issue](https://github.com/cherry-terry/ajazz-audio-profiles/issues/new) and name your model.

## 🎛️ Actions

| Action | Tap | Hold (0.5 s) | LED lights when |
|---|---|---|---|
| **Sound Output** | Make the device the default | Same as tap | It is the default output |
| **Microphone** | Make the mic the default | Mute / unmute it | It is the default mic. Red and crossed out when muted |
| **Toggle Profiles** | Switch between profile 1 and 2 | Mute / unmute the current mic | Shows the active profile's icon and color. Red corner badge = mic muted |
| **Profile** | Activate the profile | Same as tap | Its output and mic are both the defaults |
| **Mic Mute** | Mute / unmute the default mic | — | The mic is live. Red when muted |
| **Volume** 🔘 | Mute / unmute | Same as tap | Shows the volume of the default output or mic |
| **App Volume** 🔘 | Mute / unmute the program | Same as tap | Shows the program's volume. *SILENT* when it is closed or quiet |
| **App Switcher** 🔘 | Next program | Mute / unmute it | Dots show which program is chosen. App Volume keys set to *Follow App Switcher* show and change it |
| **Push to Talk** | Talk while held | — | Lights while you talk |
| **Auto Profile** | Turn automatic switching on / off | Same as tap | Shows the running game and its profile |
| **Mic Level** | Mute / unmute the default mic | — | 12-segment live level |
| **Previous Profile** | Go back to the previous output and mic | Same as tap | Shows what you will go back to |
| **Focus Mode** | Turn on / off | Same as tap | Lights while on |

🔘 also works on a **knob**: turn to change the volume, press to mute. On App Switcher, turning picks the program and pressing mutes it. Put the same action on a key next to it to see the level.

Every action except Toggle Profiles, Push to Talk, App Switcher and Mic Level works inside Multi Actions.

![GIF](how_it%20_works_gif.gif)

### Key states

| Looks like | Meaning |
|---|---|
| Colored glowing LED | The device or profile is active |
| Dim LED | Not active right now, tap to switch |
| Red LED, crossed-out mic | Microphone muted |
| Grey icon, **OFFLINE** | Device unplugged or disabled in Windows sound settings |
| **SET UP** | The key has no device chosen yet, open its settings |
| Big number with a bar | Volume of a device or program. The bar glows while a knob turns |
| Dots under a program | App Switcher: which program the knob controls now |
| **SILENT** | The program is closed or quiet (Chrome and Discord close their sound when nothing plays). The key comes alive when it plays something |
| Round arrow in the corner | Previous Profile: where a tap takes you back |

## 🎚️ Profiles

<img src="screenshots/settings.png" alt="Settings" width="820">

Open a **Toggle Profiles** or **Profile** key and press **Manage profiles**. Each profile has:

| Setting | |
|---|---|
| Name | Shown on the key if *Show name on key* is on |
| Sound output | Speakers or headphones to make default |
| Microphone | A specific mic, or *Keep current microphone* |
| Icon | Headset, headphones, speaker, monitor, mic and more |
| LED color | 8 presets or a custom color |

Profiles are saved in Stream Dock, with a backup in `%USERPROFILE%\.audioprofiles-streamdock.json`.

## 🕹️ Knobs, programs and games

<img src="screenshots/settings-new.png" alt="Settings of the new actions" width="820">

Open a key's settings to choose what it controls.

### Program icons

App Volume and App Switcher show the program's own icon, read from its `.exe` on your PC. No logos ship with the plugin. Pick a program that is playing sound, or choose its `.exe` file in the key settings. Until an icon is found, the key shows the first letter.

### Push to talk in Discord

Leave the key on **F13** (no keyboard has it, so nothing else reacts). In Discord open **User Settings → Voice & Video**, set **Input Mode** to **Push to Talk**, click the shortcut box and press the Stream Dock key.

### Auto profile

Open an **Auto Profile** key, pick a game (a running program or its `.exe`) and a profile, then **Add game**. When that game is running, its profile is switched on. When it closes, the output and mic you had before come back.

## ⚙️ How it works

`bin\apmhelper.exe` uses the standard Windows audio APIs, the same approach as EarTrumpet and SoundSwitch. Windows notifies it of device changes, and it checks volume and mute every 0.4 seconds. Program volumes, the mic level and the list of running programs are read only while a key that needs them is on screen.

While a **Mic Level** key is on screen, Windows shows the microphone as in use: the helper has to open the mic to read its level.

<details>
<summary><b>Building the helper</b></summary>

Source: `source/apmhelper.cpp`

```bash
x86_64-w64-mingw32-g++ -O2 -std=c++17 apmhelper.cpp -o apmhelper.exe -lole32 -luuid -lgdi32 -luser32 -lversion -static -static-libgcc -static-libstdc++ -s
```

GitHub builds it too: every push that changes `source/apmhelper.cpp` runs **Actions → Build audio helper**, and the run page has `apmhelper.exe` to download.

</details>

## 🛠️ Troubleshooting

Something does not work, or you have an idea? [Write to me on GitHub](https://github.com/cherry-terry/ajazz-audio-profiles/issues/new): name your device, the plugin version and what happened.

| Problem | Fix |
|---|---|
| Keys show `…` | The helper didn't start. Your antivirus may have blocked `apmhelper.exe`: add the plugin folder to its exclusions. |
| New keys show `…` or never change after updating | `bin\apmhelper.exe` is still the 1.0 build. Replace it with the one built from `source/apmhelper.cpp` (see *Building the helper*). |
| Discord ignores Push to Talk | Set the shortcut in Discord by pressing the Stream Dock key, not by typing F13. |
| **OFFLINE** on a key | The device is unplugged or disabled in Windows sound settings. |

Plugin log: `com.diy.audioprofiles.sdPlugin\plugin\log\plugin.log`

## 🌐 More plugins

More free, open-source plugins for the same devices:

| Plugin | What it does |
|---|---|
| 📈 [**Metrics**](https://github.com/cherry-terry/ajazz-system-metrics) | CPU, RAM, GPU, disk, network, battery and FPS, live on your keys |
| 🎥 [**OBS Deck**](https://github.com/cherry-terry/obs-deck-v1.0.0) | Control OBS Studio: scenes, recording, streaming and sound |
| 🎺 [**Soundboard**](https://github.com/cherry-terry/ajazz-soundboard) | Play short sounds into your microphone while you talk |
| 🍅 [**Pomodoro**](https://github.com/cherry-terry/ajazz-pomodoro) | Focus timer: work, take a break, repeat |
| 🚛 [**ETS2 Dash**](https://github.com/cherry-terry/ajazz-ets2-dash) | Live telemetry and truck controls for Euro Truck Simulator 2 and American Truck Simulator |
| 💬 [**Slack Keys**](https://github.com/cherry-terry/ajazz-slack-keys) | Unread Slack messages, people, channels, your status and a notification pause |
| 🎵 [**Now Playing**](https://github.com/cherry-terry/ajazz-now-playing) | Control your music player: cover, track, volume and VU meter |
| 📅 [**Meeting Deck**](https://github.com/cherry-terry/ajazz-meeting-deck) | Google Meet, Zoom and Teams: next meeting, one-tap join, mic, camera and hand |
| 🎨 [**Icon Packs**](https://github.com/cherry-terry/ajazz-icon-packs) | 111 app icons for your keys in three styles, PNG and SVG |

Try them in the browser at [deck.k10pixel.com](https://deck.k10pixel.com/).

## 📄 License

[MIT](LICENSE). Not affiliated with Ajazz.
