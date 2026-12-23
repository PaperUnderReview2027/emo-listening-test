window.TEST_CONFIG = {
 "title_zh": "情感语音合成主观听测",
 "title_en": "Emotional Speech Synthesis Listening Test",
 "metrics": [
  {
   "id": "emos",
   "zh": "情感相似度",
   "en": "Emotion similarity",
   "q_zh": "与参考音频相比，样本表达的情感（类型和强度）有多相似？",
   "q_en": "How similar is the emotion (type and intensity) to the reference?",
   "ignore_zh": "请忽略语言、说话内容、音色和音质的差异，只关注情感。",
   "ignore_en": "Ignore differences in language, content, voice and audio quality; judge emotion only.",
   "scale_zh": [
    "完全不同",
    "不太相似",
    "有些相似",
    "很相似",
    "完全相同"
   ],
   "scale_en": [
    "Completely different",
    "Slightly similar",
    "Moderately similar",
    "Very similar",
    "Identical"
   ]
  },
  {
   "id": "nmos",
   "zh": "自然度",
   "en": "Naturalness",
   "q_zh": "样本听起来有多自然，像真人说话吗？",
   "q_en": "How natural does the sample sound, like a real person speaking?",
   "ignore_zh": "不需要和参考音频比较。",
   "ignore_en": "No need to compare with the reference.",
   "scale_zh": [
    "很差",
    "较差",
    "一般",
    "较好",
    "非常自然"
   ],
   "scale_en": [
    "Bad",
    "Poor",
    "Fair",
    "Good",
    "Excellent"
   ]
  }
 ],
 "batches": {
  "A": {
   "trials": [
    {
     "id": "t1a466884",
     "prompt": "audio/p1e7ea419.wav",
     "text": "The meeting has been moved to the small conference room on the second floor.",
     "clips": [
      {
       "id": "ce255accb",
       "src": "audio/ce255accb.wav"
      },
      {
       "id": "c39292d22",
       "src": "audio/c39292d22.wav"
      },
      {
       "id": "ce5121482",
       "src": "audio/ce5121482.wav"
      },
      {
       "id": "c99dd251d",
       "src": "audio/c99dd251d.wav"
      },
      {
       "id": "c9f199504",
       "src": "audio/c9f199504.wav"
      },
      {
       "id": "c8e7aa6e9",
       "src": "audio/c8e7aa6e9.wav"
      }
     ]
    },
    {
     "id": "t864fa3f3",
     "prompt": "audio/pa5aec797.wav",
     "text": "去市中心的地铁每隔十分钟发一班。",
     "clips": [
      {
       "id": "c423674a6",
       "src": "audio/c423674a6.wav"
      },
      {
       "id": "cd82fb0f1",
       "src": "audio/cd82fb0f1.wav"
      },
      {
       "id": "c6b82e6c9",
       "src": "audio/c6b82e6c9.wav"
      },
      {
       "id": "c90624fe3",
       "src": "audio/c90624fe3.wav"
      },
      {
       "id": "ced1d9d16",
       "src": "audio/ced1d9d16.wav"
      },
      {
       "id": "cfb759e0f",
       "src": "audio/cfb759e0f.wav"
      }
     ]
    },
    {
     "id": "t5d111a9d",
     "prompt": "audio/pdc28ff90.wav",
     "text": "The package arrived on Tuesday and was left at the front desk.",
     "clips": [
      {
       "id": "c7608d942",
       "src": "audio/c7608d942.wav"
      },
      {
       "id": "c6c167229",
       "src": "audio/c6c167229.wav"
      },
      {
       "id": "c17371472",
       "src": "audio/c17371472.wav"
      },
      {
       "id": "c66160227",
       "src": "audio/c66160227.wav"
      },
      {
       "id": "ce41686cd",
       "src": "audio/ce41686cd.wav"
      },
      {
       "id": "c95f19a51",
       "src": "audio/c95f19a51.wav"
      }
     ]
    },
    {
     "id": "t731c9452",
     "prompt": "audio/p1e7ea419.wav",
     "text": "新的课程表明天会贴在公告栏上。",
     "clips": [
      {
       "id": "c02f0ee99",
       "src": "audio/c02f0ee99.wav"
      },
      {
       "id": "cd0944996",
       "src": "audio/cd0944996.wav"
      },
      {
       "id": "ce4163207",
       "src": "audio/ce4163207.wav"
      },
      {
       "id": "caf67d461",
       "src": "audio/caf67d461.wav"
      },
      {
       "id": "c7d836e77",
       "src": "audio/c7d836e77.wav"
      },
      {
       "id": "cadec6f11",
       "src": "audio/cadec6f11.wav"
      }
     ]
    },
    {
     "id": "t4ac87fc0",
     "prompt": "audio/p8306d03b.wav",
     "text": "The kitchen window faces the small garden behind the building.",
     "clips": [
      {
       "id": "c49a047dc",
       "src": "audio/c49a047dc.wav"
      },
      {
       "id": "c751b4c83",
       "src": "audio/c751b4c83.wav"
      },
      {
       "id": "c24114258",
       "src": "audio/c24114258.wav"
      },
      {
       "id": "ce060a724",
       "src": "audio/ce060a724.wav"
      },
      {
       "id": "ca51149bb",
       "src": "audio/ca51149bb.wav"
      },
      {
       "id": "cb437bdb5",
       "src": "audio/cb437bdb5.wav"
      }
     ]
    },
    {
     "id": "tc0099eba",
     "prompt": "audio/p8306d03b.wav",
     "text": "图书馆周一到周五晚上六点关门。",
     "clips": [
      {
       "id": "cdde3a361",
       "src": "audio/cdde3a361.wav"
      },
      {
       "id": "c99a46df0",
       "src": "audio/c99a46df0.wav"
      },
      {
       "id": "ce01c683e",
       "src": "audio/ce01c683e.wav"
      },
      {
       "id": "c7db4304d",
       "src": "audio/c7db4304d.wav"
      },
      {
       "id": "c65ed0de4",
       "src": "audio/c65ed0de4.wav"
      },
      {
       "id": "ceab06e9b",
       "src": "audio/ceab06e9b.wav"
      }
     ]
    },
    {
     "id": "t5071950e",
     "prompt": "audio/p51c9bc70.wav",
     "text": "我们需要在快递单上更新一下收货地址。",
     "clips": [
      {
       "id": "c35d14880",
       "src": "audio/c35d14880.wav"
      },
      {
       "id": "c65b00a2d",
       "src": "audio/c65b00a2d.wav"
      },
      {
       "id": "c406329bc",
       "src": "audio/c406329bc.wav"
      },
      {
       "id": "c59001ac9",
       "src": "audio/c59001ac9.wav"
      },
      {
       "id": "cfadb8908",
       "src": "audio/cfadb8908.wav"
      },
      {
       "id": "cffb88309",
       "src": "audio/cffb88309.wav"
      }
     ]
    },
    {
     "id": "t6bad6be2",
     "prompt": "audio/p51c9bc70.wav",
     "text": "He checked the weather forecast before he left the house this morning.",
     "clips": [
      {
       "id": "cc88b2875",
       "src": "audio/cc88b2875.wav"
      },
      {
       "id": "c9293de8f",
       "src": "audio/c9293de8f.wav"
      },
      {
       "id": "c8c3d5f16",
       "src": "audio/c8c3d5f16.wav"
      },
      {
       "id": "cd7a7a3cc",
       "src": "audio/cd7a7a3cc.wav"
      },
      {
       "id": "cbb049a79",
       "src": "audio/cbb049a79.wav"
      },
      {
       "id": "cc6cd75e9",
       "src": "audio/cc6cd75e9.wav"
      }
     ]
    },
    {
     "id": "tc40d31b5",
     "prompt": "audio/pf3f49249.wav",
     "text": "她在路口向左转，然后朝公交车站走去。",
     "clips": [
      {
       "id": "c2106119e",
       "src": "audio/c2106119e.wav"
      },
      {
       "id": "cd1711cbd",
       "src": "audio/cd1711cbd.wav"
      },
      {
       "id": "c0c83e786",
       "src": "audio/c0c83e786.wav"
      },
      {
       "id": "cf675299b",
       "src": "audio/cf675299b.wav"
      },
      {
       "id": "cb464c554",
       "src": "audio/cb464c554.wav"
      },
      {
       "id": "c85f184e0",
       "src": "audio/c85f184e0.wav"
      }
     ]
    },
    {
     "id": "t7aac319f",
     "prompt": "audio/pdc28ff90.wav",
     "text": "他今天早上出门之前看了一下天气预报。",
     "clips": [
      {
       "id": "c8350a73f",
       "src": "audio/c8350a73f.wav"
      },
      {
       "id": "c849acfb5",
       "src": "audio/c849acfb5.wav"
      },
      {
       "id": "cce1fd3d9",
       "src": "audio/cce1fd3d9.wav"
      },
      {
       "id": "c067f0cfc",
       "src": "audio/c067f0cfc.wav"
      },
      {
       "id": "c93550840",
       "src": "audio/c93550840.wav"
      },
      {
       "id": "c397a7623",
       "src": "audio/c397a7623.wav"
      }
     ]
    },
    {
     "id": "tc4a334bf",
     "prompt": "audio/p80a4df5a.wav",
     "text": "Most of the items in the store are arranged by color.",
     "clips": [
      {
       "id": "c7dabe929",
       "src": "audio/c7dabe929.wav"
      },
      {
       "id": "cc0433cbd",
       "src": "audio/cc0433cbd.wav"
      },
      {
       "id": "cc5e818fa",
       "src": "audio/cc5e818fa.wav"
      },
      {
       "id": "c96263ae6",
       "src": "audio/c96263ae6.wav"
      },
      {
       "id": "c70eb9a0a",
       "src": "audio/c70eb9a0a.wav"
      },
      {
       "id": "c3d6c51e3",
       "src": "audio/c3d6c51e3.wav"
      }
     ]
    },
    {
     "id": "ta341738c",
     "prompt": "audio/pf38b2ffc.wav",
     "text": "厨房的窗户正对着楼后面的小花园。",
     "clips": [
      {
       "id": "c1389b372",
       "src": "audio/c1389b372.wav"
      },
      {
       "id": "cb91dddd9",
       "src": "audio/cb91dddd9.wav"
      },
      {
       "id": "c57241955",
       "src": "audio/c57241955.wav"
      },
      {
       "id": "c16f44881",
       "src": "audio/c16f44881.wav"
      },
      {
       "id": "c8eb5140f",
       "src": "audio/c8eb5140f.wav"
      },
      {
       "id": "c89be9c1c",
       "src": "audio/c89be9c1c.wav"
      }
     ]
    },
    {
     "id": "tede7bd0c",
     "prompt": "audio/p80a4df5a.wav",
     "text": "请把这些文件夹放在打印机旁边的架子上。",
     "clips": [
      {
       "id": "c5b4c8012",
       "src": "audio/c5b4c8012.wav"
      },
      {
       "id": "cce1d62e0",
       "src": "audio/cce1d62e0.wav"
      },
      {
       "id": "c60581cca",
       "src": "audio/c60581cca.wav"
      },
      {
       "id": "cffe976ab",
       "src": "audio/cffe976ab.wav"
      },
      {
       "id": "cbef7e268",
       "src": "audio/cbef7e268.wav"
      },
      {
       "id": "c837a7935",
       "src": "audio/c837a7935.wav"
      }
     ]
    },
    {
     "id": "tb766ff10",
     "prompt": "audio/pa5aec797.wav",
     "text": "We need to update the delivery address on the shipping form.",
     "clips": [
      {
       "id": "c93d20470",
       "src": "audio/c93d20470.wav"
      },
      {
       "id": "c4f1a8a1d",
       "src": "audio/c4f1a8a1d.wav"
      },
      {
       "id": "c06555096",
       "src": "audio/c06555096.wav"
      },
      {
       "id": "cd9090b89",
       "src": "audio/cd9090b89.wav"
      },
      {
       "id": "cb5fb12e0",
       "src": "audio/cb5fb12e0.wav"
      },
      {
       "id": "c5e6c9992",
       "src": "audio/c5e6c9992.wav"
      }
     ]
    },
    {
     "id": "t8df05f25",
     "prompt": "audio/pf3f49249.wav",
     "text": "Please put these folders on the shelf next to the printer.",
     "clips": [
      {
       "id": "c7f9ac098",
       "src": "audio/c7f9ac098.wav"
      },
      {
       "id": "cde0279e1",
       "src": "audio/cde0279e1.wav"
      },
      {
       "id": "c1dcf884c",
       "src": "audio/c1dcf884c.wav"
      },
      {
       "id": "c6ce9da66",
       "src": "audio/c6ce9da66.wav"
      },
      {
       "id": "c81a0ba05",
       "src": "audio/c81a0ba05.wav"
      },
      {
       "id": "ccd73de00",
       "src": "audio/ccd73de00.wav"
      }
     ]
    },
    {
     "id": "t00a61f93",
     "prompt": "audio/pf38b2ffc.wav",
     "text": "The new class schedule will be posted on the notice board tomorrow.",
     "clips": [
      {
       "id": "c9d3c7dec",
       "src": "audio/c9d3c7dec.wav"
      },
      {
       "id": "c14aa4e71",
       "src": "audio/c14aa4e71.wav"
      },
      {
       "id": "c1c593af5",
       "src": "audio/c1c593af5.wav"
      },
      {
       "id": "c49889310",
       "src": "audio/c49889310.wav"
      },
      {
       "id": "cd11745ad",
       "src": "audio/cd11745ad.wav"
      },
      {
       "id": "c1919e93a",
       "src": "audio/c1919e93a.wav"
      }
     ]
    }
   ],
   "repeats": []
  }
 },
 "submit_url": "",
 "minutes": "26–34",
 "version": "2026-b1r0"
};
