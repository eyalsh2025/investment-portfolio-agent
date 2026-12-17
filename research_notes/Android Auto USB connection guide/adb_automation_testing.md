# ADB and Automation Tooling for Testing and Debugging Android Auto Connections (as of Dec 2026)

## 1. Google Desktop Head Unit (DHU): install, connect, configure, script, CI

### Takeaway
The DHU is Google's official emulator of an Android Auto head unit for Windows, macOS and Linux. You install it from Android Studio's SDK Manager. It connects to the phone either over USB using AOA (`--usb`, recommended for DHU 2.x) or through an ADB tunnel (`adb forward tcp:5277 tcp:5277` plus the phone's "Start head unit server"). It takes a `.ini` config file, has a `--headless` flag, and reads console commands from stdin, so you can script it in CI with `./desktop-head-unit < script.txt`.

### Cited Findings
**Install**
- Requirements: a phone running Android 9 (API 28) or higher with developer mode enabled, your app installed, and the latest Android Auto app (`com.google.android.projection.gearhead`). On Android 10 and higher you must sign in to the Play Store and update Android Auto before you run the DHU for the first time. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- In Android Studio, open SDK Manager, go to SDK Tools and install "Android Auto Desktop Head Unit Emulator". It installs to `SDK_LOCATION/extras/google/auto/`. On Linux and macOS, run `chmod +x ./desktop-head-unit`. The bundled `libusb` library must stay in the same directory as the binary. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- Linux needs GLIBC 2.32 or later for DHU 2.x (check with `ldd --version`), plus `sudo apt-get install libc++1 libc++abi1`. Pre-release DHU builds come through the Android Studio preview or beta channel. DHU 2.1, which adds cluster display emulation, was on the beta channel when the docs were fetched. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)

**Enable Android Auto developer mode** (this is separate from Android Developer Options and has no password)
- Path on Android 10 and higher: Settings > Apps > See all apps > Android Auto > Advanced > Additional settings in the app. Then go to About > Version, tap "Version and permission info" 10 times, and confirm "Allow development settings?". The developer options then appear in the overflow (three-dot) menu. — [Android for Cars testing](https://developer.android.com/training/cars/testing)
- The "Unknown sources" developer option lets sideloaded media, messaging and parked apps run. It does not apply to apps built with the Car App Library. For real-car testing, Google says to distribute through Internal App Sharing or an Internal Test Track. — [Android for Cars testing](https://developer.android.com/training/cars/testing)

**Connection method A: USB accessory mode (AOA)**
- `./desktop-head-unit --usb` connects to the first compatible USB device. To pick one device, use `./desktop-head-unit --usb=[DEVICE_ID]`. On Windows you may need the WinUSB driver, and this can interfere with ADB. If the DHU can't find the phone, run `adb kill-server` first. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)

**Connection method B: ADB tunnelling**
- Steps:
  1. In the Android Auto overflow menu, choose "Start head unit server". A foreground notification confirms it is running.
  2. Under "Previously connected cars", make sure "Add new cars to Android Auto" is on.
  3. Connect the phone by USB and unlock it.
  4. Run `adb forward tcp:5277 tcp:5277`.
  5. Run `./desktop-head-unit` (on Windows, `desktop-head-unit.exe`) from `SDK_LOCATION/extras/google/auto`.

  The first time, accept the terms and permissions on the phone. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)

**CLI flags**
- `-c/--config=FILE` loads a config file. You can repeat it, and later files override earlier ones, for example `-c landscape.ini -c cluster.ini`.
- `-i/--input=touch|rotary|hybrid` sets the input mode.
- `-a/--adb=[host:]port` sets the ADB tunnel port (default 5277), for example `--adb=5999`.
- `--usb=DEVICE_ID` selects the AOA transport.
- `-h/--headless` runs with no UI.
- `-t` keeps the window on top.
- `-v` prints the version.
- `-l` prints licences.

  Source: [DHU docs](https://developer.android.com/training/cars/testing/dhu)

**Console commands** (typed into the DHU terminal; you can chain them with `;`)
- System: `help`, `quit`/`exit`, `sleep [seconds]`, `screenshot file.png`, `keycode <name>`. The docs say `sleep` exists for scripting with `./desktop-head-unit < script.txt`, for example in CI. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- Input: `tap x y`, `dpad up|down|left|right|ur|dl|ul|dr`, `dpad soft left|right`, `dpad click`, `dpad back`, `dpad rotate left|right`, `dpad flick left|right`. Keycodes: `home`, `back`, `call`, `endcall`, `search`, `media_play_pause`, `media_play`, `media_pause`, `media_next`, `media_previous`, `media`, `navigation`, `tel`. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- Mic:
  - `mic begin` (key M) listens on the computer microphone.
  - `mic play file.wav` sends a recording.
  - `mic repeat` replays the last recording.
  - `mic reject on|off` rejects or allows mic requests.

  Prerecorded WAVs are in `extras/google/auto/voice/`, for example `navhome.wav`, `navwork.wav`, `navsoh.wav`, `navgoogle.wav`, `exitnav.wav`, `howlong.wav`, `showtraffic.wav`, `showalternateroute.wav`, `pause.wav` and `nextturn.wav`. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- Day/night: `day` (Shift+N), `night` (Ctrl+N), `daynight`/`nightday` (N toggles). — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- Focus: `focus video|audio|nav on|off|toggle`. Turning video focus off simulates the head unit hiding Android Auto. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- Driving restrictions: `restrict none` (U) and `restrict all` (Shift+U). — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- Sensors (each must be enabled in the `[sensors]` section of the ini): `fuel`, `range`, `lowfuel`, `accel`, `compass`, `gyro`, `location lat long [acc] [alt] [speed] [bearing]`, `odometer`, `speed`, `tollcard insert|remove`, `gps_satellite`, `parking_brake`, `gear` (0 = neutral, 100 = drive, 101 = park, 102 = reverse). — [DHU docs](https://developer.android.com/training/cars/testing/dhu)

**Config (.ini)**
- The default file is `~/.android/headunit.ini`. Sample configs are in `extras/google/auto/config/`.
- Sample `[general]` section: `touch=true`, `touchpad=false`, `controller=false`, `instrumentcluster=false`, `resolution=800x480`, `dpi=160`, `framerate=30`, `fueltypes=unleaded,electric,hydrogen`, `evconnectors=supercharger`.
- Resolutions are limited to 800x480, 1280x720 and 1920x1080. Use `marginwidth`/`marginheight`/`margins` to letterbox other aspect ratios, and `contentinsets` and `cropmargins` for insets.
- Other keys: `inputmode`, `touchpadnavigation`, `instrumentcluster`/`navcluster`/`phonecluster`, `playbackstatus`, `driverposition`, `[display:cluster]` with `displaytype=cluster`.
- `[sensors]` keys: `location`, `fuel`, `speed`, `night_mode`, `driving_status`, `gear`, `parking_brake` and others.

  Source: [DHU docs](https://developer.android.com/training/cars/testing/dhu)

**Troubleshooting**
- The official fix for a blank DHU screen on first connection is: close the DHU, stop and restart the head unit server, start the DHU again, and grant any permissions the phone asks for. For Car App Library errors, filter logcat with `package:mine`, then search for `CarApp` to find host-side template validation errors. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- One automation-tool bug report describes a stuck handshake. The DHU printed `connected.` but never `Phone reported protocol version`, and `ss -ltn` showed one connection stuck in the backlog on port 5277. Restarting the head unit server fixed it. A later drop after TLS logged `CAR.SERVICE: Critical error 3 detail: 52 msg: io error` and `Car connection state changed: CONNECTING->DISCONNECTING`, and the DHU printed `Failed to read from transport - disconnect. Exiting...`. The reporter proposed a CI health check: wait a bounded time for the handshake, restart the server once, then fail with the DHU and `CAR.*` log excerpts. — [kaeawc/simee issue #2337](https://github.com/kaeawc/simee/issues/2337)

### Inferences
- A sample CI script `dhu_smoke.txt`, built only from documented commands:

  ```
  sleep 10; screenshot home.png; day; sleep 2; night; sleep 2; screenshot night.png
  keycode navigation; sleep 3; mic play voice/navhome.wav; sleep 8; screenshot nav.png
  restrict all; sleep 2; screenshot driving.png; restrict none; quit
  ```

  Run it with `adb forward tcp:5277 tcp:5277 && ./desktop-head-unit --headless -c ci.ini < dhu_smoke.txt`. Collect the PNG screenshots plus `adb logcat` as pipeline artifacts.
- The ADB tunnel is the better choice for CI. It keeps adb on the same cable and avoids the WinUSB/AOA conflict on Windows build agents. AOA (`--usb`) is closer to a real car's wired behaviour.
- Starting the head unit server needs a UI tap in Android Auto's overflow menu. The docs list no adb/intent shortcut for it, so in CI you would probably automate that tap with UI Automator or uiautomator2.

### Gaps
- I found no official adb intent or command to start the head unit server headlessly.
- The docs don't document DHU exit codes or a machine-readable output format.
- I didn't confirm the exact current DHU version number as of Dec 2026. The docs mention 2.x and 2.1 beta.

## 2. ADB commands to diagnose Android Auto USB connections

### Takeaway
Android Auto runs in the `com.google.android.projection.gearhead` package. Its logcat tags use the `CAR.*` prefix (for example `CAR.SERVICE`) and the `GH.*` prefix. Capture full logcat or a bugreport around the connection attempt, then filter on those prefixes, on the gearhead PID, and on USB/accessory messages.

### Cited Findings
- Android Auto's package name is `com.google.android.projection.gearhead`. — [Play Store listing linked from DHU docs](https://developer.android.com/training/cars/testing/dhu)
- `CAR.SERVICE` lines such as `Critical error 3 detail: 52 msg: io error` and `Car connection state changed: CONNECTING->DISCONNECTING` show up when a connection drops. — [simee #2337](https://github.com/kaeawc/simee/issues/2337)
- Community head-unit projects report "Failed to register vehicle with CDM" from the gearhead car process when a CompanionDeviceManager feature is missing. They also report a SecurityException because the `SYSTEM_AUTOMOTIVE_PROJECTION` role isn't held, which causes crashes on custom or tablet head units. — [wsa-next #33](https://github.com/wesmar/wsa-next/issues/33); [open-headunit #1408](https://github.com/andreknieriem/open-headunit/issues/1408)
- Community reports say a phone left in "Charging only" USB mode, or showing "Use USB for File Transfer" with no Android Auto setup appearing, is a common sign that the accessory switch never happened. — [GrapheneOS forum](https://discuss.grapheneos.org/d/15586-android-auto-working-but-are-these-expected-limitations); [LineageOS issue](https://gitlab.com/LineageOS/issues/android/-/issues/5172) (anecdotal)
- Google's consumer guide covers capturing an Android Auto bug report and warns not to unplug USB or drop the wireless connection while the report is being captured. — [Submit a bug report for Android Auto](https://support.google.com/androidauto/answer/15203775?hl=en)
- Screen capture: `adb exec-out screencap -p > screen.png`, and `adb shell screenrecord --bit-rate 6000000 /sdcard/demo.mp4`. To collect adb host-side logs, set `ADB_TRACE=all`, restart the server, and look up `log_absolute_path` in `adb server-status`. — [adb docs](https://developer.android.com/tools/adb)

### Inferences
These commands come from standard adb and Android shell usage. I didn't check each one against a source in this pass, so verify them on the target device.

- `adb logcat -v threadtime -b all > aa.log`, then `grep -E " (CAR|GH)\.|gearhead|UsbDeviceManager|UsbService|accessory" aa.log`.
- `adb logcat --pid=$(adb shell pidof -s com.google.android.projection.gearhead)`. This shows only the main process. Android Auto runs several processes (`:car`, `:projection`), so `pidof` without `-s` lists all of them.
- `adb shell dumpsys usb` shows the current USB functions (mtp, ptp, accessory, adb) and accessory state. `adb shell getprop sys.usb.config` and `getprop sys.usb.state` show the functions in use.
- `adb shell dumpsys package com.google.android.projection.gearhead | grep versionName` shows the Android Auto version. `adb shell dumpsys activity services com.google.android.projection.gearhead` shows running services, including the head unit server.
- `adb bugreport aa_bugreport.zip` captures a full bugreport.
- `adb shell pm clear com.google.android.projection.gearhead` resets Android Auto state. Be careful: this wipes developer mode and the list of paired cars.

### Gaps
- Google publishes no official list of Android Auto logcat tags. The `CAR.*` and `GH.*` prefixes come from community logs, so expect them to change between Android Auto versions.
- I couldn't read the GrapheneOS logcat thread because the page didn't load.

## 3. Wired Android Auto at the protocol level (AOA, VID/PID, observing on Linux)

### Takeaway
A wired Android Auto head unit acts as the USB host. It switches the phone into Android Open Accessory mode with vendor control requests 51, 52 and 53. The phone then re-enumerates as Google VID 0x18D1 with PID 0x2D00 (accessory only) or 0x2D01 (accessory plus ADB). The Android Auto protocol then runs over the bulk endpoints, encrypted with TLS. You can observe this on Linux with `lsusb`, `dmesg` and usbmon/Wireshark.

### Cited Findings
- AOA handshake, all on endpoint 0:
  - Request 51 (GET_PROTOCOL, IN, vendor) returns a 16-bit version. A non-zero value means AOA is supported.
  - Request 52 (SEND_STRING, OUT, vendor) sends string indices 0 = manufacturer, 1 = model, 2 = description, 3 = version, 4 = URI and 5 = serial. Each string is zero-terminated UTF-8, at most 256 bytes.
  - Request 53 (START, OUT, vendor) switches the phone to accessory mode. The phone re-enumerates.
  - The host then sends SET_CONFIGURATION (0x09) with value 1 and uses the first bulk IN and OUT endpoints.

  Source: [AOA 1.0](https://source.android.com/docs/core/interaction/accessories/aoa)
- PID 0x2D00 means accessory mode with one interface (two bulk endpoints). PID 0x2D01 means accessory plus ADB: a second interface is for ADB, and the phone only exposes it if USB debugging is on. Before the switch, the phone reports the manufacturer's own VID/PID. AOA and MTP can't run at the same time. If the accessory leaves out the version string, Android 10 and lower may reboot. — [AOA 1.0](https://source.android.com/docs/core/interaction/accessories/aoa)
- AOAv2 adds PIDs 0x2D02 to 0x2D05 for audio and audio plus ADB combinations. A phone that supports AOAv2 returns protocol version 2. — [AOA 2.0](https://source.android.com/devices/accessories/aoa2)
- Open-source head units: `aasdk` is a C++ library that implements AOAP, USB and TCP transport, USB hotplug, the Android Auto protocol, SSL and audio channels. `openauto` is a Qt head unit built on it, aimed at Raspberry Pi. Community sources describe the original f1xpl repos as frozen since 2018 and maintained only in forks. Google doesn't publish the Android Auto protocol; it has been reverse-engineered. — [f1xpl/aasdk](https://www.github.com/f1xpl/aasdk); [f1xpl/openauto](https://github.com/f1xpl/openauto); [openauto-pro-community](https://github.com/mrmees/openauto-pro-community); [rujma/aasdk fork](https://github.com/rujma/aasdk)
- Capturing USB traffic on Linux:
  1. Run `sudo modprobe usbmon`.
  2. Capture on `usbmonX`, where X is the bus number from `lsusb` (for example, Bus 003 is `usbmon3`). `usbmon0` captures all buses.
  3. Grant access with `sudo setfacl -m u:${USER}:r /dev/usbmon*` or a udev rule (group `usbmon`), then run `udevadm trigger --subsystem-match=usbmon`.

  Source: [Wireshark USB capture wiki](https://wiki.wireshark.org/CaptureSetup/USB)

### Inferences
- Observation recipe:
  1. Run `lsusb` before plugging in. The phone shows its own VID:PID, for example a Pixel in MTP mode.
  2. Start the AOA host (DHU `--usb` or aasdk).
  3. Run `dmesg -w`. You should see a disconnect followed by a new device `idVendor=18d1, idProduct=2d00` or `2d01`.
  4. Run `lsusb -d 18d1:` to confirm.
  5. In Wireshark on `usbmonN`, filter `usb.setup.bRequest in {51 52 53}` to see the handshake.

  The payload on the bulk endpoints is TLS-encrypted, so you can see framing and timing but not the content.
- If you see PID 2D01, USB debugging was on during the switch. That ADB interface belongs to the head unit (the USB host), not your PC.

### Gaps
- I didn't fetch the current Android Auto wire-protocol details (message framing, channel IDs, the version-exchange handshake) from a primary source. Read the aasdk source for these.

## 4. Can ADB and Android Auto run over the same USB cable at once?

### Takeaway
No, not for a real car or AOA head unit. In a wired Android Auto session the car is the USB host, so your PC can't reach the phone's adbd over that cable. For phone-side debugging during a real-car session, use wireless debugging (Android 11 and higher) or `adb tcpip 5555`. With the DHU, use the ADB tunnel mode, which runs Android Auto on top of the ADB link.

### Cited Findings
- On Windows, the DHU's AOA mode "might interfere with the ADB connection". The docs suggest running `adb kill-server`, or using the ADB-tunnel method, where Android Auto traffic travels over `adb forward tcp:5277`. — [DHU docs](https://developer.android.com/training/cars/testing/dhu)
- PID 0x2D01 exposes an ADB interface alongside the accessory interface. The accessory (head unit) should use it only if it passes ADB through. — [AOA 1.0](https://source.android.com/docs/core/interaction/accessories/aoa)
- Wireless debugging needs Android 11 (API 30) or higher. Enable it in Developer options, choose "Pair using pairing code", then run `adb pair ip:port`. After pairing, the device auto-connects over mDNS. Check mDNS with `adb mdns track-services --proto-text`. If discovery fails, set `ADB_MDNS=1` and `ADB_MDNS_OPENSCREEN=0`, then restart the adb server. ADB Wi-Fi 2.0 (`mdns_service_version: "2.0"`) needs Android 17 or higher. — [adb docs](https://developer.android.com/tools/adb)
- Legacy method (the only option on Android 10 and lower): connect by USB, run `adb tcpip 5555`, unplug, run `adb connect <phone_ip>:5555`, then check with `adb devices`. — [adb docs](https://developer.android.com/tools/adb)

### Inferences
- Bench workflow with a real car: pair wireless debugging at your desk, plug the phone into the car, then run `adb connect` and `adb logcat` over Wi-Fi, for example with a laptop hotspot shared with the phone. Wireless Android Auto also uses the phone's Wi-Fi, so wireless debugging can compete with it for the radio, or need a different network.

### Gaps
- I found no official statement about whether wireless debugging and wireless Android Auto can run at the same time on every phone.

## 5. Automation frameworks (phone side, Car App Library, AAOS, head unit)

### Takeaway
For Car App Library apps, use the `androidx.car.app.testing` test doubles for JVM/Robolectric unit tests. Use the DHU's scripted commands for end-to-end projection tests. Use UI Automator, Espresso or Appium for the phone-side Android Auto settings UI. Use the AAOS emulator, AAOS on Pixel Tablet, or Firebase Test Lab for built-in (Automotive OS) targets.

### Cited Findings
- `androidx.car.app.testing` provides several test doubles:
  - `TestCarContext.createCarContext(...)` returns test car services and records calls. It also has `reset()` and a way to fetch the intents sent through `startCarApp`.
  - `ScreenController` drives one Screen: `moveToState`, and getting the templates returned by `onGetTemplate`. DESTROYED is a terminal state.
  - `SessionController` drives a Session.
  - `TestAppManager` is the test AppManager.

  Source: [package summary](https://developer.android.com/reference/androidx/car/app/testing/package-summary); [ScreenController](https://developer.android.com/reference/androidx/car/app/testing/ScreenController); [TestCarContext](https://developer.android.com/reference/androidx/car/app/testing/TestCarContext)
- Google's car testing options are the DHU (Android Auto), the Android Automotive OS emulator, AAOS on Pixel Tablet ("certain images also support use as an Android Auto receiver"), Firebase Test Lab for real AAOS hardware, and the Media Controller Test app for media sessions. — [Android for Cars testing](https://developer.android.com/training/cars/testing)
- Media apps must handle `MediaBrowserService` starting before any Activity, starting when no Activity can be shown, and starting while signed out. Test these with force-stop and clear-data. — [Android for Cars testing](https://developer.android.com/training/cars/testing)

### Inferences
- The test dependency is probably `androidx.car.app:app-testing`, matching the `androidx.car.app` versions. The official testing guide page I tried returned 404, so confirm the coordinate on the AndroidX release page.
- Driving a head unit that runs AAOS or Android (an aftermarket unit or AAOS emulator) is ordinary adb: `adb -s <hu> shell input tap x y`, `input keyevent KEYCODE_HOME`, `exec-out screencap -p`, `monkey -p <pkg> -v 500`. On a factory head unit with no adb you can't do this, so you'd need hardware-in-the-loop rigs or the DHU.
- With the DHU, the projected UI is drawn by the DHU, not by a phone display. Phone-side `screencap` won't show the car screen, so use the DHU `screenshot` command instead.

### Gaps
- I couldn't fetch the full official Car App Library testing guide (404), so the Gradle coordinate and Robolectric setup are unconfirmed.
- I didn't research Appium-specific Android Auto support.

## 6. Python/C# ADB libraries and CI/CD (Azure Pipelines) integration

### Takeaway
For Python, use `adbutils` (an adb-server client) and `uiautomator2` (UI automation built on it), both from the openatx project. For C#/.NET, use AdvancedSharpAdbClient, the maintained successor to SharpAdbClient/madb. Treat the original SharpAdbClient as legacy, and `pure-python-adb` as unverified/legacy.

### Cited Findings
- `adbutils` is a pure-Python client for the adb server. The latest release shown was 2.12.0. Repo metadata showed it not archived, but the snapshot is old (last push May 2024 as of a 2025 sync). — [PyPI adbutils](https://www.pypi.org/project/adbutils); [ecosyste.ms](https://awesome.ecosyste.ms/api/v1/projects/github.com%2Fopenatx%2Fadbutils)
- `uiautomator2` (openatx) is the maintained line; the old xiaocong/uiautomator is not. It needs Python 3.8 or higher and `adbutils>=2.9.1`. — [uiautomator2 README](https://cdn.jsdelivr.net/gh/openatx/uiautomator2@master/README.md); [PyPI](https://pypi.org/project/uiautomator2)
- AdvancedSharpAdbClient is a fork of SharpAdbClient/madb, which is a .NET port of ddmlib. It targets up to .NET 10. Repo metadata showed it not archived, with a last push on 2025-11-12. Version 2.5.1 introduced a breaking change: Click, Swipe, SendKeyEvent and SendText now return void. — [SharpAdb/AdvancedSharpAdbClient](https://github.com/SharpAdb/AdvancedSharpAdbClient); [ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2FSharpAdb%2FAdvancedSharpAdbClient); [NuGet 2.5.1](https://feed.nuget.org/packages/AdvancedSharpAdbClient/2.5.1)
- Collect adb logs for failing runs with `ADB_TRACE=all` and `adb server-status` (`log_absolute_path`). — [adb docs](https://developer.android.com/tools/adb)

### Inferences
- Python example of a pipeline step:

  ```python
  import adbutils, subprocess
  d = adbutils.adb.device()
  d.forward("tcp:5277", "tcp:5277")
  logcat = d.shell("logcat -v threadtime", stream=True)
  # ... then start desktop-head-unit with subprocess.Popen(...)
  # and feed it the script on stdin
  ```

  With `uiautomator2` (`u2.connect()`), tap "Start head unit server" in the Android Auto overflow menu before starting the DHU.
- Azure Pipelines outline:
  1. Use a self-hosted agent with the phone attached by USB. Hosted agents have no USB.
  2. Steps: check `adb devices` → `adb logcat -c` → start background logcat → `adb forward` → DHU `--headless` with the script → `adb bugreport` on failure.
  3. Publish the screenshots, `aa.log` and the bugreport zip with `PublishPipelineArtifact`.
  4. Fail the build on signatures such as `CAR.SERVICE: Critical error`, `CONNECTING->DISCONNECTING`, or a missing `Phone reported protocol version`.
- AI log-analysis idea: pre-filter the log to `CAR.*`/`GH.*`/USB lines within ±30 s of the failure. Send that to an LLM with the known-signature table (CDM missing, projection role missing, charge-only USB, handshake timeout) to classify the failure and suggest fixes, and post the result as a pipeline summary. Redact device serials and account emails first.

### Gaps
- I didn't confirm the current maintenance status of `pure-python-adb`. Some community sources describe it as no longer maintained, but I didn't verify that in this pass.
- I found no Azure-Pipelines-specific Android Auto examples, so the pipeline outline above is my own design from the documented commands.
