# Z-Scale

Make pictures **bigger** (×2 / ×4 / ×8, sharp, no seams) or **smaller** (÷2 / ÷4 / ÷8), one picture or many at once.
Free to use, not to sell. Windows 10 / 11 only.

## How to use
1. In Pinokio, click **Install**. It downloads Z-Scale (about 320 MB) and unzips it.
2. Click **Start**. The Z-Scale window opens.
3. Drop a picture in the window (or click **File · Choose…**), pick ×2 / ×4 / ×8 (or switch to Downscale), then **Start**.
4. The new picture is saved next to the original (or in the folder you chose). Nothing is ever overwritten.

- **Update** gets the newest Z-Scale (your skin and mode are kept).
- **Reset** removes Z-Scale's program files (your pictures are not touched).

A graphics card makes it fast (any brand). Without one it still works, just slower.

## Programmatic access
Z-Scale (Version 2) has a local **API** so your own scripts, AI tools or servers can use it. It is **off** by default.

1. Start Z-Scale, open **Settings → 🔌 API (for other programs)** and tick **Turn the API on**.
2. Copy the address (usually `http://127.0.0.1:8800`) and the **secret key**. Every request must send it
   (`X-API-Key: <key>` or `Authorization: Bearer <key>`). Only this PC can connect unless you tick
   "Allow other PCs on my network". Web pages in a browser can't call it (no CORS).
3. Send the picture's bytes as the request body. The answer is the finished PNG.

| Call | What |
|---|---|
| `POST /upscale?scale=2\|4\|8&model=smooth\|crisp&faces=1\|0&best=0\|1` | bigger (AI) |
| `POST /downscale?factor=2\|4\|8` or `?long=1920` | smaller (no AI) |
| add `&wait=0` | 2 steps: `{"job": id}` at once → `GET /status?job=id` → `GET /result/id` |
| `GET /status` · `GET /info` | busy / progress · version, models, limits |

Limits: upload 200 MB, picture 100 MP, result 400 MP; one picture at a time. Full guide: `app/Z-Scale/API.txt`.

**Curl**
```sh
curl -H "X-API-Key: KEY" --data-binary @photo.jpg -o photo_x2.png "http://127.0.0.1:8800/upscale?scale=2&model=smooth"
```

**Python**
```python
import urllib.request
req = urllib.request.Request("http://127.0.0.1:8800/upscale?scale=4", data=open("photo.jpg", "rb").read(),
                             headers={"X-API-Key": "KEY"})
open("photo_x4.png", "wb").write(urllib.request.urlopen(req, timeout=3600).read())
```

**JavaScript (Node 18+)**
```js
const fs = require("fs");
fetch("http://127.0.0.1:8800/upscale?scale=2&model=crisp", { method: "POST", headers: { "X-API-Key": "KEY" },
  body: fs.readFileSync("drawing.png") }).then(r => r.arrayBuffer()).then(b => fs.writeFileSync("drawing_x2.png", Buffer.from(b)));
```

If answers arrive cut ("connection reset"), your antivirus may be filtering local web traffic: use the 2-step way.

## Licence
Z-Scale is free to use and to share, but may not be sold or used to make a profit. See `app/Z-Scale/LICENCE.txt`.
The upscaling model (4x NMKD Superscale) is shared under the WTFPL licence.

Designed by Emuraude · Created by IceStorm
