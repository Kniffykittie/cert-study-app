// GENERATED from the stillness check (Phase 215): teacher marks + their cue words, merged into the lesson beats by
// src/data/guides/lessons.js. Coordinates are scene units (desktop) with phone overrides in `p` (null = desktop only).
// Regenerate with the scratchpad genmarks.mjs after re-recording or moving things; never hand-edit positions blindly.
const MARKS = {
 "title2-0": {
  "cues": {
   "mk0_1": "request"
  },
  "marks": [
   {
    "cue": "mk0_1",
    "kind": "underline",
    "x": 186,
    "y": 213,
    "w": 588,
    "h": 81,
    "p": {
     "x": 49,
     "y": 265,
     "w": 442,
     "h": 59
    },
    "delay": 0.1
   }
  ]
 },
 "layer3-4": {
  "cues": {
   "mk4_1": "own",
   "mk4_2": "north",
   "mk4_3": "where"
  },
  "marks": [
   {
    "cue": "mk4_1",
    "kind": "circle",
    "x": 578,
    "y": 79,
    "w": 137,
    "h": 22,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mk4_2",
    "kind": "circle",
    "x": 578,
    "y": 111,
    "w": 103,
    "h": 22,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mk4_3",
    "kind": "box",
    "x": 760,
    "y": 79,
    "w": 137,
    "h": 84,
    "p": {
     "x": 300,
     "y": 61,
     "w": 136,
     "h": 78
    },
    "delay": 0.1
   }
  ]
 },
 "layer3-5": {
  "cues": {
   "mk5_1": "matches#2",
   "mx5_1": "default#2",
   "mx5_2": "wins"
  },
  "marks": [
   {
    "cue": "mk5_1",
    "kind": "circle",
    "x": 760,
    "y": 111,
    "w": 129,
    "h": 20,
    "p": {
     "x": 300,
     "y": 89,
     "w": 129,
     "h": 22
    },
    "delay": 0.1
   },
   {
    "cue": "mx5_1",
    "kind": "circle",
    "x": 578,
    "y": 143,
    "w": 121,
    "h": 22,
    "p": {
     "x": 48,
     "y": 117,
     "w": 121,
     "h": 22
    },
    "delay": 0.1
   },
   {
    "cue": "mx5_2",
    "kind": "note",
    "text": "Most specific match wins",
    "x": 610,
    "y": 500,
    "p": {
     "x": 270,
     "y": 640,
     "s": 19
    },
    "delay": 0.1
   }
  ]
 },
 "ip-fields-3": {
  "cues": {
   "mk3_1": "sixtyone",
   "mu3_2": "private",
   "mu3_3": "nat",
   "mx3_1": "destination",
   "mx3_2": "source"
  },
  "marks": [
   {
    "cue": "mu3_3",
    "kind": "note",
    "text": "NAT: the private source becomes a public IP",
    "x": 480,
    "y": 480,
    "p": {
     "x": 270,
     "y": 600,
     "s": 19,
     "text": "NAT: private source\nbecomes a public IP"
    },
    "delay": 0.1
   },
   {
    "cue": "mk3_1",
    "kind": "circle",
    "x": 662,
    "y": 212,
    "w": 24,
    "h": 24,
    "p": {
     "x": 244,
     "y": 238,
     "w": 23,
     "h": 23
    },
    "delay": 0.1,
    "out": "mu3_2"
   },
   {
    "cue": "mu3_2",
    "kind": "underline",
    "x": 344,
    "y": 312,
    "w": 156,
    "h": 24,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mx3_1",
    "kind": "circle",
    "x": 662,
    "y": 362,
    "w": 144,
    "h": 24,
    "p": null,
    "delay": 0.1,
    "out": "mu3_3"
   },
   {
    "cue": "mx3_2",
    "kind": "circle",
    "x": 662,
    "y": 312,
    "w": 180,
    "h": 24,
    "p": {
     "x": 244,
     "y": 371,
     "w": 171,
     "h": 23
    },
    "delay": 0.1
   }
  ]
 },
 "hop-1": {
  "cues": {
   "mk1_2": "learn",
   "mk1_3": "gateway"
  },
  "marks": [
   {
    "cue": "mk1_2",
    "kind": "underline",
    "x": 288,
    "y": 268,
    "w": 141,
    "h": 24,
    "p": {
     "x": 106,
     "y": 430,
     "w": 134,
     "h": 22
    },
    "delay": 0.1
   },
   {
    "cue": "mk1_3",
    "kind": "circle",
    "x": 452,
    "y": 92,
    "w": 56,
    "h": 56,
    "p": null,
    "delay": 0.1
   }
  ]
 },
 "layer4-2": {
  "cues": {
   "mk2_2": "tabs",
   "mk2_3": "socket"
  },
  "marks": [
   {
    "cue": "mk2_2",
    "kind": "circle",
    "x": 64,
    "y": 264,
    "w": 113,
    "h": 91,
    "p": {
     "x": 68,
     "y": 70,
     "w": 196,
     "h": 52
    },
    "delay": 0.1
   },
   {
    "cue": "mk2_3",
    "kind": "underline",
    "x": 527,
    "y": 95,
    "w": 276,
    "h": 24,
    "p": {
     "x": 132,
     "y": 216,
     "w": 276,
     "h": 25
    },
    "delay": 0.1
   }
  ]
 },
 "layer4-3": {
  "cues": {
   "mk3_1": "protocols",
   "mk3_3": "talk",
   "mk3_5": "yours"
  },
  "marks": [
   {
    "cue": "mk3_1",
    "kind": "underline",
    "x": 88,
    "y": 31,
    "w": 44,
    "h": 24,
    "p": {
     "x": 248,
     "y": 29,
     "w": 44,
     "h": 24
    },
    "delay": 0.1
   },
   {
    "cue": "mk3_3",
    "kind": "circle",
    "x": 429,
    "y": 99,
    "w": 42,
    "h": 24,
    "p": {
     "x": 249,
     "y": 121,
     "w": 42,
     "h": 23
    },
    "delay": 0.1
   },
   {
    "cue": "mk3_5",
    "kind": "circle",
    "x": 428,
    "y": 219,
    "w": 44,
    "h": 24,
    "p": {
     "x": 248,
     "y": 253,
     "w": 44,
     "h": 23
    },
    "delay": 0.1
   }
  ]
 },
 "tcp-fields-3": {
  "cues": {
   "mk3_1": "swapped",
   "mk3_2": "thousand",
   "mk3_3": "acknowledgment"
  },
  "marks": [
   {
    "cue": "mk3_1",
    "kind": "circle",
    "x": 344,
    "y": 212,
    "w": 24,
    "h": 24,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mk3_2",
    "kind": "circle",
    "x": 662,
    "y": 212,
    "w": 60,
    "h": 24,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mk3_3",
    "kind": "circle",
    "x": 662,
    "y": 312,
    "w": 48,
    "h": 24,
    "p": {
     "x": 244,
     "y": 371,
     "w": 46,
     "h": 23
    },
    "delay": 0.1
   }
  ]
 },
 "upper-1": {
  "cues": {
   "mk1_1": "drops",
   "mk1_2": "save#2",
   "mk1_3": "resumes"
  },
  "marks": [
   {
    "cue": "mk1_1",
    "kind": "circle",
    "x": 440,
    "y": 337,
    "w": 123,
    "h": 22,
    "p": {
     "x": 80,
     "y": 517,
     "w": 123,
     "h": 22
    },
    "delay": 0.1
   },
   {
    "cue": "mk1_2",
    "kind": "circle",
    "x": 612,
    "y": 407,
    "w": 97,
    "h": 22,
    "p": {
     "x": 232,
     "y": 587,
     "w": 97,
     "h": 22
    },
    "delay": 0.1
   },
   {
    "cue": "mk1_3",
    "kind": "circle",
    "x": 894,
    "y": 370,
    "w": 16,
    "h": 20,
    "p": {
     "x": 456,
     "y": 516,
     "w": 16,
     "h": 22
    },
    "delay": 0.1
   }
  ]
 },
 "upper-2": {
  "cues": {
   "mk2_1": "compressing",
   "mk2_2": "https"
  },
  "marks": [
   {
    "cue": "mk2_1",
    "kind": "circle",
    "x": 461,
    "y": 317,
    "w": 128,
    "h": 24,
    "p": {
     "x": 79,
     "y": 528,
     "w": 128,
     "h": 23
    },
    "delay": 0.1
   },
   {
    "cue": "mk2_2",
    "kind": "circle",
    "x": 735,
    "y": 317,
    "w": 104,
    "h": 24,
    "p": {
     "x": 345,
     "y": 528,
     "w": 104,
     "h": 23
    },
    "delay": 0.1
   }
  ]
 },
 "upper-4": {
  "cues": {
   "mk4_2": "browser",
   "mk4_3": "seven"
  },
  "marks": [
   {
    "cue": "mk4_2",
    "kind": "circle",
    "x": 556,
    "y": 370,
    "w": 189,
    "h": 25,
    "p": {
     "x": 175,
     "y": 540,
     "w": 190,
     "h": 25
    },
    "delay": 0.1
   },
   {
    "cue": "mk4_3",
    "kind": "circle",
    "x": 96,
    "y": 75,
    "w": 113,
    "h": 23,
    "p": {
     "x": 62,
     "y": 35,
     "w": 103,
     "h": 21
    },
    "delay": 0.1
   }
  ]
 },
 "troubleshoot-6": {
  "cues": {
   "mk6_1": "own",
   "mk6_3": "three"
  },
  "marks": [
   {
    "cue": "mk6_1",
    "kind": "underline",
    "x": 422,
    "y": 216,
    "w": 295,
    "h": 25,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mk6_3",
    "kind": "circle",
    "x": 96,
    "y": 318,
    "w": 89,
    "h": 25,
    "p": {
     "x": 76,
     "y": 291,
     "w": 83,
     "h": 23
    },
    "delay": 0.1
   }
  ]
 },
 "layer3-1": {
  "cues": {
   "mt1_1": "picture",
   "mt1_2": "builds"
  },
  "marks": [
   {
    "cue": "mt1_1",
    "kind": "box",
    "x": 279,
    "y": 137,
    "w": 436,
    "h": 24,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mt1_2",
    "kind": "underline",
    "x": 240,
    "y": 71,
    "w": 265,
    "h": 51,
    "p": {
     "x": 83,
     "y": 67,
     "w": 217,
     "h": 42
    },
    "delay": 0.1
   }
  ]
 },
 "layer3-2": {
  "cues": {
   "mu2_1": "part"
  },
  "marks": [
   {
    "cue": "mu2_1",
    "kind": "circle",
    "x": 279,
    "y": 137,
    "w": 190,
    "h": 24,
    "p": {
     "x": 100,
     "y": 127,
     "w": 173,
     "h": 22
    },
    "delay": 0.1
   }
  ]
 },
 "layer3-3": {
  "cues": {
   "mt3_1": "pc",
   "mt3_2": "another",
   "mt3_3": "thing"
  },
  "marks": [
   {
    "cue": "mt3_1",
    "kind": "circle",
    "x": 64,
    "y": 330,
    "w": 113,
    "h": 25,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mt3_2",
    "kind": "circle",
    "x": 787,
    "y": 217,
    "w": 126,
    "h": 24,
    "p": {
     "x": 288,
     "y": 179,
     "w": 114,
     "h": 22
    },
    "delay": 0.1
   },
   {
    "cue": "mt3_3",
    "kind": "circle",
    "x": 625,
    "y": 330,
    "w": 71,
    "h": 25,
    "p": null,
    "delay": 0.1
   }
  ]
 },
 "ip-fields-0": {
  "cues": {
   "mu0_1": "wireshark"
  },
  "marks": [
   {
    "cue": "mu0_1",
    "kind": "note",
    "text": "Wireshark = a capture tool",
    "x": 480,
    "y": 320,
    "p": {
     "x": 270,
     "y": 400,
     "s": 19
    },
    "delay": 0.1
   }
  ]
 },
 "ip-fields-1": {
  "cues": {
   "mt1_1": "tcp",
   "mu1_1": "windows"
  },
  "marks": [
   {
    "cue": "mu1_1",
    "kind": "note",
    "text": "Windows PCs start at TTL 128",
    "x": 480,
    "y": 330,
    "p": {
     "x": 270,
     "y": 420,
     "s": 19
    },
    "delay": 0.1
   },
   {
    "cue": "mt1_1",
    "kind": "circle",
    "x": 344,
    "y": 262,
    "w": 84,
    "h": 24,
    "p": {
     "x": 244,
     "y": 304,
     "w": 80,
     "h": 23
    },
    "delay": 0.1
   }
  ]
 },
 "layer4-1": {
  "cues": {
   "mt1_1": "sharing"
  },
  "marks": [
   {
    "cue": "mt1_1",
    "kind": "circle",
    "x": 465,
    "y": 403,
    "w": 40,
    "h": 26,
    "p": {
     "x": 70,
     "y": 506,
     "w": 40,
     "h": 25
    },
    "delay": 1.3
   }
  ]
 },
 "layer4-6": {
  "cues": {
   "mt6_1": "udp",
   "mt6_2": "voice",
   "mu6_2": "names"
  },
  "marks": [
   {
    "cue": "mu6_2",
    "kind": "note",
    "text": "DNS: names → IP addresses",
    "x": 688,
    "y": 370,
    "p": {
     "x": 270,
     "y": 450,
     "s": 19
    },
    "delay": 0.1
   },
   {
    "cue": "mt6_1",
    "kind": "circle",
    "x": 665,
    "y": 131,
    "w": 51,
    "h": 27,
    "p": {
     "x": 375,
     "y": 102,
     "w": 50,
     "h": 25
    },
    "delay": 0.1
   },
   {
    "cue": "mt6_2",
    "kind": "underline",
    "x": 641,
    "y": 206,
    "w": 98,
    "h": 25,
    "p": {
     "x": 350,
     "y": 176,
     "w": 100,
     "h": 25
    },
    "delay": 0.1
   }
  ]
 },
 "tcp-fields-0": {
  "cues": {
   "mt0_1": "header"
  },
  "marks": [
   {
    "cue": "mt0_1",
    "kind": "underline",
    "x": 52,
    "y": 44,
    "w": 332,
    "h": 32,
    "p": {
     "x": 28,
     "y": 39,
     "w": 285,
     "h": 27
    },
    "delay": 0.1
   }
  ]
 },
 "tcp-fields-2": {
  "cues": {
   "mt2_1": "sender",
   "mu2_1": "window",
   "mu2_2": "flow"
  },
  "marks": [
   {
    "cue": "mu2_2",
    "kind": "note",
    "text": "Flow control: a busy receiver shrinks its window",
    "x": 480,
    "y": 490,
    "p": {
     "x": 270,
     "y": 600,
     "s": 19,
     "text": "Flow control: a busy\nreceiver shrinks its window"
    },
    "delay": 0.1
   },
   {
    "cue": "mt2_1",
    "kind": "underline",
    "x": 344,
    "y": 412,
    "w": 72,
    "h": 24,
    "p": {
     "x": 244,
     "y": 504,
     "w": 69,
     "h": 23
    },
    "delay": 0.1
   },
   {
    "cue": "mu2_1",
    "kind": "circle",
    "x": 344,
    "y": 412,
    "w": 72,
    "h": 24,
    "p": {
     "x": 244,
     "y": 504,
     "w": 69,
     "h": 23
    },
    "delay": 0.1
   }
  ]
 },
 "tcp-fields-4": {
  "cues": {
   "mt4_1": "segment",
   "mt4_2": "easy"
  },
  "marks": [
   {
    "cue": "mt4_1",
    "kind": "underline",
    "x": 251,
    "y": 465,
    "w": 458,
    "h": 24,
    "p": {
     "x": 97,
     "y": 567,
     "w": 346,
     "h": 22
    },
    "delay": 0.1
   },
   {
    "cue": "mt4_2",
    "kind": "box",
    "x": 251,
    "y": 465,
    "w": 458,
    "h": 24,
    "p": {
     "x": 97,
     "y": 567,
     "w": 346,
     "h": 22
    },
    "delay": 0.1
   }
  ]
 },
 "upper-0": {
  "cues": {
   "mt0_1": "protocols",
   "mx0_1": "exam"
  },
  "marks": [
   {
    "cue": "mt0_1",
    "kind": "circle",
    "x": 96,
    "y": 75,
    "w": 113,
    "h": 23,
    "p": {
     "x": 62,
     "y": 35,
     "w": 103,
     "h": 21
    },
    "delay": 0.1
   },
   {
    "cue": "mx0_1",
    "kind": "note",
    "text": "Exam: name the layer for each job",
    "x": 640,
    "y": 470,
    "p": {
     "x": 270,
     "y": 620,
     "s": 19
    },
    "delay": 0.1
   }
  ]
 },
 "decap-0": {
  "cues": {
   "mt0_1": "header",
   "mt0_2": "rest"
  },
  "marks": [
   {
    "cue": "mt0_1",
    "kind": "circle",
    "x": 412,
    "y": 468,
    "w": 44,
    "h": 20,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mt0_2",
    "kind": "box",
    "x": 493,
    "y": 468,
    "w": 226,
    "h": 20,
    "p": null,
    "delay": 0.1
   }
  ]
 },
 "troubleshoot-1": {
  "cues": {
   "mt1_1": "middle",
   "mt1_3": "bottomup#2",
   "mu1_1": "firewalls"
  },
  "marks": [
   {
    "cue": "mu1_1",
    "kind": "note",
    "text": "A failed ping isn't proof: firewalls block it",
    "x": 620,
    "y": 470,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mt1_1",
    "kind": "underline",
    "x": 470,
    "y": 377,
    "w": 273,
    "h": 24,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mt1_3",
    "kind": "circle",
    "x": 470,
    "y": 124,
    "w": 121,
    "h": 28,
    "p": null,
    "delay": 0.1
   }
  ]
 },
 "tcpip-0": {
  "cues": {
   "mt0_1": "application"
  },
  "marks": [
   {
    "cue": "mt0_1",
    "kind": "underline",
    "x": 155,
    "y": 38,
    "w": 140,
    "h": 25,
    "p": {
     "x": 68,
     "y": 38,
     "w": 140,
     "h": 26
    },
    "delay": 0.1
   }
  ]
 },
 "plan2-1": {
  "cues": {
   "mu1_1": "labs",
   "mu1_2": "before"
  },
  "marks": [
   {
    "cue": "mu1_2",
    "kind": "note",
    "text": "Do Lab 1 before Lab 3:\nLab 3 opens your Lab 1 file",
    "x": 480,
    "y": 380,
    "p": {
     "x": 270,
     "y": 470,
     "s": 19
    },
    "delay": 0.1
   },
   {
    "cue": "mu1_1",
    "kind": "underline",
    "x": 98,
    "y": 210,
    "w": 145,
    "h": 24,
    "p": null,
    "delay": 0.1
   }
  ]
 },
 "layer3-7": {
  "cues": {
   "mu7_1": "exceeded",
   "mu7_2": "zero",
   "mw7_1": "every",
   "ml7_1": "lab"
  },
  "marks": [
   {
    "cue": "ml7_1",
    "kind": "note",
    "text": "Lab 5 (chapter 1.2):\nwatch the TTL drop live",
    "x": 46,
    "y": 440,
    "anchor": "start",
    "p": {
     "x": 40,
     "y": 580,
     "anchor": "start",
     "s": 19
    },
    "delay": 0.1
   },
   {
    "cue": "mu7_1",
    "kind": "note",
    "text": "The router sends back: time exceeded",
    "x": 480,
    "y": 110,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mu7_2",
    "kind": "note",
    "text": "TTL hits 0 → dropped: no endless loops",
    "x": 480,
    "y": 146,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mw7_1",
    "kind": "circle",
    "x": 772,
    "y": 187,
    "w": 64,
    "h": 21,
    "p": {
     "x": 386,
     "y": 175,
     "w": 68,
     "h": 23
    },
    "out": "ml7_1",
    "delay": 0.1
   }
  ]
 },
 "hop-2": {
  "cues": {
   "mu2_1": "router#2",
   "mu2_2": "destination"
  },
  "marks": [
   {
    "cue": "mu2_1",
    "kind": "circle",
    "x": 446,
    "y": 165,
    "w": 68,
    "h": 23,
    "p": {
     "x": 340,
     "y": 197,
     "w": 61,
     "h": 22
    },
    "delay": 0.1
   },
   {
    "cue": "mu2_2",
    "kind": "circle",
    "x": 755,
    "y": 160,
    "w": 150,
    "h": 24,
    "p": {
     "x": 340,
     "y": 320,
     "w": 135,
     "h": 21
    },
    "delay": 0.1
   }
  ]
 },
 "tcp-fields-1": {
  "cues": {
   "mu1_1": "eighty",
   "mu1_2": "with"
  },
  "marks": [
   {
    "cue": "mu1_2",
    "kind": "note",
    "text": "Port + IP address = a socket",
    "x": 480,
    "y": 330,
    "p": {
     "x": 270,
     "y": 400,
     "s": 19
    },
    "delay": 0.1
   },
   {
    "cue": "mu1_1",
    "kind": "circle",
    "x": 344,
    "y": 212,
    "w": 24,
    "h": 24,
    "p": {
     "x": 244,
     "y": 238,
     "w": 23,
     "h": 23
    },
    "delay": 0.1
   }
  ]
 },
 "wrap-0": {
  "cues": {
   "mu0_1": "trip",
   "mu0_2": "page"
  },
  "marks": [
   {
    "cue": "mu0_1",
    "kind": "note",
    "text": "Short trip: front desk → records server",
    "x": 690,
    "y": 200,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mu0_2",
    "kind": "note",
    "text": "Same local network, no router",
    "x": 690,
    "y": 244,
    "p": null,
    "delay": 0.1
   }
  ]
 },
 "final-1": {
  "cues": {
   "mu1_1": "trailer",
   "mu1_3": "up"
  },
  "marks": [
   {
    "cue": "mu1_1",
    "kind": "note",
    "text": "Layer 2 adds a\ntrailer: the FCS",
    "x": 779,
    "y": 230,
    "p": {
     "x": 270,
     "y": 500,
     "s": 19
    },
    "delay": 0.1
   },
   {
    "cue": "mu1_3",
    "kind": "note",
    "text": "On the way up,\nheaders come off",
    "x": 779,
    "y": 330,
    "p": {
     "x": 270,
     "y": 580,
     "s": 19
    },
    "delay": 0.1
   }
  ]
 },
 "final-2": {
  "cues": {
   "mu2_1": "ports",
   "mx2_1": "ports",
   "mx2_2": "hardest"
  },
  "marks": [
   {
    "cue": "mu2_1",
    "kind": "circle",
    "x": 651,
    "y": 314,
    "w": 42,
    "h": 24,
    "p": {
     "x": 36,
     "y": 597,
     "w": 43,
     "h": 25
    },
    "delay": 0.1
   },
   {
    "cue": "mx2_1",
    "kind": "circle",
    "x": 651,
    "y": 314,
    "w": 42,
    "h": 24,
    "p": {
     "x": 36,
     "y": 597,
     "w": 43,
     "h": 25
    },
    "delay": 0.1
   },
   {
    "cue": "mx2_2",
    "kind": "circle",
    "x": 663,
    "y": 363,
    "w": 234,
    "h": 57,
    "p": null,
    "delay": 0.1
   }
  ]
 },
 "homework2-0": {
  "cues": {
   "mu0_1": "closes",
   "mu0_2": "ping"
  },
  "marks": [
   {
    "cue": "mu0_1",
    "kind": "note",
    "text": "The pages add: how TCP closes a connection",
    "x": 64,
    "y": 240,
    "anchor": "start",
    "p": {
     "x": 40,
     "y": 260,
     "anchor": "start",
     "s": 19,
     "text": "Pages add: how TCP\ncloses a connection"
    },
    "delay": 0.1
   },
   {
    "cue": "mu0_2",
    "kind": "note",
    "text": "…and why a failed ping proves little",
    "x": 64,
    "y": 284,
    "anchor": "start",
    "p": {
     "x": 40,
     "y": 330,
     "anchor": "start",
     "s": 19,
     "text": "…and why a failed ping\nproves little"
    },
    "delay": 0.1
   }
  ]
 },
 "title2-1": {
  "cues": {
   "mw1_1": "follow"
  },
  "marks": [
   {
    "cue": "mw1_1",
    "kind": "note",
    "text": "Today: one request, down the stack and back up",
    "x": 480,
    "y": 505,
    "p": {
     "x": 270,
     "y": 600,
     "s": 19,
     "text": "Today: one request,\ndown the stack and back up"
    },
    "delay": 0.1
   }
  ]
 },
 "map2-1": {
  "cues": {
   "mx1_1": "tcpip"
  },
  "marks": [
   {
    "cue": "mx1_1",
    "kind": "circle",
    "x": 516,
    "y": 389,
    "w": 278,
    "h": 24,
    "p": {
     "x": 52,
     "y": 373,
     "w": 264,
     "h": 22
    },
    "delay": 0.1
   }
  ]
 },
 "hop-3": {
  "cues": {
   "mx3_1": "same",
   "mx3_2": "one",
   "mx3_3": "two"
  },
  "marks": [
   {
    "cue": "mx3_1",
    "kind": "circle",
    "x": 633,
    "y": 456,
    "w": 14,
    "h": 27,
    "p": null,
    "delay": 0.1
   },
   {
    "cue": "mx3_2",
    "kind": "circle",
    "x": 430,
    "y": 404,
    "w": 72,
    "h": 25,
    "p": {
     "x": 220,
     "y": 556,
     "w": 64,
     "h": 23
    },
    "delay": 0.1
   },
   {
    "cue": "mx3_3",
    "kind": "circle",
    "x": 690,
    "y": 404,
    "w": 69,
    "h": 25,
    "p": null,
    "delay": 0.1
   }
  ]
 },
 "hop-0": {
  "cues": {
   "mx0_1": "imaging"
  },
  "marks": [
   {
    "cue": "mx0_1",
    "kind": "circle",
    "x": 755,
    "y": 160,
    "w": 150,
    "h": 24,
    "p": {
     "x": 340,
     "y": 320,
     "w": 135,
     "h": 21
    },
    "delay": 0.1
   }
  ]
 }
}

export default MARKS
