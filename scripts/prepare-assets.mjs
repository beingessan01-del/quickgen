import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname } from 'node:path';
const manifest = [
  {
    "path": "box.webp",
    "source": "images/landingPage/box.webp",
    "sha256": "0218a54cbda370ddf7b003b201db099289c37a4b38138189fa56f3a525033e65"
  },
  {
    "path": "clients/1.png",
    "source": "images/clients/1.png",
    "sha256": "ed939d99324dc7378f36e013088126b5a6b2d3817d3b3034ee699ae9848cf117"
  },
  {
    "path": "clients/10.png",
    "source": "images/clients/10.png",
    "sha256": "dad9e9646c7df7498b71ebe5abf3b99f0c70ad3a92a6733a58dcaa5329c58b35"
  },
  {
    "path": "clients/2.png",
    "source": "images/clients/2.png",
    "sha256": "de3a74d345dd72f4516d1da33c273e272ce794ccf4251bd108fb5ee738a92e4a"
  },
  {
    "path": "clients/3.png",
    "source": "images/clients/3.png",
    "sha256": "532f8010d13c3010ab4cfc85b98971c18e0b2190f173ef2a9957a10fc8d3b742"
  },
  {
    "path": "clients/4.png",
    "source": "images/clients/4.png",
    "sha256": "f2391849a44807df815c3340bd3c2873c8bc4a3ae0916b9ce0b2644a22e213d2"
  },
  {
    "path": "clients/5.png",
    "source": "images/clients/5.png",
    "sha256": "cb19d057b7f704505436d3d8bb6168130752e827cc1c985c9e5accbb430ff8a7"
  },
  {
    "path": "clients/6.png",
    "source": "images/clients/6.png",
    "sha256": "9a268d4ca079b79a71faa60c0a878d5ec55d5ae02d3bd8ac59ac16dde2c116a4"
  },
  {
    "path": "clients/7.png",
    "source": "images/clients/7.png",
    "sha256": "fdc42440924c88bb449ab77c876ca5b22c7ac32d62ddd5d11aab6483424e89f0"
  },
  {
    "path": "clients/8.png",
    "source": "images/clients/8.png",
    "sha256": "0d139c8135a817c7296f5c40428bff8e3700f4e304940079be06628eefe3d15c"
  },
  {
    "path": "clients/9.png",
    "source": "images/clients/9.png",
    "sha256": "8c08db551836556f5d27c4f643d1d26640370c166d653e9118dde2245851caef"
  },
  {
    "path": "contact/contact.webp",
    "source": "images/contact/contact.webp",
    "sha256": "23dc0a63094bbb40d0616d57e1683609537e7817670d8209ca67aeaff638edae"
  },
  {
    "path": "docs/1.png",
    "source": "documents/1.png",
    "sha256": "cd20d60db61b7212eefa7a4439de71c74a47acdd029ef14501b335cbf4e6462b"
  },
  {
    "path": "docs/2.png",
    "source": "documents/2.png",
    "sha256": "730d04f317d1a89a5dae2f8997321f91994531803868afbb9cc426746391654b"
  },
  {
    "path": "docs/3.webp",
    "source": "documents/3.webp",
    "sha256": "5b410c80d40d1c91a8b0e36e17a2dfa039ae3309ca20aa0f2633e05e6bbdf0e3"
  },
  {
    "path": "docs/4.png",
    "source": "documents/4.png",
    "sha256": "9d515215b14871bf40f063e997f45c1ec983add29f6073fca6655da0f901da75"
  },
  {
    "path": "drone.webp",
    "source": "images/landingPage/drone.webp",
    "sha256": "1918382ff574b116c88f97d102477ab2caaf3a04ed535127af5a18d19ec8d5a3"
  },
  {
    "path": "glasses.webp",
    "source": "images/landingPage/glasses.webp",
    "sha256": "ca8c69dd4235e8a5223f0acc8de6db265c48df249161f48b00975db11cc19a3e"
  },
  {
    "path": "headset.webp",
    "source": "images/landingPage/headset.webp",
    "sha256": "c8cf768dedb4c6bd1bf416d8786aab8b6df794351f92ad7ecb68d8e694d0240d"
  },
  {
    "path": "home/HEADLAMPS.webp",
    "source": "images/landingPage/HEADLAMPS.webp",
    "sha256": "080057f8181f6a44ad2613124c8dd312bf3972002078491a0c95c7eab294c22b"
  },
  {
    "path": "home/bms.webp",
    "source": "images/landingPage/bms.webp",
    "sha256": "24f4e4d75758d5f1d5090f99e0654efed6190765d2ea478b0105cf0bdcda1cda"
  },
  {
    "path": "home/eme.png",
    "source": "images/landingPage/eme.png",
    "sha256": "354f74b47069fe283a27bffbd072feb97764b6241e520ccd0447e375cc07bec6"
  },
  {
    "path": "home/slider_1.webp",
    "source": "images/landingPage/slider_1.webp",
    "sha256": "03004693fa50637ed05358069447006fed56044b613945a8988e11dd32ba019c"
  },
  {
    "path": "home/slider_2.webp",
    "source": "images/landingPage/slider_2.webp",
    "sha256": "f537b22a3c8f9682d412202fc4c316bbb69c8dfb25c49daf005d918d208878f4"
  },
  {
    "path": "home/slider_3.webp",
    "source": "images/landingPage/slider_3.webp",
    "sha256": "e38decb836ad773a3d871a1a23872430a76850f8bc08532738c95b6a3a8e996d"
  },
  {
    "path": "home/slider_4.webp",
    "source": "images/landingPage/slider_4.webp",
    "sha256": "2818ac79f6f46195ab19982e1717ad46172d0e1dfa269d2b319b8aa82cb2726f"
  },
  {
    "path": "iphone_case.webp",
    "source": "images/landingPage/iphone_case.webp",
    "sha256": "1c8a41f3a6f7c4a9bd634f063c9569a851a8d81b6f73923efcab5ce2627daf8c"
  },
  {
    "path": "logo.png",
    "source": "images/logo/logo.png",
    "sha256": "4adf9dde5c66b4f9961a3eb46630bcb5384d6edde682dce8903cdb87599e2a85"
  },
  {
    "path": "pulse.webp",
    "source": "images/landingPage/pulse.webp",
    "sha256": "b6e19e3eed0c6abf1294b2a6bfafc337dfe036efff91e872edda1fe1c4854b0f"
  },
  {
    "path": "team/qalab.png",
    "source": "images/team/qalab.png",
    "sha256": "f9c815e1a49d02add803904ef50381d6b8ba0a0c3b27446e5a68298a2bfbe944"
  },
  {
    "path": "team/usairem.png",
    "source": "images/team/usairem.png",
    "sha256": "e2362b1964bf297aca14fb368dc5cef9cfa0b8da26efbff237d4e29743575f72"
  }
];
const digest = b => createHash('sha256').update(b).digest('hex');
async function hydrate(asset) {
  const dest = 'src/assets/qgt/' + asset.path;
  try { if (digest(await readFile(dest)) === asset.sha256) return; } catch {}
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch('https://quickgentech.com/' + asset.source, {signal: AbortSignal.timeout(20000)});
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (digest(bytes) !== asset.sha256) throw new Error('Original image checksum mismatch: ' + asset.path);
      await mkdir(dirname(dest), {recursive: true});
      await writeFile(dest, bytes);
      return;
    } catch (error) { if (attempt === 2) throw error; }
  }
}
for (let i=0;i<manifest.length;i+=6) await Promise.all(manifest.slice(i,i+6).map(hydrate));
await mkdir('public', {recursive:true});
await copyFile('src/assets/qgt/logo.png','public/favicon.png');
console.log('All '+manifest.length+' original QGT images verified.');
