# photobooth

An iPad photobooth that prints to a Liene Amber M110 over Bluetooth, without the Liene app. It is one file, `index.html`, with no build step.

Open the GitHub Pages address in [Bluefy](https://apps.apple.com/app/id1492822055), since Safari on iPad has no Web Bluetooth. Photos stay on the device.

The printer code follows protocol notes from [open-liene-printer-desktop](https://github.com/bydavy/open-liene-printer-desktop) and [pixcut-s1](https://github.com/eastbaymakersclub/pixcut-s1). It has printed on a real M110 from Bluefy on an iPad. Prints wait in a queue on the page, so a reload clears any that have not been sent.
