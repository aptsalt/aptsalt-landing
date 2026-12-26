// Generated from the local training folders.
export type Shot = { id: string; w: number; h: number };
export type Adapter = { slug: string; theme: string; kind: string; group: string; name: string; meta: string; note: string; images: string[]; outputs: Shot[]; specs: { k: string; v: string }[]; saved: number[]; total: number; gallery: Shot[]; caption: string };
export const ADAPTERS: Adapter[] = [
 {
  "slug": "me-v1",
  "theme": "myownclone",
  "kind": "Character",
  "group": "My own clone",
  "name": "me v1",
  "meta": "Qwen-Image 2.1 \u00b7 2000 steps \u00b7 54 images",
  "note": "Training images",
  "images": [
   "me_v1-0",
   "me_v1-1",
   "me_v1-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "2000"
   },
   {
    "k": "Training images",
    "v": "54"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768, 1024"
   },
   {
    "k": "Trigger word",
    "v": "dskman"
   }
  ],
  "saved": [
   500,
   750,
   1000,
   1250,
   1500,
   1750,
   2000
  ],
  "total": 2000,
  "gallery": [
   {
    "id": "me_v1-g0",
    "w": 478,
    "h": 640
   },
   {
    "id": "me_v1-g1",
    "w": 478,
    "h": 640
   },
   {
    "id": "me_v1-g2",
    "w": 478,
    "h": 640
   },
   {
    "id": "me_v1-g3",
    "w": 478,
    "h": 640
   },
   {
    "id": "me_v1-g4",
    "w": 478,
    "h": 640
   },
   {
    "id": "me_v1-g5",
    "w": 478,
    "h": 640
   },
   {
    "id": "me_v1-g6",
    "w": 480,
    "h": 640
   }
  ],
  "caption": "dskman, wearing a navy peacoat over a black polo, wearing a dark baseball cap, serious like a news presenter, three-quarter view from the left, on a rooftop with the CN Tower in the distance, candid photograph"
 },
 {
  "slug": "me-v2",
  "theme": "myownclone",
  "kind": "Character",
  "group": "My own clone",
  "name": "me v2",
  "meta": "Qwen-Image 2.1 \u00b7 2500 steps \u00b7 200 images",
  "note": "Training images",
  "images": [
   "me_v2-0",
   "me_v2-1",
   "me_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "2500"
   },
   {
    "k": "Training images",
    "v": "200"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768, 1024"
   },
   {
    "k": "Trigger word",
    "v": "dskman"
   }
  ],
  "saved": [
   1000,
   1250,
   1500,
   1750,
   2000,
   2250,
   2500
  ],
  "total": 2500,
  "gallery": [
   {
    "id": "me_v2-g0",
    "w": 478,
    "h": 640
   },
   {
    "id": "me_v2-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "me_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "me_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "me_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "me_v2-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "me_v2-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "me_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "me_v2-g8",
    "w": 480,
    "h": 640
   }
  ],
  "caption": "dskman, wearing a black foam-front mesh trucker cap, a camel wool overcoat over a cream turtleneck, thick dense dark hair with a strong straight hairline, hair visible at the sides and nape under the cap, night street lit by neon signs, reflections on his face, waist-up, candid photograph"
 },
 {
  "slug": "ltx-me",
  "theme": "myownclone",
  "kind": "Character",
  "group": "My own clone",
  "name": "video identity",
  "meta": "LTX 2.5 \u00b7 versions 2 and 3",
  "note": "Version 2, version 3 at 1200 steps, version 3 final",
  "images": [
   "ltx_me-0",
   "ltx_me-1",
   "ltx_me-2"
  ],
  "outputs": [
   {
    "id": "ltx_me-c0",
    "w": 270,
    "h": 486
   },
   {
    "id": "ltx_me-c1",
    "w": 270,
    "h": 486
   },
   {
    "id": "ltx_me-c2",
    "w": 270,
    "h": 486
   }
  ],
  "specs": [
   {
    "k": "Base model",
    "v": "LTX 2.5"
   },
   {
    "k": "Steps",
    "v": "1800"
   },
   {
    "k": "Training images",
    "v": "63"
   },
   {
    "k": "Rank",
    "v": "64"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "512"
   },
   {
    "k": "Trigger word",
    "v": "dskman"
   }
  ],
  "saved": [
   300,
   600,
   900,
   1200,
   1500,
   1800
  ],
  "total": 1800,
  "gallery": [],
  "caption": "dskman, a man in his thirties wearing a Japanese pro-baseball team cap in black and yellow with a tiger-stripe T emblem and a plain beige fine-knit crew-neck sweater, simple and basic, no jacket, no collar, no logo, thick dense dark hair with a strong straight hairline, hair visible at the sides and nape under the cap, full body at a kitchen counter making coffee, morning light, broad chest and shoulders, athletic build, smooth natural skin, talking calmly to the camera with subtle natural head movement and blinking, candid video"
 },
 {
  "slug": "discuria-dev-v2",
  "theme": "discuria",
  "kind": "Character",
  "group": "Discuria",
  "name": "dev v2",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "discuria_dev_v2-0",
   "discuria_dev_v2-1",
   "discuria_dev_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "devinkseven"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "discuria_dev_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "discuria_dev_v2-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "discuria_dev_v2-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "discuria_dev_v2-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "discuria_dev_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "discuria_dev_v2-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "discuria_dev_v2-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "discuria_dev_v2-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "discuria_dev_v2-g8",
    "w": 640,
    "h": 640
   }
  ],
  "caption": "devinkseven, writing in a notebook, wistful expression, high-angle shot looking down, soft overcast daylight, in a lab bench"
 },
 {
  "slug": "discuria-style-sdxl",
  "theme": "discuria",
  "kind": "Style",
  "group": "Discuria",
  "name": "house style",
  "meta": "SDXL \u00b7 800 steps \u00b7 30 images",
  "note": "Checkpoints at 200, 400, 800 steps",
  "images": [
   "discuria_style_sdxl-0",
   "discuria_style_sdxl-1",
   "discuria_style_sdxl-2"
  ],
  "outputs": [
   {
    "id": "discuria_style_sdxl-c0",
    "w": 640,
    "h": 438
   },
   {
    "id": "discuria_style_sdxl-c1",
    "w": 640,
    "h": 438
   },
   {
    "id": "discuria_style_sdxl-c2",
    "w": 640,
    "h": 438
   }
  ],
  "specs": [
   {
    "k": "Base model",
    "v": "SDXL"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "30"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "5e-05"
   },
   {
    "k": "Resolution",
    "v": "1024"
   },
   {
    "k": "Trigger word",
    "v": "d1scuria style"
   }
  ],
  "saved": [
   200,
   400,
   600,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "discuria_style_sdxl-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "discuria_style_sdxl-g1",
    "w": 516,
    "h": 640
   },
   {
    "id": "discuria_style_sdxl-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "discuria_style_sdxl-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "discuria_style_sdxl-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "discuria_style_sdxl-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "discuria_style_sdxl-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "discuria_style_sdxl-g7",
    "w": 640,
    "h": 640
   },
   {
    "id": "discuria_style_sdxl-g8",
    "w": 640,
    "h": 640
   }
  ],
  "caption": "d1scuria style, ink linework with soft washes on warm cream paper, muted warm palette of tan, olive and ochre, one teal accent, close detail of a folder in a young man's hands and his shoes at a doorway threshold, a teal light on his shoes"
 },
 {
  "slug": "maslow-local-cast",
  "theme": "maslow",
  "kind": "Cast",
  "group": "MASLOW",
  "name": "local cast",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 120 images",
  "note": "Training images",
  "images": [
   "maslow_local_cast-0",
   "maslow_local_cast-1",
   "maslow_local_cast-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "120"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768, 1024"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "maslow_local_cast-g0",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_cast-g1",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_cast-g2",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_cast-g3",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_cast-g4",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_cast-g5",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_cast-g6",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_cast-g7",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_cast-g8",
    "w": 640,
    "h": 366
   }
  ],
  "caption": "evietri, medium reaction shot, listening, mouth closed, alone in frame, centred, in the open-plan Commons floor, bright daylight with teal AINSLEY accent glow"
 },
 {
  "slug": "maslow-local-places",
  "theme": "maslow",
  "kind": "Places",
  "group": "MASLOW",
  "name": "local places",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 143 images",
  "note": "Training images",
  "images": [
   "maslow_local_places-0",
   "maslow_local_places-1",
   "maslow_local_places-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "143"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768, 1024"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "maslow_local_places-g0",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_places-g1",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_places-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "maslow_local_places-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "maslow_local_places-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "maslow_local_places-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "maslow_local_places-g6",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_places-g7",
    "w": 640,
    "h": 366
   },
   {
    "id": "maslow_local_places-g8",
    "w": 640,
    "h": 366
   }
  ],
  "caption": "nourishrmq, hero view of the coffee station, bright daylight, quiet, homely kitchen mood, empty room, no people"
 },
 {
  "slug": "maslow-rich3d-cast-v1",
  "theme": "maslow",
  "kind": "Cast",
  "group": "MASLOW",
  "name": "rich3d cast v1",
  "meta": "Qwen-Image 2.1 \u00b7 3100 steps \u00b7 504 images",
  "note": "Training images",
  "images": [
   "maslow_rich3d_cast_v1-0",
   "maslow_rich3d_cast_v1-1",
   "maslow_rich3d_cast_v1-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "3100"
   },
   {
    "k": "Training images",
    "v": "504"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768, 1024"
   }
  ],
  "saved": [
   1750,
   2000,
   2250,
   2500,
   2750,
   3000,
   3100
  ],
  "total": 3100,
  "gallery": [
   {
    "id": "maslow_rich3d_cast_v1-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_rich3d_cast_v1-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_rich3d_cast_v1-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_rich3d_cast_v1-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_rich3d_cast_v1-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "maslow_rich3d_cast_v1-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_rich3d_cast_v1-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "maslow_rich3d_cast_v1-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "maslow_rich3d_cast_v1-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "maslow_evie, three-quarter, close-up, anger, open-plan office at dusk, rich 3D animation style"
 },
 {
  "slug": "maslow-cast5-v2",
  "theme": "maslow",
  "kind": "Cast",
  "group": "MASLOW",
  "name": "cast of five",
  "meta": "Qwen-Image 2.1 \u00b7 1800 steps \u00b7 308 images",
  "note": "Checkpoints at 250, 600, 1800 steps",
  "images": [
   "maslow_cast5_v2-0",
   "maslow_cast5_v2-1",
   "maslow_cast5_v2-2"
  ],
  "outputs": [
   {
    "id": "maslow_cast5_v2-c0",
    "w": 640,
    "h": 640
   },
   {
    "id": "maslow_cast5_v2-c1",
    "w": 640,
    "h": 640
   },
   {
    "id": "maslow_cast5_v2-c2",
    "w": 640,
    "h": 640
   }
  ],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1800"
   },
   {
    "k": "Training images",
    "v": "308"
   },
   {
    "k": "Rank",
    "v": "64"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768, 1024"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1250,
   1500,
   1750,
   1800
  ],
  "total": 1800,
  "gallery": [
   {
    "id": "maslow_cast5_v2-g0",
    "w": 640,
    "h": 640
   },
   {
    "id": "maslow_cast5_v2-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_cast5_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_cast5_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_cast5_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_cast5_v2-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "maslow_cast5_v2-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "maslow_cast5_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "maslow_cast5_v2-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "maslow_gerry, an elderly white man with short white hair, olive quilted vest over a brown plaid shirt, reading glasses clipped to the vest, low angle, cowboy shot, sceptical, arms crossed, nourish cafe, warm window daylight, rich 3D animation style"
 },
 {
  "slug": "cinecats-bella",
  "theme": "cinecats",
  "kind": "Character",
  "group": "CineCats",
  "name": "bella",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "cinecats_bella-0",
   "cinecats_bella-1",
   "cinecats_bella-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "pomfluffa"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "cinecats_bella-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_bella-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_bella-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_bella-g3",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_bella-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_bella-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_bella-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_bella-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_bella-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "pomfluffa, looking sideways at something off-frame, hopeful sparkle expression, back view looking over the shoulder, warm golden-hour backlight, in a vet waiting room with plastic chairs"
 },
 {
  "slug": "cinecats-biscuit",
  "theme": "cinecats",
  "kind": "Character",
  "group": "CineCats",
  "name": "biscuit",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 40 images",
  "note": "Training images",
  "images": [
   "cinecats_biscuit-0",
   "cinecats_biscuit-1",
   "cinecats_biscuit-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "40"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "biscuitdog"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "cinecats_biscuit-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_biscuit-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_biscuit-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_biscuit-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_biscuit-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_biscuit-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_biscuit-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_biscuit-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_biscuit-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "biscuitdog, lying down with chin on a surface, sad pleading look expression, three-quarter view from the right, soft window light, in a warm shop after hours with a paper banner"
 },
 {
  "slug": "cinecats-chief",
  "theme": "cinecats",
  "kind": "Character",
  "group": "CineCats",
  "name": "chief",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "cinecats_chief-0",
   "cinecats_chief-1",
   "cinecats_chief-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "chiefgrumbo"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "cinecats_chief-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_chief-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_chief-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_chief-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_chief-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_chief-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_chief-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_chief-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_chief-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "chiefgrumbo, turning his back on the camera, weary patience expression, three-quarter view from the left, morning window light, in a rain-streaked shop window with a doormat"
 },
 {
  "slug": "cinecats-gerald",
  "theme": "cinecats",
  "kind": "Character",
  "group": "CineCats",
  "name": "gerald",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "cinecats_gerald-0",
   "cinecats_gerald-1",
   "cinecats_gerald-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "geraldsideye"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "cinecats_gerald-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_gerald-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_gerald-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_gerald-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_gerald-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_gerald-g5",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_gerald-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_gerald-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_gerald-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "geraldsideye, fluffed up against the cold, shifty look expression, three-quarter view from the left, morning window light, in a rooftop edge beside a vent pipe"
 },
 {
  "slug": "cinecats-gus",
  "theme": "cinecats",
  "kind": "Character",
  "group": "CineCats",
  "name": "gus",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "cinecats_gus-0",
   "cinecats_gus-1",
   "cinecats_gus-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "pugcapgus"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "cinecats_gus-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_gus-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_gus-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_gus-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_gus-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_gus-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_gus-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_gus-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_gus-g8",
    "w": 640,
    "h": 640
   }
  ],
  "caption": "pugcapgus, walking toward the camera, guilty look expression, medium shot, moody low-key lighting, in a city rooftop at night with a water tank"
 },
 {
  "slug": "cinecats-live-v3",
  "theme": "cinecats",
  "kind": "Cast",
  "group": "CineCats",
  "name": "live v3",
  "meta": "Qwen-Image 2.1 \u00b7 2500 steps \u00b7 95 images",
  "note": "Training images",
  "images": [
   "cinecats_live_v3-0",
   "cinecats_live_v3-1",
   "cinecats_live_v3-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "2500"
   },
   {
    "k": "Training images",
    "v": "95"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768, 1024"
   }
  ],
  "saved": [
   1000,
   1250,
   1500,
   1750,
   2000,
   2250,
   2500
  ],
  "total": 2500,
  "gallery": [
   {
    "id": "cinecats_live_v3-g0",
    "w": 478,
    "h": 640
   },
   {
    "id": "cinecats_live_v3-g1",
    "w": 478,
    "h": 640
   },
   {
    "id": "cinecats_live_v3-g2",
    "w": 478,
    "h": 640
   },
   {
    "id": "cinecats_live_v3-g3",
    "w": 478,
    "h": 640
   },
   {
    "id": "cinecats_live_v3-g4",
    "w": 478,
    "h": 640
   },
   {
    "id": "cinecats_live_v3-g5",
    "w": 478,
    "h": 640
   },
   {
    "id": "cinecats_live_v3-g6",
    "w": 478,
    "h": 640
   },
   {
    "id": "cinecats_live_v3-g7",
    "w": 478,
    "h": 640
   },
   {
    "id": "cinecats_live_v3-g8",
    "w": 478,
    "h": 640
   }
  ],
  "caption": "lunacat, calm, front view at eye level, on a Toronto apartment sofa by a window with the CN Tower in the distance, candid natural-light photograph"
 },
 {
  "slug": "cinecats-luna",
  "theme": "cinecats",
  "kind": "Character",
  "group": "CineCats",
  "name": "luna",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 40 images",
  "note": "Training images",
  "images": [
   "cinecats_luna-0",
   "cinecats_luna-1",
   "cinecats_luna-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "40"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "lunacat"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "cinecats_luna-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_luna-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_luna-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_luna-g3",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_luna-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_luna-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_luna-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_luna-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_luna-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "lunacat, sitting upright, sleepy half-closed eyes expression, tight close-up of the face at animal eye level, dramatic hard side light, in a bus stop with a lamp post at night"
 },
 {
  "slug": "cinecats-minor-cast-v2",
  "theme": "cinecats",
  "kind": "Cast",
  "group": "CineCats",
  "name": "minor cast v2",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 112 images",
  "note": "Training images",
  "images": [
   "cinecats_minor_cast_v2-0",
   "cinecats_minor_cast_v2-1",
   "cinecats_minor_cast_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "112"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "cinecats_minor_cast_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_minor_cast_v2-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_minor_cast_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_minor_cast_v2-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_minor_cast_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_minor_cast_v2-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_minor_cast_v2-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_minor_cast_v2-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_minor_cast_v2-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "geraldsideye, looking up at the camera, mid-meow open mouth expression, wide shot with the animal small in the room, neon-tinted evening glow, in a quiet library desk with a green lamp"
 },
 {
  "slug": "cinecats-oscy",
  "theme": "cinecats",
  "kind": "Character",
  "group": "CineCats",
  "name": "oscy",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 40 images",
  "note": "Training images",
  "images": [
   "cinecats_oscy-0",
   "cinecats_oscy-1",
   "cinecats_oscy-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "40"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "oscycat"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "cinecats_oscy-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_oscy-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_oscy-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_oscy-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_oscy-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_oscy-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_oscy-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_oscy-g7",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_oscy-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "oscycat, sitting upright, sleepy half-closed eyes expression, tight close-up of the face at animal eye level, dramatic hard side light, in a bus stop with a lamp post at night"
 },
 {
  "slug": "cinecats-places-v2",
  "theme": "cinecats",
  "kind": "Places",
  "group": "CineCats",
  "name": "places v2",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 87 images",
  "note": "Training images",
  "images": [
   "cinecats_places_v2-0",
   "cinecats_places_v2-1",
   "cinecats_places_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "87"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "cinecats_places_v2-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_places_v2-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_places_v2-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_places_v2-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_places_v2-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_places_v2-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_places_v2-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_places_v2-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_places_v2-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "petshopnightlot, low-angle shot looking up, dramatic pool of lamp light"
 },
 {
  "slug": "cinecats-style",
  "theme": "cinecats",
  "kind": "Style",
  "group": "CineCats",
  "name": "style",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 76 images",
  "note": "Training images",
  "images": [
   "cinecats_style-0",
   "cinecats_style-1",
   "cinecats_style-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "76"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "cinecats_style-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_style-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_style-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "cinecats_style-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_style-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_style-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_style-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "cinecats_style-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "cinecats_style-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "cinecatsstylev2, sleeping curled up, hopeful sparkle expression, back view looking over the shoulder, soft window light, in a warm shop after hours with a paper banner"
 },
 {
  "slug": "sifu-mao",
  "theme": "cinecats",
  "kind": "Character",
  "group": "CineCats",
  "name": "sifu mao",
  "meta": "Qwen-Image 2.1 \u00b7 3000 steps \u00b7 100 images",
  "note": "Training images",
  "images": [
   "sifu_mao-0",
   "sifu_mao-1",
   "sifu_mao-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "3000"
   },
   {
    "k": "Training images",
    "v": "100"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768, 1024"
   },
   {
    "k": "Trigger word",
    "v": "sifumao"
   }
  ],
  "saved": [
   1500,
   1750,
   2000,
   2250,
   2500,
   2750,
   3000
  ],
  "total": 3000,
  "gallery": [
   {
    "id": "sifu_mao-g0",
    "w": 478,
    "h": 640
   },
   {
    "id": "sifu_mao-g1",
    "w": 478,
    "h": 640
   },
   {
    "id": "sifu_mao-g2",
    "w": 478,
    "h": 640
   },
   {
    "id": "sifu_mao-g3",
    "w": 478,
    "h": 640
   },
   {
    "id": "sifu_mao-g4",
    "w": 478,
    "h": 640
   },
   {
    "id": "sifu_mao-g5",
    "w": 478,
    "h": 640
   },
   {
    "id": "sifu_mao-g6",
    "w": 478,
    "h": 640
   },
   {
    "id": "sifu_mao-g7",
    "w": 478,
    "h": 640
   },
   {
    "id": "sifu_mao-g8",
    "w": 478,
    "h": 640
   }
  ],
  "caption": "sifumao, playing table tennis in a community hall, paddle raised, focused, wearing a navy velour track jacket with cream frog-button toggles"
 },
 {
  "slug": "chaar-bullock",
  "theme": "chaar",
  "kind": "Character",
  "group": "Chaar",
  "name": "bullock",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "chaar_bullock-0",
   "chaar_bullock-1",
   "chaar_bullock-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "drishwhiteox"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "chaar_bullock-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_bullock-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_bullock-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_bullock-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_bullock-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_bullock-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_bullock-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "chaar_bullock-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_bullock-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "drishwhiteox, resting at a roadside well, weary expression, eye-level medium close-up, rain-lashed night with a single lamp, in a dry stone well at pre-dawn"
 },
 {
  "slug": "chaar-cast",
  "theme": "chaar",
  "kind": "Cast",
  "group": "Chaar",
  "name": "cast",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 108 images",
  "note": "Training images",
  "images": [
   "chaar_cast-0",
   "chaar_cast-1",
   "chaar_cast-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "108"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "chaar_cast-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_cast-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_cast-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_cast-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_cast-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_cast-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_cast-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_cast-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_cast-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "drishnursefan, wiping a brow with a damp cloth, quiet endurance expression, medium shot waist up, golden dawn light, in a mud hut in harsh noon heat"
 },
 {
  "slug": "chaar-channa",
  "theme": "chaar",
  "kind": "Character",
  "group": "Chaar",
  "name": "channa",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 24 images",
  "note": "Training images",
  "images": [
   "chaar_channa-0",
   "chaar_channa-1",
   "chaar_channa-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "24"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "drishchanna"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "chaar_channa-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_channa-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_channa-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_channa-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_channa-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_channa-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_channa-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_channa-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_channa-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "drishchanna, counting a coin pressed into his palm, weathered calm expression, full-body front view, pre-dawn blue mist, in a tiny railway halt at night in heavy rain"
 },
 {
  "slug": "chaar-her",
  "theme": "chaar",
  "kind": "Character",
  "group": "Chaar",
  "name": "her",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "chaar_her-0",
   "chaar_her-1",
   "chaar_her-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "drishcrimson"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "chaar_her-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_her-g5",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_her-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "drishcrimson, sitting very still by a lamp, stricken love expression, tight close-up of the face, pre-dawn blue mist, in stone steps down to a village pond at evening"
 },
 {
  "slug": "chaar-her-young",
  "theme": "chaar",
  "kind": "Character",
  "group": "Chaar",
  "name": "her young",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "chaar_her_young-0",
   "chaar_her_young-1",
   "chaar_her_young-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "drishwhiteborder"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "chaar_her_young-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her_young-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her_young-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_her_young-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her_young-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her_young-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her_young-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her_young-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_her_young-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "drishwhiteborder, running along the village path, bright laughter expression, wide shot, figure small in the frame, pre-dawn blue mist, in beside a village well at dusk"
 },
 {
  "slug": "chaar-nurse",
  "theme": "chaar",
  "kind": "Character",
  "group": "Chaar",
  "name": "nurse",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "chaar_nurse-0",
   "chaar_nurse-1",
   "chaar_nurse-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "drishnursefan"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "chaar_nurse-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_nurse-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_nurse-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_nurse-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_nurse-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_nurse-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_nurse-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_nurse-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_nurse-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "drishnursefan, sitting beside a bed in a dark room, tireless tenderness expression, three-quarter view from the left, dusk with firelight, in a mud hut in harsh noon heat"
 },
 {
  "slug": "chaar-places",
  "theme": "chaar",
  "kind": "Places",
  "group": "Chaar",
  "name": "places",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 72 images",
  "note": "Training images",
  "images": [
   "chaar_places-0",
   "chaar_places-1",
   "chaar_places-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "72"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "chaar_places-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_places-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_places-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_places-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_places-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_places-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_places-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_places-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_places-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "drishnightworld, high-angle overview, deep indigo night with amber lamplight"
 },
 {
  "slug": "chaar-style",
  "theme": "chaar",
  "kind": "Style",
  "group": "Chaar",
  "name": "style",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 140 images",
  "note": "Training images",
  "images": [
   "chaar_style-0",
   "chaar_style-1",
   "chaar_style-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "140"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "chaar_style-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_style-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_style-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_style-g3",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_style-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_style-g5",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_style-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_style-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_style-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "chaardrishyastyle, standing patiently in lamplight, patient expression, back three-quarter view looking over the shoulder, dusk with firelight, in a dirt village road lit by a cart lantern"
 },
 {
  "slug": "chaar-traveller",
  "theme": "chaar",
  "kind": "Character",
  "group": "Chaar",
  "name": "traveller",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "chaar_traveller-0",
   "chaar_traveller-1",
   "chaar_traveller-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "drishtravelr"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "chaar_traveller-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_traveller-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_traveller-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_traveller-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_traveller-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "chaar_traveller-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_traveller-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_traveller-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "chaar_traveller-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "drishtravelr, standing in a doorway backlit by harsh noon light, fragile calm expression, eye-level medium close-up, rain-lashed night with a single lamp, in a mud hut in harsh noon heat"
 },
 {
  "slug": "downline-audience",
  "theme": "downline",
  "kind": "Cast",
  "group": "Downline",
  "name": "audience",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "downline_audience-0",
   "downline_audience-1",
   "downline_audience-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "unbornrows"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "downline_audience-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_audience-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_audience-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_audience-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_audience-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_audience-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_audience-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_audience-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_audience-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "unbornrows, whispering to each other, scandalised expression, wide shot, souls small in the frame, cool fluorescent ceiling light, keep the characters' design and colours exactly as described, in a hotel ballroom with a blank projector screen"
 },
 {
  "slug": "downline-brenda-v2",
  "theme": "downline",
  "kind": "Character",
  "group": "Downline",
  "name": "brenda v2",
  "meta": "Qwen-Image 2.1 \u00b7 900 steps \u00b7 30 images",
  "note": "Training images",
  "images": [
   "downline_brenda_v2-0",
   "downline_brenda_v2-1",
   "downline_brenda_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "900"
   },
   {
    "k": "Training images",
    "v": "30"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "brendabunaudit"
   }
  ],
  "saved": [
   250,
   500,
   750,
   900
  ],
  "total": 900,
  "gallery": [
   {
    "id": "downline_brenda_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_brenda_v2-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_brenda_v2-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_brenda_v2-g3",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_brenda_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_brenda_v2-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_brenda_v2-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_brenda_v2-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_brenda_v2-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "brendabunaudit, adjusting her lanyard, false cheer expression, side profile view, moody low-key lighting, in a hotel elevator lobby"
 },
 {
  "slug": "downline-conference",
  "theme": "downline",
  "kind": "Places",
  "group": "Downline",
  "name": "conference",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 15 images",
  "note": "Training images",
  "images": [
   "downline_conference-0",
   "downline_conference-1",
   "downline_conference-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "15"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "downlineroom"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "downline_conference-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_conference-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_conference-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_conference-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_conference-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_conference-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_conference-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_conference-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_conference-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "downlineroom, three-quarter angle from the left, warm stage light"
 },
 {
  "slug": "downline-gary-v2",
  "theme": "downline",
  "kind": "Character",
  "group": "Downline",
  "name": "gary v2",
  "meta": "Qwen-Image 2.1 \u00b7 900 steps \u00b7 30 images",
  "note": "Training images",
  "images": [
   "downline_gary_v2-0",
   "downline_gary_v2-1",
   "downline_gary_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "900"
   },
   {
    "k": "Training images",
    "v": "30"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "garynavyhead"
   }
  ],
  "saved": [
   250,
   500,
   750,
   900
  ],
  "total": 900,
  "gallery": [
   {
    "id": "downline_gary_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_gary_v2-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_gary_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_gary_v2-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_gary_v2-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_gary_v2-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_gary_v2-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_gary_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_gary_v2-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "garynavyhead, standing alone on stage, tender expression, full-body front view, soft window light, in a dim hotel corridor"
 },
 {
  "slug": "downline-pip-v2",
  "theme": "downline",
  "kind": "Character",
  "group": "Downline",
  "name": "pip v2",
  "meta": "Qwen-Image 2.1 \u00b7 900 steps \u00b7 30 images",
  "note": "Training images",
  "images": [
   "downline_pip_v2-0",
   "downline_pip_v2-1",
   "downline_pip_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "900"
   },
   {
    "k": "Training images",
    "v": "30"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "pipbluesoul"
   }
  ],
  "saved": [
   250,
   500,
   750,
   900
  ],
  "total": 900,
  "gallery": [
   {
    "id": "downline_pip_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_pip_v2-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_pip_v2-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_pip_v2-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_pip_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_pip_v2-g5",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_pip_v2-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "downline_pip_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_pip_v2-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "pipbluesoul, checking a tablet, practised salesman smile expression, three-quarter view from the left, soft overcast daylight, in the empty conference room after the seminar"
 },
 {
  "slug": "downline-places-v2",
  "theme": "downline",
  "kind": "Places",
  "group": "Downline",
  "name": "places v2",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 53 images",
  "note": "Training images",
  "images": [
   "downline_places_v2-0",
   "downline_places_v2-1",
   "downline_places_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "53"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "downline_places_v2-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_places_v2-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_places_v2-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_places_v2-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_places_v2-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_places_v2-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_places_v2-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_places_v2-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_places_v2-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "beigehotelhall, close detail of a key prop, warm stage light"
 },
 {
  "slug": "downline-style",
  "theme": "downline",
  "kind": "Style",
  "group": "Downline",
  "name": "style",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 119 images",
  "note": "Training images",
  "images": [
   "downline_style-0",
   "downline_style-1",
   "downline_style-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "119"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "downline_style-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_style-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_style-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_style-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "downline_style-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_style-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_style-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_style-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "downline_style-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "downlinestylev2, looking at a flipchart together, bored expression, over-the-shoulder medium shot, bright midday sun, keep the characters' design and colours exactly as described, in a small stage with a flipchart and a lectern"
 },
 {
  "slug": "fox-live-car",
  "theme": "foxlive",
  "kind": "Vehicle",
  "group": "Fox Live",
  "name": "car",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "fox_live_car-0",
   "fox_live_car-1",
   "fox_live_car-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "cherryrocket"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "fox_live_car-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_car-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_car-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_car-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_car-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_car-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_car-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_car-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_car-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "cherryrocket, rear three-quarter view, dramatic hard side light"
 },
 {
  "slug": "fox-live-cast-v2",
  "theme": "foxlive",
  "kind": "Cast",
  "group": "Fox Live",
  "name": "cast v2",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 99 images",
  "note": "Training images",
  "images": [
   "fox_live_cast_v2-0",
   "fox_live_cast_v2-1",
   "fox_live_cast_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "99"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "fox_live_cast_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_cast_v2-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_cast_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_cast_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_cast_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_cast_v2-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_cast_v2-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_cast_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_cast_v2-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "brockmekk, carrying a heavy toolbox, gentle smile expression, full-body front view, soft window light, in a grass airstrip beside a farmhouse"
 },
 {
  "slug": "fox-live-crow-v2",
  "theme": "foxlive",
  "kind": "Character",
  "group": "Fox Live",
  "name": "crow v2",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "fox_live_crow_v2-0",
   "fox_live_crow_v2-1",
   "fox_live_crow_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "corvaviat"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "fox_live_crow_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_crow_v2-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_crow_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_crow_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_crow_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_crow_v2-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_crow_v2-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_crow_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_crow_v2-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "corvaviat, swooping low over a field, wry smirk expression, three-quarter view from the right, dramatic hard side light, in a snowy mountain meadow"
 },
 {
  "slug": "fox-live-hr",
  "theme": "foxlive",
  "kind": "Character",
  "group": "Fox Live",
  "name": "hr",
  "meta": "Qwen-Image 2.1 \u00b7 1000 steps \u00b7 40 images",
  "note": "Training images",
  "images": [
   "fox_live_hr-0",
   "fox_live_hr-1",
   "fox_live_hr-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1000"
   },
   {
    "k": "Training images",
    "v": "40"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "1024"
   },
   {
    "k": "Trigger word",
    "v": "foxpilot"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000
  ],
  "total": 1000,
  "gallery": [
   {
    "id": "fox_live_hr-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_hr-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_hr-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_hr-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_hr-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_hr-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_hr-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_hr-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_hr-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "foxpilot, reading a rolled blueprint on a workbench, worried ears back expression, side profile view, cool blue night lighting with rim light, in a village market with stalls and onlooking animals"
 },
 {
  "slug": "fox-live-places",
  "theme": "foxlive",
  "kind": "Places",
  "group": "Fox Live",
  "name": "places",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 60 images",
  "note": "Training images",
  "images": [
   "fox_live_places-0",
   "fox_live_places-1",
   "fox_live_places-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "60"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "fox_live_places-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_places-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_places-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_places-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_places-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_places-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_places-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_places-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_places-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "foxliveworld, eye-level medium shot, dusk blue hour"
 },
 {
  "slug": "fox-live",
  "theme": "foxlive",
  "kind": "Character",
  "group": "Fox Live",
  "name": "the pilot",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 40 images",
  "note": "Training images",
  "images": [
   "fox_live-0",
   "fox_live-1",
   "fox_live-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "40"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "foxpilot"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "fox_live-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "foxpilot, reading a rolled blueprint on a workbench, worried ears back expression, side profile view, cool blue night lighting with rim light, in a village market with stalls and onlooking animals"
 },
 {
  "slug": "fox-live-style",
  "theme": "foxlive",
  "kind": "Style",
  "group": "Fox Live",
  "name": "style",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 60 images",
  "note": "Training images",
  "images": [
   "fox_live_style-0",
   "fox_live_style-1",
   "fox_live_style-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "60"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "fox_live_style-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_style-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_style-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_style-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_style-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_style-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_style-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_style-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "fox_live_style-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "foxlivestyle, symmetrical one-point perspective, night with practical lights"
 },
 {
  "slug": "foxy-roadster-foxy-v2",
  "theme": "foxyroadster",
  "kind": "Character",
  "group": "Foxy Roadster",
  "name": "foxy v2",
  "meta": "Qwen-Image 2.1 \u00b7 1000 steps \u00b7 32 images",
  "note": "Training images",
  "images": [
   "foxy_roadster_foxy_v2-0",
   "foxy_roadster_foxy_v2-1",
   "foxy_roadster_foxy_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1000"
   },
   {
    "k": "Training images",
    "v": "32"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "foxyvolt"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000
  ],
  "total": 1000,
  "gallery": [
   {
    "id": "foxy_roadster_foxy_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "foxy_roadster_foxy_v2-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "foxy_roadster_foxy_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "foxy_roadster_foxy_v2-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "foxy_roadster_foxy_v2-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "foxy_roadster_foxy_v2-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "foxy_roadster_foxy_v2-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "foxy_roadster_foxy_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "foxy_roadster_foxy_v2-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "foxyvolt, hovering mid-air beside a rocket-powered car, cheeky wink expression, side profile view, moody low-key lighting, in a high-tech hangar with steel pipes and overhead strip lights"
 },
 {
  "slug": "foxy-roadster-style",
  "theme": "foxyroadster",
  "kind": "Style",
  "group": "Foxy Roadster",
  "name": "style",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 72 images",
  "note": "Training images",
  "images": [
   "foxy_roadster_style-0",
   "foxy_roadster_style-1",
   "foxy_roadster_style-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "72"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "foxy_roadster_style-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "foxy_roadster_style-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "foxy_roadster_style-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "foxy_roadster_style-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "foxy_roadster_style-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "foxy_roadster_style-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "foxy_roadster_style-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "foxy_roadster_style-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "foxy_roadster_style-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "foxyrdstylev2, high-angle overview, overcast soft light"
 },
 {
  "slug": "roadster-car-v2",
  "theme": "foxyroadster",
  "kind": "Vehicle",
  "group": "Foxy Roadster",
  "name": "roadster car v2",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 24 images",
  "note": "Training images",
  "images": [
   "roadster_car_v2-0",
   "roadster_car_v2-1",
   "roadster_car_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "24"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "silverjetx"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "roadster_car_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "roadster_car_v2-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "roadster_car_v2-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "roadster_car_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "roadster_car_v2-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "roadster_car_v2-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "roadster_car_v2-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "roadster_car_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "roadster_car_v2-g8",
    "w": 640,
    "h": 640
   }
  ],
  "caption": "silverjetx, and two chrome turbojet engines with flame nozzles mounted on the rear deck, reflecting neon signs on wet asphalt, pure side profile, dramatic hard side light, keep the vehicle's design, colours and details exactly as described, in a neon-lit night garage"
 },
 {
  "slug": "roadster-places-v2",
  "theme": "foxyroadster",
  "kind": "Places",
  "group": "Foxy Roadster",
  "name": "roadster places v2",
  "meta": "Qwen-Image 2.1 \u00b7 1000 steps \u00b7 34 images",
  "note": "Training images",
  "images": [
   "roadster_places_v2-0",
   "roadster_places_v2-1",
   "roadster_places_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1000"
   },
   {
    "k": "Training images",
    "v": "34"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000
  ],
  "total": 1000,
  "gallery": [
   {
    "id": "roadster_places_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "roadster_places_v2-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "roadster_places_v2-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "roadster_places_v2-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "roadster_places_v2-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "roadster_places_v2-g5",
    "w": 640,
    "h": 640
   },
   {
    "id": "roadster_places_v2-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "roadster_places_v2-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "roadster_places_v2-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "skyyardworld, close detail of a key prop, stormy dramatic light"
 },
 {
  "slug": "meera-cast-v2",
  "theme": "meera",
  "kind": "Cast",
  "group": "Meera",
  "name": "meera cast v2",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 99 images",
  "note": "Training images",
  "images": [
   "meera_cast_v2-0",
   "meera_cast_v2-1",
   "meera_cast_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "99"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "meera_cast_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_cast_v2-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_cast_v2-g2",
    "w": 640,
    "h": 640
   },
   {
    "id": "meera_cast_v2-g3",
    "w": 640,
    "h": 640
   },
   {
    "id": "meera_cast_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_cast_v2-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_cast_v2-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_cast_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_cast_v2-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "gharteachergreen, holding a red umbrella in rain, hopeful first smile expression, low-angle hero shot looking up, warm golden-hour backlight, in a village kitchen with a clay stove and brass pots"
 },
 {
  "slug": "meera-dadi-v2",
  "theme": "meera",
  "kind": "Character",
  "group": "Meera",
  "name": "meera dadi v2",
  "meta": "Qwen-Image 2.1 \u00b7 1000 steps \u00b7 32 images",
  "note": "Training images",
  "images": [
   "meera_dadi_v2-0",
   "meera_dadi_v2-1",
   "meera_dadi_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1000"
   },
   {
    "k": "Training images",
    "v": "32"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "gharmaroondadi"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000
  ],
  "total": 1000,
  "gallery": [
   {
    "id": "meera_dadi_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_dadi_v2-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "meera_dadi_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_dadi_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_dadi_v2-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "meera_dadi_v2-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_dadi_v2-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_dadi_v2-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_dadi_v2-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "gharmaroondadi, listening to a phone, wide curious eyes expression, eye-level medium close-up, cool blue night lighting with rim light, in a stone path in a himalayan hill village in monsoon rain"
 },
 {
  "slug": "meera-places",
  "theme": "meera",
  "kind": "Places",
  "group": "Meera",
  "name": "meera places",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 45 images",
  "note": "Training images",
  "images": [
   "meera_places-0",
   "meera_places-1",
   "meera_places-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "45"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "meera_places-g0",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_places-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "meera_places-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_places-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_places-g4",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_places-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_places-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_places-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_places-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "garhplace, three-quarter angle from the right, morning mist"
 },
 {
  "slug": "meera",
  "theme": "meera",
  "kind": "Character",
  "group": "Meera",
  "name": "meera",
  "meta": "Qwen-Image 2.1 \u00b7 1000 steps \u00b7 35 images",
  "note": "Training images",
  "images": [
   "meera-0",
   "meera-1",
   "meera-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1000"
   },
   {
    "k": "Training images",
    "v": "35"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "meeragarh"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000
  ],
  "total": 1000,
  "gallery": [
   {
    "id": "meera-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "meera-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "meera-g7",
    "w": 640,
    "h": 640
   },
   {
    "id": "meera-g8",
    "w": 640,
    "h": 640
   }
  ],
  "caption": "meeragarh, raising one hand, wide curious eyes expression, eye-level medium close-up, cool blue night lighting with rim light, in a stone path in a himalayan hill village in monsoon rain"
 },
 {
  "slug": "meera-teacher-v2",
  "theme": "meera",
  "kind": "Character",
  "group": "Meera",
  "name": "meera teacher v2",
  "meta": "Qwen-Image 2.1 \u00b7 1000 steps \u00b7 32 images",
  "note": "Training images",
  "images": [
   "meera_teacher_v2-0",
   "meera_teacher_v2-1",
   "meera_teacher_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1000"
   },
   {
    "k": "Training images",
    "v": "32"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "gharteachergreen"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000
  ],
  "total": 1000,
  "gallery": [
   {
    "id": "meera_teacher_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_teacher_v2-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "meera_teacher_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_teacher_v2-g3",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_teacher_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_teacher_v2-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_teacher_v2-g6",
    "w": 640,
    "h": 357
   },
   {
    "id": "meera_teacher_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "meera_teacher_v2-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "gharteachergreen, holding a red umbrella in rain, hopeful first smile expression, low-angle hero shot looking up, warm golden-hour backlight, in a village kitchen with a clay stove and brass pots"
 },
 {
  "slug": "kaliyug-narad-cast",
  "theme": "kaliyug",
  "kind": "Cast",
  "group": "Kaliyug",
  "name": "narad cast",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 56 images",
  "note": "Training images",
  "images": [
   "kaliyug_narad_cast-0",
   "kaliyug_narad_cast-1",
   "kaliyug_narad_cast-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "56"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "kaliyug_narad_cast-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_cast-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_cast-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_cast-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_cast-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_cast-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_cast-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_cast-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_cast-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "naradhalohood, standing on a metro platform, knowing smirk expression, full-body front view, cold neon, in a metro station platform"
 },
 {
  "slug": "kaliyug-narad-modern",
  "theme": "kaliyug",
  "kind": "Character",
  "group": "Kaliyug",
  "name": "narad modern",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "kaliyug_narad_modern-0",
   "kaliyug_narad_modern-1",
   "kaliyug_narad_modern-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "naradhalohood"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "kaliyug_narad_modern-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_modern-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_modern-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_modern-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_modern-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_modern-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_modern-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_modern-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_modern-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "naradhalohood, walking through a glass office corridor, wry amusement expression, side profile view, golden dusk, in a glass office corridor at night"
 },
 {
  "slug": "kaliyug-narad-mythic",
  "theme": "kaliyug",
  "kind": "Character",
  "group": "Kaliyug",
  "name": "narad mythic",
  "meta": "Qwen-Image 2.1 \u00b7 800 steps \u00b7 28 images",
  "note": "Training images",
  "images": [
   "kaliyug_narad_mythic-0",
   "kaliyug_narad_mythic-1",
   "kaliyug_narad_mythic-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "800"
   },
   {
    "k": "Training images",
    "v": "28"
   },
   {
    "k": "Rank",
    "v": "32"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "naradsaffron"
   }
  ],
  "saved": [
   250,
   500,
   750,
   800
  ],
  "total": 800,
  "gallery": [
   {
    "id": "kaliyug_narad_mythic-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_mythic-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_mythic-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_mythic-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_mythic-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_mythic-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_mythic-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_mythic-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_narad_mythic-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "naradsaffron, standing at a palace gate at dusk, feigned innocence expression, wide shot with the character small in a large space, harsh noon with long shadows, in a cloud-palace gate"
 },
 {
  "slug": "kaliyug-style-v2",
  "theme": "kaliyug",
  "kind": "Style",
  "group": "Kaliyug",
  "name": "style v2",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 100 images",
  "note": "Training images",
  "images": [
   "kaliyug_style_v2-0",
   "kaliyug_style_v2-1",
   "kaliyug_style_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "100"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "kaliyug_style_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_style_v2-g1",
    "w": 640,
    "h": 357
   },
   {
    "id": "kaliyug_style_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_style_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_style_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_style_v2-g5",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_style_v2-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "kaliyug_style_v2-g7",
    "w": 640,
    "h": 640
   },
   {
    "id": "kaliyug_style_v2-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "kaliyugstylev2, leaning toward a listener to share a secret, mischievous smile expression, side profile view, ink-dark night with saffron light, in a stone temple courtyard"
 },
 {
  "slug": "doodle-reels-style-v2",
  "theme": "styles",
  "kind": "Style",
  "group": "Styles",
  "name": "doodle reels style v2",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 48 images",
  "note": "Training images",
  "images": [
   "doodle_reels_style_v2-0",
   "doodle_reels_style_v2-1",
   "doodle_reels_style_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "48"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "doodlereelstylev2"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "doodle_reels_style_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "doodle_reels_style_v2-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "doodle_reels_style_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "doodle_reels_style_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "doodle_reels_style_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "doodle_reels_style_v2-g5",
    "w": 640,
    "h": 640
   },
   {
    "id": "doodle_reels_style_v2-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "doodle_reels_style_v2-g7",
    "w": 640,
    "h": 640
   },
   {
    "id": "doodle_reels_style_v2-g8",
    "w": 640,
    "h": 640
   }
  ],
  "caption": "doodlereelstylev2, a giant ear listening to a whisper, three-quarter angle from the right, flat with a teal accent"
 },
 {
  "slug": "garhwali-style",
  "theme": "styles",
  "kind": "Style",
  "group": "Styles",
  "name": "garhwali style",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 120 images",
  "note": "Training images",
  "images": [
   "garhwali_style-0",
   "garhwali_style-1",
   "garhwali_style-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "120"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1200
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "garhwali_style-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "garhwali_style-g1",
    "w": 357,
    "h": 640
   },
   {
    "id": "garhwali_style-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "garhwali_style-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "garhwali_style-g4",
    "w": 640,
    "h": 640
   },
   {
    "id": "garhwali_style-g5",
    "w": 640,
    "h": 357
   },
   {
    "id": "garhwali_style-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "garhwali_style-g7",
    "w": 640,
    "h": 357
   },
   {
    "id": "garhwali_style-g8",
    "w": 357,
    "h": 640
   }
  ],
  "caption": "garhwalistylev2, ground-level view, golden afternoon light"
 },
 {
  "slug": "rivet-style-v2",
  "theme": "styles",
  "kind": "Style",
  "group": "Styles",
  "name": "rivet style v2",
  "meta": "Qwen-Image 2.1 \u00b7 1100 steps \u00b7 38 images",
  "note": "Training images",
  "images": [
   "rivet_style_v2-0",
   "rivet_style_v2-1",
   "rivet_style_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1100"
   },
   {
    "k": "Training images",
    "v": "38"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "rivetstylev2"
   }
  ],
  "saved": [
   250,
   500,
   750,
   1000,
   1100
  ],
  "total": 1100,
  "gallery": [
   {
    "id": "rivet_style_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "rivet_style_v2-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "rivet_style_v2-g2",
    "w": 640,
    "h": 357
   },
   {
    "id": "rivet_style_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "rivet_style_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "rivet_style_v2-g5",
    "w": 640,
    "h": 640
   },
   {
    "id": "rivet_style_v2-g6",
    "w": 357,
    "h": 640
   },
   {
    "id": "rivet_style_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "rivet_style_v2-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "rivetstylev2, two co-founders arguing in a parked car at night, high-angle overview, pale dawn light"
 },
 {
  "slug": "sense-style-v2",
  "theme": "styles",
  "kind": "Style",
  "group": "Styles",
  "name": "sense style v2",
  "meta": "Qwen-Image 2.1 \u00b7 1200 steps \u00b7 39 images",
  "note": "Training images",
  "images": [
   "sense_style_v2-0",
   "sense_style_v2-1",
   "sense_style_v2-2"
  ],
  "outputs": [],
  "specs": [
   {
    "k": "Base model",
    "v": "Qwen-Image 2.1"
   },
   {
    "k": "Steps",
    "v": "1200"
   },
   {
    "k": "Training images",
    "v": "39"
   },
   {
    "k": "Rank",
    "v": "16"
   },
   {
    "k": "Learning rate",
    "v": "0.0001"
   },
   {
    "k": "Resolution",
    "v": "768"
   },
   {
    "k": "Trigger word",
    "v": "sensestylev2"
   }
  ],
  "saved": [
   250,
   500
  ],
  "total": 1200,
  "gallery": [
   {
    "id": "sense_style_v2-g0",
    "w": 357,
    "h": 640
   },
   {
    "id": "sense_style_v2-g1",
    "w": 640,
    "h": 640
   },
   {
    "id": "sense_style_v2-g2",
    "w": 357,
    "h": 640
   },
   {
    "id": "sense_style_v2-g3",
    "w": 357,
    "h": 640
   },
   {
    "id": "sense_style_v2-g4",
    "w": 357,
    "h": 640
   },
   {
    "id": "sense_style_v2-g5",
    "w": 640,
    "h": 640
   },
   {
    "id": "sense_style_v2-g6",
    "w": 640,
    "h": 640
   },
   {
    "id": "sense_style_v2-g7",
    "w": 357,
    "h": 640
   },
   {
    "id": "sense_style_v2-g8",
    "w": 640,
    "h": 357
   }
  ],
  "caption": "sensestylev2, a clock tower casting a shadow across a sleeping city, three-quarter angle from the left, teal and amber dusk"
 }
];
