# Connecting an Android phone over USB for Android Auto on aftermarket Android head units (AutoCar, Joying, ATOTO, Dasaita, Eonon, Xtrons; FYT / UIS7862 / PX5 / MTK / TopWay / MTCD platforms), current to Dec 2026

Scope note: Most of the sources are vendor blogs, retailer listings and forum posts. There is almost no official documentation from SoC or firmware vendors such as FYT, TopWay or MTC. Codes and menu paths differ by firmware build. Treat every code below as something to try, not a confirmed default.

## How do these units provide Android Auto / CarPlay (built-in apps vs dongles; wired vs wireless; which USB port)?

### Takeaway
Most current Chinese Android head units do not run Google's native Android Auto receiver. They run a projection app baked into the firmware (most often ZLink; also AutoKit/Carlink/TLink-type apps), which makes the head unit look like a certified CarPlay/Android Auto receiver. The phone has to be plugged into the one USB port wired for data (usually labeled CarPlay/AA or marked with a phone/car icon), with a data-capable cable. The alternative is an external Carlinkit-style dongle (CPC200-CCPA "Autokit"), which needs the AutoKit APK installed on the head unit.

### Cited Findings
- ZLink is middleware on many aftermarket Android head units. It makes the unit appear to phones as a certified CarPlay or Android Auto device. It is not a standalone app, and the Play Store apps named "Zlink" are unrelated. — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- If the head unit's firmware does not support ZLink, no APK download will add it. Mismatched builds can cause crashes, so any build must match the exact model. — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- ZLink bundles CarPlay, Android Auto, Huawei HiCar and Baidu CarLife in one package. — [cartipsdaily](https://cartipsdaily.com/how-to-connect-zlink-carplay)
- Wired setup: open ZLink on the head unit, plug the phone into the port labeled CarPlay/Android Auto (not a charge-only port), and use a data cable. The phone needs the official Android Auto app installed. — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- Multi-port units: only one USB port is connected to the processor for projection data. The others are generally charge-only. Using a charge-only cable or the wrong port is the most common wired failure. — [cartipsdaily](https://cartipsdaily.com/how-to-connect-zlink-carplay)
- On ZXW/Qualcomm-based units (GT6 = Snapdragon 665, GT7 = SD680, GT7Pro = SD685), USB drives should go in the port without the CarPlay label. That implies the labeled port is reserved for projection. — [kamilbrk headunits FAQ](https://kamilbrk.github.io/headunits/faq/zxw)
- "Waiting" screen with no response: listed as a wrong-port problem. The first fix is to swap the USB leads on the back of the head unit. — [CarTech Studio via search summary](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- External dongle route: Carlinkit CPC200-CCPA ("Autokit") is sold for aftermarket Android head units on Android 4.4+. It needs the AutoKit APK installed on the head unit and will not work without it. The APK supports online updates. — [Carlinkit store](https://carlinkitcarplay.com/collections/carlinkit-wireless-carplay-adapters/products/carlinkit-wirless-adapter-for-android-head-unit-support-carplay-and-android-auto); [manuals.plus CPC200 manual](https://manuals.plus/ae/1005003092956975)
- The vendor says the CCPA is not for Pioneer, Alpine or Kenwood units. — [carlinkitcarplay.com](https://carlinkitcarplay.com/de/blogs/for-models-with-android-head-unit/how-can-i-confirm-if-my-vehicle-is-compatible-with-ccpa)
- Carlinkit 5.0 (2air) is a different product: a wired-to-wireless converter for cars that already have wired CarPlay/AA. It shows up in Bluetooth as "AutoKit". — [Android Central review](https://www.androidcentral.com/accessories/automotive/carlinkit-5-review)
- Wired-to-wireless "AI boxes" plug into the head unit's wired CP/AA USB port. They fail if that port is not a CP/AA port or if the unit does not support wired CP/AA. Test each port with a phone: if AA never starts on a port, no box will work there. Weak port current can cause boot loops; a Y-cable for extra power is one fix. — [ATOTO guide](https://www.atotodirect.com/blogs/guides/fix-wireless-carplay-ai-box-not-working)
- ATOTO F7 listing: the unit charges the phone at a max of 1.5A during wired CP/AA, and ATOTO recommends original/factory USB cables. — [ATOTO via search summary](https://www.egmcartech.com/parts/2022-NEW-ATOTO-F7-XE-7in-Double-2DIN-Car-Stereo-Wireless-CarPlay-Android-Auto_144425022159.html)
- A buyer's guide warns that a normal factory-car wireless dongle is unlikely to fix a generic radio that cannot install the vendor's app or fails its compatibility test. — [positioniseverything](https://www.positioniseverything.net/wireless-carplay-and-screen-mirroring-adapters-for-android-car-systems-what-works-and-what-to-avoid/)
- Open-source alternative: "Headunit Revived" (andreknieriem, on Google Play/Amazon) is an Android Auto receiver app for Android tablets and head units. — [GitHub headunit-revived](https://github.com/andreknieriem/headunit-revived); [open-headunit wiki](https://github.com/andreknieriem/open-headunit)

### Inferences
- What "install from the Play Store" means: for built-in ZLink units, nothing is installed on the head unit. Open the preinstalled ZLink/"Phone Link"/"CarPlay" app, and make sure the phone has the official Android Auto app (built into Android 10+). Play Store apps named "ZLink" are not the firmware middleware. For a Carlinkit CCPA dongle, the AutoKit APK comes from Carlinkit, not Google Play.
- Pick the projection port by its label or icon. If nothing is labeled, try each USB lead on the harness.

### Gaps
- I found no authoritative per-platform table of which app ships on which platform (ZLink vs TLink vs EasyConnection vs CarbitLink). No reliable sources specific to TLink, EasyConnection or CarbitLink came up.
- No official "AutoCar" brand documentation turned up. "AutoCar" appears to be a generic reseller label, so the underlying platform is identified from Settings > About (MCU string).

## Factory settings codes and developer options

### Takeaway
No universal code exists. Codes widely reported by the community: 8888 (most common, "Car Settings > Factory Settings"), 3368 (Pumpkin developer/car-type menus), 126 (one Joying model), and the generic fallbacks 1234, 0000, 1617, 3711 and 123456. 8288 is a single unverified claim. Developer options are unlocked the standard Android way, by tapping Build number about 7 times (on some units the Kernel/MCU entry). That is separate from the factory menu. Changing factory settings (car model/CAN type, USB, screen, MCU options) can break steering-wheel controls, the camera or the radio, and can disable projection.

### Cited Findings
- 8888: "Car Settings → Factory Settings enters additional configuration menu. Password is 8888." Hikity units (same firmware info as XYAUTO) use the standard 8888 factory password. One Scribd manual also lists 8888. — [search summaries citing buymeacoffee autosngizmos and Scribd manual](https://www.scribd.com/document/757017166/User-Manual-FAQ)
- The most common codes are said to be 8888, 1234 and 123456. — [CarTech Studio factory reset guide](https://cartechstudio.com/blogs/android-auto/android-car-radio-factory-reset)
- 3368 is listed as the Developer options code for Pumpkin Android 8/8.1/9 units, alongside other Pumpkin codes. — [android-headunits.com](https://android-headunits.com/pumpkin-android-8-8-1-and-9-head-unit-passwords/) (page returned 403; content seen only via search snippet)
- An installer guide for SC Android 10 units says the unit asks for "3368" when you set the car type. — [Phoenix Automotive](https://phoenixautomotivellc.freshdesk.com/support/solutions/articles/36000400462-how-to-program-car-type-sc-android-10-)
- Joying: one Tacoma owner reports 8888 for factory settings. Another owner (JY-UL135N2) reports that the password for "Settings > Factory Settings" is "126". — [TacomaWorld](https://www.tacomaworld.com/threads/3rd-gen-audio-build-joying-tacoma-headunit.576729/page-87); [TacomaWorld post](https://www.tacomaworld.com/posts/29491610)
- 8288 is claimed as a hard-coded factory value for "7010"-class generic units. The same page says there is no universal password, and it reads like AI-generated content: low reliability. — [Elektroda](https://www.elektroda.com/qa,7010-multimedia-developer-passwords.html)
- 1617, 3711, 0000 and 1234 appear in community lists as alternatives (unverified). — [search summary, Elektroda/android-headunits](https://www.elektroda.com/rtvforum/topic3736167.html)
- Developer options: users tap the build number, or on some units the "Kernel/MCU version" entry, about 7–10 times. One user says tapping the MCU entry brings up a password prompt instead. A factory reset turns developer mode off again. — [TacomaWorld / forum summaries](https://www.tacomaworld.com/posts/30424786)
- A unit asking for a code after a battery disconnect may be Factory Reset Protection from a previous owner, not a factory code. — [forum summary, TacomaWorld](https://www.tacomaworld.com/posts/18814303)
- The standard Android method: Developer options are hidden on Android 4.2+ until enabled, and USB debugging lives in Developer options. — [Android Developers: adb](https://developer.android.com/tools/adb)
- Dasaita support: the RST pinhole held for 15 s opens a factory setup page (system update / factory reset). Before firmware work, support asks for the Build Number and MCU version (Settings > About Machine). — [Dasaita forum](https://www.dasaita.com/community/forum/topic/213023/update-zlink-for-wireless/post-409694)
- Risk example: Dasaita firmware updates (MAX10 20230302 and 20220824) reportedly caused "System UI not responding" and then a boot loop. Support blamed the chipset for wireless ZLink not working. — [Dasaita forum](https://www.dasaita.com/community/forum/topic/213023/update-zlink-for-wireless/post-409694)
- Risk: one guide claims some vendors, including Joying, have documented cases where a wrong APK install disabled CarPlay/AA and required a paid reactivation (unverified). — [cartipsdaily](https://cartipsdaily.com/how-to-connect-zlink-carplay)
- Risk: on ZXW units, installing an OTA not built for your platform can leave the unit stuck at boot. — [kamilbrk FAQ](https://kamilbrk.github.io/headunits/faq/zxw)
- KSW/ZXW units keep config in factory_config.xml, which can be pulled and re-applied over adb. Back it up before changing anything. — [kamilbrk pull-factory-config](https://kamilbrk.github.io/headunits/faq/ksw/pull-factory-config)

### Inferences
- Rough mapping (community, unverified): 8888 is the general FYT/XYAUTO/Hikity-style "Factory Settings" code. 3368 is used on Pumpkin and some other vendors for developer and car-type menus. 126 shows up on some Joying units. If none of these works, ask the seller and quote the MCU string.
- The factory-menu code is not needed for Android Auto or USB debugging. Developer options come from tapping Build number in Settings > About. Users should not change factory CAN, car-type or USB options unless they are told to.

### Gaps
- No source confirmed 1617, 7890, 2018, 668800 or 0000 for a specific platform. They should be listed as unverified folklore.
- There is no official documentation for MTCD/MTCE codes. Older MTCD units are commonly said to use "126" or "m123456", but I found no 2025–2026 source to cite for that.

## Enabling ADB on the head unit (USB vs Wi-Fi/TCP)

### Takeaway
Head-unit USB ports are almost always in host mode, so a phone or PC can't reach the unit's ADB over the normal USB leads unless the firmware offers a host/device (OTG) role switch or the unit has a dedicated OTG port. Even then a USB A-to-A or special cable is often needed. The practical route on most units is ADB over the network: enable USB debugging in Developer options, then connect over Wi-Fi with `adb connect IP:PORT`. Port 5555 is standard; one UIS7862 user found adbd on port 9876. Wireless debugging pairing only exists on Android 11+.

### Cited Findings
- Standard procedure: with USB access, run `adb tcpip 5555`, then `adb connect <ip>:5555`. — [Android Developers: adb](https://developer.android.com/tools/adb); [Arch Wiki adb](https://wiki.archlinux.org/title/Adb)
- Built-in wireless debugging is not available on Android 10 or older. The tcpip method still works there. — [Android Developers: adb](https://developer.android.com/tools/adb)
- The tcpip port setting may not survive a reboot. Toggling USB debugging off and on re-enabled network debugging on a similar Android tablet (anecdotal). — [Home Assistant community](https://community.home-assistant.io/t/is-this-the-perfect-standalone-tablet-for-ha/658422/206)
- ZXW/KSW units: connect the laptop and the head unit to the same phone hotspot, then `adb connect IP:PORT`. — [kamilbrk FAQ](https://kamilbrk.github.io/headunits/faq/zxw)
- UIS7862 unit (non-FYT JITU/Roco/Hizpo/Ossuret family): a user reports root adb access over wireless on port 9876 (single report). — [XDA](https://forum.xda-developers.com/t/recovery-access-jitu-qf001-roco-k706-hizpo-ossuret-s4-s8-uis-7862-headunits-no-fyt.4538107/post-88540313)
- Example of a USB-role switch on a different (OEM Honda Civic) unit: enable developer options and USB debugging, open the hidden menu, change the USB port role from Host to Device, then connect with an A-to-A data cable and run `adb devices`. Switch back to Host afterwards or AA/CarPlay may not work. One commenter could not get the unit detected. — [CivicX forum](https://www.civicx.com/forum/threads/how-to-establish-an-adb-connection-us-models.12479/)
- Rockchip PX3/PX5 (MTCD/MTCE): some units support OTG directly on the head unit's USB cable. Otherwise an OTG/recovery cable is built with resistors to pull the OTG/recovery line high (1.8–3.3 V). — [XDA PX3/5 OTG thread](https://forum.xda-developers.com/t/px3-5-otg-no-headunit-mod-recover-or-flash-a-som-with-a-simple-usb-cable.3766892/post-75992496)
- PX5 users report difficulty getting the unit detected over USB at all. — [XDA MTCD/E Android 10 thread](https://forum.xda-developers.com/t/mtcd-e-android-10-upgrade-using-official-free-tools.4123933/page-16)
- Hal9k Mod for MTCx/HCTx PX5/PX6/PX30 lets you set the OTG port speed (USB 2.0 or 1.1). — [XDA Hal9k Mod](https://forum.xda-developers.com/t/rom-px5-px6-px30-q-10-hal9k-mod-v5-for-mtcx-hctx-head-units-with-android-10-9-8-6.4314163/post-85424361)
- FYT UIS7862 units can be rooted from a FAT32 USB stick (Universal_ROOT_7862_9863_8141_9853.zip) without ADB. The guide links Joying's lsec6315update. — [shidevil tutorial](https://shidevil.github.io/tutorial/Rooting-UIS7862-Android-Car-Headunit)
- FYT Extra Tools (FET) supports UIS7862 and is a community hub for FYT tweaks. — [GitHub hvdwolf/fet](https://github.com/hvdwolf/fet); [XDA FET thread](https://xdaforums.com/t/fet-fyt-extra-tool.4653315/)

### Inferences
- For a typical user, ADB is not needed to get Android Auto working. On phone-side Android Auto, "developer settings" means the Android Auto app's own developer mode, not the head unit's ADB.
- Plugging a phone into the head unit by USB does not give the head unit ADB access to the phone (or the reverse). Standard ADB needs a PC (or a phone acting as host via OTG plus an adb client app) on the device side.

### Gaps
- No confirmed per-platform location for a USB host/device switch on FYT, TopWay or UIS units. No source verified that FYT firmware ships adbd listening by default.

## Troubleshooting "phone not detected"

### Takeaway
Check in this order: a known-good short data cable, then the correct (labeled) projection port or a swap of the harness USB leads. Next, restart both devices and clear ZLink cache/data. Then check the phone's Android Auto settings (update the app, forget cars, enable developer mode, set Application Mode), and finally look for firmware/MCU or ZLink updates from the head-unit vendor only. Android Auto updates on the phone can break ZLink compatibility (version mismatch). Android Auto 17.4 (2026) fixed a connection bug affecting aftermarket units.

### Cited Findings
- Use a data-capable cable in the CP/AA port. Wrong port or charge-only cable is the top wired failure. — [cartipsdaily](https://cartipsdaily.com/how-to-connect-zlink-carplay); [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- Stuck on "Connecting": toggle Bluetooth on both devices, forget and re-pair, clear ZLink cache/data, and restart both. — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- Version mismatch: after a phone or Android Auto update, ZLink may stop working. Rolling back to an earlier Android Auto build that worked is suggested. ZLink does not always keep pace with Google's updates. — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- Android Auto developer mode: tap the version info in Android Auto settings repeatedly (the source says ~13 times; Google's standard is ~10 taps on "Version"). Then set "Application Mode" to "Release" for better wireless stability with ZLink. — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- 2026: Android Authority (Aug 2026) reports that Android Auto 17.4 fixed a connection bug that hit aftermarket head units. Google said the head unit was the root cause in a related case, with fixes coming from manufacturers. — [Android Authority](https://androidauthority.com/android-auto-connection-issues-fixed-3701080) (fetch returned 403; content seen via search summary only)
- March 2026: a Samsung phone update broke Android Auto in one user's car. A reply suggested the head unit software needed an update. — [Samsung Community](https://us.community.samsung.com/t5/Galaxy-S24/Samsung-update-broke-Android-Auto/m-p/3536764)
- Dasaita users: turning off ZLink's background connection makes the link more reliable, but AA then only starts when you tap the icon. — [Dasaita forum](https://dasaita.com/community/forum/topic/85790/wireless-android-auto-failing-to-initialize-on-head-unit)
- Get ZLink updates through the head-unit manufacturer (a firmware file installed over USB). Avoid unverified ZLink builds. — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- Firmware update procedure on Dasaita: format the USB stick FAT32, put Update.zip in the root without renaming it, hold RST for 15 s, then choose system update. — [Dasaita forum](https://www.dasaita.com/community/forum/topic/213023/update-zlink-for-wireless/post-409694)
- For an OEM-style USB mode setting (Sony example): if USB MODE is MSC/MTP, change it to ANDROID. — [Sony support](https://www.sony.ca/en/electronics/support/articles/00168731)
- If the phone shows no USB notification at all with a known-good cable, that points to the port, cable or power. — [search summary](https://www.makeuseof.com/android-auto-not-working/)

### Inferences
- Phone-side checklist: the Android Auto app is updated; "Start Android Auto automatically / while locked" is allowed; previously connected cars have been removed and re-paired; the phone is unlocked on first connect; and the USB prompt is accepted (file transfer/Android Auto). Avoid USB-C hubs and long cables.

### Gaps
- No vendor-official ZLink changelog or version-compatibility matrix was found.

## Wireless alternatives and performance caveats

### Takeaway
Built-in ZLink can do wireless Android Auto on supported chipsets. Bluetooth pairs first, then the phone joins the head unit's Wi-Fi hotspot, and 5 GHz is more stable. Whether it works depends on the chipset: Dasaita told one user wireless ZLink was a chipset limitation. Wireless dongles (Carlinkit CCPA with AutoKit) still need a wired-capable USB data port and enough power. Expect more latency, audio drops and reconnection problems than wired.

### Cited Findings
- Wireless flow: Bluetooth pairs, the head unit shares its hotspot details, and the phone joins automatically. Don't join the hotspot manually. Most phones need Android 11+ (Pixel/Samsung Android 10; S8/Note8/Note9 Android 9). — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- Switch the hotspot between 2.4 GHz and 5 GHz; 5 GHz clears up most dropouts. — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto); [cartipsdaily](https://cartipsdaily.com/how-to-connect-zlink-carplay)
- Bluetooth call audio can drop when AA starts over Wi-Fi. Android 13 background Wi-Fi limits can block the auto-join, and a "Wi-Fi Launcher" helper app is suggested. — [CarTech Studio](https://cartechstudio.com/blogs/in-vehicle-apps/zlink-android-auto)
- Dasaita support said wireless ZLink not working was a chipset issue and suggested upgrading to its G13 series. — [Dasaita forum](https://www.dasaita.com/community/forum/topic/213023/update-zlink-for-wireless/post-409694)
- Dongle reports: aspect-ratio problems (Carlinkit 4.0) and audio stutter with GPS navigation. — [Trustpilot / reviews summary](https://androidguys.com/reviews/accessory-reviews/carlinkit-4-0-cp2a/)
- A dongle occupies the single data port, so a phone can't also stay plugged into it for wired AA. — [cartipsdaily](https://cartipsdaily.com/how-to-connect-zlink-carplay)

### Inferences
- If wired AA works but wireless doesn't, the chipset or Wi-Fi module may not support it. Wired is the reliable baseline.

### Gaps
- No quantitative latency or bitrate measurements for ZLink wireless vs wired on specific platforms.
