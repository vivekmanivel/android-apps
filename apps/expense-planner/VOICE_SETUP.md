# Setting up voice entry

Voice entry uses your phone's own speech-to-text service. Expense Planner never records or keeps audio. Speech is only available on Android, not on the computer.

## Where the mic appears

- In quick add, beside the amount.
- On Home, below the quick expense (⚡) button.
- In the ongoing notification (**Speak**), on a long press of the app icon (**Add by voice**), and on the quick-add widget.

If none of these show a mic, the phone hasn't told the app it can turn speech into text. Open **More → Settings → Voice** to see why.

## What Settings → Voice tells you

| Message | Meaning |
|---|---|
| "…turned into text by your phone's own recogniser, on the phone." | Offline speech (Android 12 and later). Nothing to do. |
| "English (UK) isn't downloaded for offline voice yet." | Tap **Download English (UK)**. Until it's downloaded, voice works online if allowed. |
| "This phone has no offline speech recogniser, so Android's online speech service is used." | Voice works. Android may send audio to its speech provider. |
| "…Voice works if you allow Android's online speech service." | Turn on **Allow online speech**. |
| "Android says this phone has no speech-to-text service…" | Follow the steps below. |

## Android 10 and older phones (for example a OnePlus 5)

Offline speech-to-text for apps only exists on Android 12 and later. On Android 10, voice entry always goes through the Google app's speech service, so it must be switched on and chosen.

Since 1.4.1, if Android hides the speech service from apps but its **"Speak now"** prompt works, the app uses that prompt instead: tap the mic, speak into Google's prompt, and what you said fills quick add as usual.

Since 1.4.2, the same happens when the service is there but refuses to start (seen on a OnePlus 5): the app opens the "Speak now" prompt straight away, and uses it from then on. **Download English (UK)** is only offered on Android 13 and later, where it works.

### Steps

1. **Turn on the Google app.**
   - Open **Settings → Apps & notifications → See all apps**.
   - Tap the ⋮ menu and **Show system** if Google isn't listed.
   - Tap **Google**. If the button says **Enable**, tap it.
   - Open the **Play Store**, search for **Google**, and tap **Update** if offered.
2. **Choose Google for voice input.**
   - In Expense Planner, **Settings → Voice → Open voice input settings** takes you there.
   - Otherwise, on a OnePlus (OxygenOS 10): **Settings → System → Languages & input**, then look for **Voice input** (on some phones it's under **Advanced** or **Virtual keyboard → Google voice typing**).
   - The quickest route on any phone: open Settings and search for **"voice input"**.
   - Choose **Google** (or **Speech Services by Google**).
3. **Let the Google app use the microphone.**
   - **Settings → Apps & notifications → Google → Permissions → Microphone → Allow**.
4. **Download English (UK) for offline typing (optional, helps accuracy).**
   - **Settings → System → Languages & input → Virtual keyboard → Gboard → Voice typing → Offline speech recognition** → add **English (UK)**.
5. **Check again.**
   - In Expense Planner, **Settings → Voice → Check again**, or close the app fully (swipe it away from recent apps) and open it again.
   - Make sure **Voice entry** is on in the same screen.
6. **First use.** Tap the mic. Android asks once whether Expense Planner may use the microphone: tap **Allow**.

### Still no mic?

- Phones without Google services (for example recent Huawei phones, or phones with a de-Googled system) have no speech service Expense Planner can use.
- The **airgap** edition never uses online speech, so on Android 10 to 11 it has no voice entry.
- Voice is offered in English (UK) only.
