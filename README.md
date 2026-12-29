# photobooth

An iPad photobooth that prints to a Liene Amber M110 over Bluetooth, without the Liene app. It is one file, `index.html`, with no build step.

Open the GitHub Pages address in [Bluefy](https://apps.apple.com/app/id1492822055), since Safari on iPad has no Web Bluetooth. Photos stay on the device.

The printer code follows protocol notes from [open-liene-printer-desktop](https://github.com/bydavy/open-liene-printer-desktop) and [pixcut-s1](https://github.com/eastbaymakersclub/pixcut-s1). It has printed on a real M110 from Bluefy on an iPad. Prints wait in a queue on the page, so a reload clears any that have not been sent.

## Emailing prints

Guests can type an address in the booth and get their print by email. The page can't send mail itself, so a small Google script (`mail/Code.gs`) sends it from your Gmail. Do this once, on a computer:

1. Open https://script.google.com, choose New project, and paste in all of `mail/Code.gs`.
2. Pick `setUp` in the toolbar, press Run, and allow it. It emails you a hello.
3. Choose Deploy, New deployment, Web app. Set "Execute as" to Me and "Who has access" to Anyone. Deploy and copy the web app address.
4. On the iPad, open Setup in the booth, paste the address under "Email prints", and tap Save and check.

Keep that address out of this repository: anyone who has it can make the script send. Remove the deployment when the party is over.

## Album

Every finished picture saves itself into the booth's Album, in this browser's storage on the iPad. Clearing the browser's website data, or removing the browser app, deletes it. It does not go into the iPad's Photos app. To copy the pictures out, open Setup and tap Save them all.

## Setup passcode

Setup can ask for a 4-digit passcode, set at the top of Setup and kept only on the iPad. It keeps guests out, but it isn't strong security. If you forget it, open the page with `#forgot-passcode` on the end of the address: that clears the passcode and keeps the album and every other setting.
