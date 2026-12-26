export type Station = {
  id: string;
  name: string;
  does: string;
  broke: string;
  refined: string;
};

export const STATIONS: Station[] = [
  {
    id: "data",
    name: "Data",
    does: "48 minutes of my own reading, cut into 230 clean clips for the voice. Varied stills and clips of me for the video model.",
    broke: "A newer video dataset had 54 clips, but 48 were near-still shots at one desk.",
    refined: "Variety beats count. Keep the 21 varied sources, add new places and framings, remove logos before training.",
  },
  {
    id: "lora",
    name: "Identity LoRA",
    does: "A small adapter trained on top of an open video model (LTX) so the same person holds across shots.",
    broke: "Version 4 barely bound the face. At 300 and 600 steps it matched no adapter at all; at full strength it drifted off the subject.",
    refined: "Version 3 stays in production. Every new version is compared side by side on the same four prompts before it replaces anything.",
  },
  {
    id: "still",
    name: "Start still",
    does: "Each take starts from one still that fixes the face, clothes, light and set.",
    broke: "Editing an edited image thinned the face a little each time. A green shirt on a green wall melted into the background.",
    refined: "Every still is one edit from the same master, then checked for likeness, contrast and light before any video is made.",
  },
  {
    id: "voice",
    name: "Voice",
    does: "Voice cloning on my own machines, compared by a speaker-match score and by ear.",
    broke: "Fine-tunes scored 0.58 to 0.63. One trained on converted audio learned the converter's artefacts.",
    refined: "Zero-shot with a clean reference scored 0.65. Two real recordings of me score about 0.75.",
  },
  {
    id: "video",
    name: "Talking video",
    does: "The video is generated to the narration: audio in, lips and gestures out. 6 seconds takes 5.4 GPU minutes.",
    broke: "Lip sync collapsed whenever the audio was shorter than the video. The sync score fell to about 2.",
    refined: "Pad the model's copy of the audio to whole seconds. Scores returned to 8.6 to 9.5. Takes of 15 to 40 seconds kept the face.",
  },
  {
    id: "upscale",
    name: "Upscale",
    does: "Small renders are brought up to delivery size.",
    broke: "A face-only restorer was three times faster than full frame, but deepened the lines around the mouth.",
    refined: "Dropped for the host's face. A light per-frame upscaler on the DGX, a video super-resolution pass on the 4090.",
  },
  {
    id: "qa",
    name: "QA and cut",
    does: "A lip-sync meter, a 2x crop of the mouth and a frame sheet, before a take reaches the edit.",
    broke: "A contact sheet hid bad mouths and slow push-ins that only showed in motion.",
    refined: "Watch the output, not the intent. Patch the bad window of a long take instead of re-rolling all of it.",
  },
];
