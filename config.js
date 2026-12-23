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
     "id": "t423674a6",
     "prompt": "audio/p8306d03b.wav",
     "text": "她在路口向左转，然后朝公交车站走去。",
     "clips": [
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
      },
      {
       "id": "c7aac319f",
       "src": "audio/c7aac319f.wav"
      }
     ]
    },
    {
     "id": "ta60741f3",
     "prompt": "audio/p9f199504.wav",
     "text": "包裹星期二到了，放在了前台。",
     "clips": [
      {
       "id": "c44371ff3",
       "src": "audio/c44371ff3.wav"
      },
      {
       "id": "ce73c49ea",
       "src": "audio/ce73c49ea.wav"
      },
      {
       "id": "c7f9880a6",
       "src": "audio/c7f9880a6.wav"
      },
      {
       "id": "c5ec0c260",
       "src": "audio/c5ec0c260.wav"
      },
      {
       "id": "c18bee074",
       "src": "audio/c18bee074.wav"
      },
      {
       "id": "c31d06d9c",
       "src": "audio/c31d06d9c.wav"
      }
     ]
    },
    {
     "id": "tbf5f85e2",
     "prompt": "audio/p8e7aa6e9.wav",
     "text": "她在路口向左转，然后朝公交车站走去。",
     "clips": [
      {
       "id": "cdb4c9492",
       "src": "audio/cdb4c9492.wav"
      },
      {
       "id": "c694baad6",
       "src": "audio/c694baad6.wav"
      },
      {
       "id": "c2577c324",
       "src": "audio/c2577c324.wav"
      },
      {
       "id": "c730b89dc",
       "src": "audio/c730b89dc.wav"
      },
      {
       "id": "cea9e7ab5",
       "src": "audio/cea9e7ab5.wav"
      },
      {
       "id": "c0397a31d",
       "src": "audio/c0397a31d.wav"
      }
     ]
    },
    {
     "id": "t5c24c1ae",
     "prompt": "audio/p6bad6be2.wav",
     "text": "Most of the items in the store are arranged by color.",
     "clips": [
      {
       "id": "cebe80fa9",
       "src": "audio/cebe80fa9.wav"
      },
      {
       "id": "c33288e16",
       "src": "audio/c33288e16.wav"
      },
      {
       "id": "c42969a50",
       "src": "audio/c42969a50.wav"
      },
      {
       "id": "cb1515fff",
       "src": "audio/cb1515fff.wav"
      },
      {
       "id": "c7c4e4248",
       "src": "audio/c7c4e4248.wav"
      },
      {
       "id": "c7776c655",
       "src": "audio/c7776c655.wav"
      }
     ]
    },
    {
     "id": "t02f0ee99",
     "prompt": "audio/pf38b2ffc.wav",
     "text": "He checked the weather forecast before he left the house this morning.",
     "clips": [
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
      },
      {
       "id": "c5071950e",
       "src": "audio/c5071950e.wav"
      }
     ]
    },
    {
     "id": "t93d20470",
     "prompt": "audio/p1e7ea419.wav",
     "text": "新的课程表明天会贴在公告栏上。",
     "clips": [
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
      },
      {
       "id": "c5d111a9d",
       "src": "audio/c5d111a9d.wav"
      }
     ]
    },
    {
     "id": "tf6540600",
     "prompt": "audio/pe5121482.wav",
     "text": "去市中心的地铁每隔十分钟发一班。",
     "clips": [
      {
       "id": "c83e2665a",
       "src": "audio/c83e2665a.wav"
      },
      {
       "id": "c4242c225",
       "src": "audio/c4242c225.wav"
      },
      {
       "id": "c73f29c6a",
       "src": "audio/c73f29c6a.wav"
      },
      {
       "id": "cec0643b1",
       "src": "audio/cec0643b1.wav"
      },
      {
       "id": "cf71bd135",
       "src": "audio/cf71bd135.wav"
      },
      {
       "id": "c2edc49c1",
       "src": "audio/c2edc49c1.wav"
      }
     ]
    },
    {
     "id": "t49a047dc",
     "prompt": "audio/pf3f49249.wav",
     "text": "The new class schedule will be posted on the notice board tomorrow.",
     "clips": [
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
      },
      {
       "id": "cb766ff10",
       "src": "audio/cb766ff10.wav"
      }
     ]
    },
    {
     "id": "tb3618e1c",
     "prompt": "audio/pe255accb.wav",
     "text": "The new class schedule will be posted on the notice board tomorrow.",
     "clips": [
      {
       "id": "c74f09af5",
       "src": "audio/c74f09af5.wav"
      },
      {
       "id": "cac9f21df",
       "src": "audio/cac9f21df.wav"
      },
      {
       "id": "c782afe6b",
       "src": "audio/c782afe6b.wav"
      },
      {
       "id": "cb6eafff5",
       "src": "audio/cb6eafff5.wav"
      },
      {
       "id": "cedf165da",
       "src": "audio/cedf165da.wav"
      },
      {
       "id": "cf5a9ca5f",
       "src": "audio/cf5a9ca5f.wav"
      }
     ]
    },
    {
     "id": "t5b4c8012",
     "prompt": "audio/pa5aec797.wav",
     "text": "Most of the items in the store are arranged by color.",
     "clips": [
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
      },
      {
       "id": "ca341738c",
       "src": "audio/ca341738c.wav"
      }
     ]
    },
    {
     "id": "t2106119e",
     "prompt": "audio/pdc28ff90.wav",
     "text": "商店里的大部分商品是按照颜色摆放的。",
     "clips": [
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
      },
      {
       "id": "ce306f0c4",
       "src": "audio/ce306f0c4.wav"
      }
     ]
    },
    {
     "id": "t82e26123",
     "prompt": "audio/p1a466884.wav",
     "text": "图书馆周一到周五晚上六点关门。",
     "clips": [
      {
       "id": "cc446ab8c",
       "src": "audio/cc446ab8c.wav"
      },
      {
       "id": "cd3801b73",
       "src": "audio/cd3801b73.wav"
      },
      {
       "id": "c7f45b096",
       "src": "audio/c7f45b096.wav"
      },
      {
       "id": "cced66b44",
       "src": "audio/cced66b44.wav"
      },
      {
       "id": "c6f29a9f1",
       "src": "audio/c6f29a9f1.wav"
      },
      {
       "id": "c8ece78b0",
       "src": "audio/c8ece78b0.wav"
      }
     ]
    },
    {
     "id": "tfcbad167",
     "prompt": "audio/p39292d22.wav",
     "text": "The subway to the city center runs every ten minutes.",
     "clips": [
      {
       "id": "cfa97002c",
       "src": "audio/cfa97002c.wav"
      },
      {
       "id": "c8bae8e66",
       "src": "audio/c8bae8e66.wav"
      },
      {
       "id": "c4041f5ee",
       "src": "audio/c4041f5ee.wav"
      },
      {
       "id": "c8f4ecb4f",
       "src": "audio/c8f4ecb4f.wav"
      },
      {
       "id": "c66eebc57",
       "src": "audio/c66eebc57.wav"
      },
      {
       "id": "cab74fe57",
       "src": "audio/cab74fe57.wav"
      }
     ]
    },
    {
     "id": "t7a98b9ac",
     "prompt": "audio/p99dd251d.wav",
     "text": "The package arrived on Tuesday and was left at the front desk.",
     "clips": [
      {
       "id": "cce0d8d87",
       "src": "audio/cce0d8d87.wav"
      },
      {
       "id": "ce26b524a",
       "src": "audio/ce26b524a.wav"
      },
      {
       "id": "c66e61127",
       "src": "audio/c66e61127.wav"
      },
      {
       "id": "c6edd77d8",
       "src": "audio/c6edd77d8.wav"
      },
      {
       "id": "c33d91808",
       "src": "audio/c33d91808.wav"
      },
      {
       "id": "c4b5c1a95",
       "src": "audio/c4b5c1a95.wav"
      }
     ]
    },
    {
     "id": "t7f9ac098",
     "prompt": "audio/p80a4df5a.wav",
     "text": "去市中心的地铁每隔十分钟发一班。",
     "clips": [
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
      },
      {
       "id": "cc0099eba",
       "src": "audio/cc0099eba.wav"
      }
     ]
    },
    {
     "id": "t7dabe929",
     "prompt": "audio/p51c9bc70.wav",
     "text": "The subway to the city center runs every ten minutes.",
     "clips": [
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
      },
      {
       "id": "c00a61f93",
       "src": "audio/c00a61f93.wav"
      }
     ]
    }
   ],
   "repeats": []
  },
  "B": {
   "trials": [
    {
     "id": "teab42bd6",
     "prompt": "audio/p39292d22.wav",
     "text": "这份报告分为三个部分和一个简短的附录。",
     "clips": [
      {
       "id": "ccfd8c364",
       "src": "audio/ccfd8c364.wav"
      },
      {
       "id": "c192f09a9",
       "src": "audio/c192f09a9.wav"
      },
      {
       "id": "c703e53cf",
       "src": "audio/c703e53cf.wav"
      },
      {
       "id": "cb07822db",
       "src": "audio/cb07822db.wav"
      },
      {
       "id": "cb76dc0c3",
       "src": "audio/cb76dc0c3.wav"
      },
      {
       "id": "cc8fb4456",
       "src": "audio/cc8fb4456.wav"
      }
     ]
    },
    {
     "id": "tc88b2875",
     "prompt": "audio/p1e7ea419.wav",
     "text": "The meeting has been moved to the small conference room on the second floor.",
     "clips": [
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
      },
      {
       "id": "cc4a334bf",
       "src": "audio/cc4a334bf.wav"
      }
     ]
    },
    {
     "id": "t1389b372",
     "prompt": "audio/pdc28ff90.wav",
     "text": "The library closes at six o'clock from Monday to Friday.",
     "clips": [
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
      },
      {
       "id": "c4ac87fc0",
       "src": "audio/c4ac87fc0.wav"
      }
     ]
    },
    {
     "id": "t17985d06",
     "prompt": "audio/p6bad6be2.wav",
     "text": "请把这些文件夹放在打印机旁边的架子上。",
     "clips": [
      {
       "id": "c000e05d0",
       "src": "audio/c000e05d0.wav"
      },
      {
       "id": "c7383d496",
       "src": "audio/c7383d496.wav"
      },
      {
       "id": "c94a4d29c",
       "src": "audio/c94a4d29c.wav"
      },
      {
       "id": "c8bed5b65",
       "src": "audio/c8bed5b65.wav"
      },
      {
       "id": "ceea33d4e",
       "src": "audio/ceea33d4e.wav"
      },
      {
       "id": "cd61b5e08",
       "src": "audio/cd61b5e08.wav"
      }
     ]
    },
    {
     "id": "td4f398ee",
     "prompt": "audio/p9f199504.wav",
     "text": "She turned left at the corner and walked toward the bus stop.",
     "clips": [
      {
       "id": "c44df8a13",
       "src": "audio/c44df8a13.wav"
      },
      {
       "id": "c025ff87c",
       "src": "audio/c025ff87c.wav"
      },
      {
       "id": "c0879d955",
       "src": "audio/c0879d955.wav"
      },
      {
       "id": "c265c28ea",
       "src": "audio/c265c28ea.wav"
      },
      {
       "id": "ca7d83351",
       "src": "audio/ca7d83351.wav"
      },
      {
       "id": "ce1cd7be8",
       "src": "audio/ce1cd7be8.wav"
      }
     ]
    },
    {
     "id": "t9d3c7dec",
     "prompt": "audio/p80a4df5a.wav",
     "text": "We need to update the delivery address on the shipping form.",
     "clips": [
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
      },
      {
       "id": "c731c9452",
       "src": "audio/c731c9452.wav"
      }
     ]
    },
    {
     "id": "taba4c70e",
     "prompt": "audio/pf3f49249.wav",
     "text": "厨房的窗户正对着楼后面的小花园。",
     "clips": [
      {
       "id": "c1a42721e",
       "src": "audio/c1a42721e.wav"
      },
      {
       "id": "cb7a1774f",
       "src": "audio/cb7a1774f.wav"
      },
      {
       "id": "c9f4fb02b",
       "src": "audio/c9f4fb02b.wav"
      },
      {
       "id": "c6dedc86a",
       "src": "audio/c6dedc86a.wav"
      },
      {
       "id": "c78549014",
       "src": "audio/c78549014.wav"
      },
      {
       "id": "c2475263c",
       "src": "audio/c2475263c.wav"
      }
     ]
    },
    {
     "id": "t98e6e5b7",
     "prompt": "audio/p8e7aa6e9.wav",
     "text": "Please put these folders on the shelf next to the printer.",
     "clips": [
      {
       "id": "cf5ee8c72",
       "src": "audio/cf5ee8c72.wav"
      },
      {
       "id": "c754e64f4",
       "src": "audio/c754e64f4.wav"
      },
      {
       "id": "ccdb54088",
       "src": "audio/ccdb54088.wav"
      },
      {
       "id": "c85dc0a68",
       "src": "audio/c85dc0a68.wav"
      },
      {
       "id": "ced4d19b8",
       "src": "audio/ced4d19b8.wav"
      },
      {
       "id": "c7d510557",
       "src": "audio/c7d510557.wav"
      }
     ]
    },
    {
     "id": "t8350a73f",
     "prompt": "audio/pa5aec797.wav",
     "text": "请把这些文件夹放在打印机旁边的架子上。",
     "clips": [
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
      },
      {
       "id": "cc40d31b5",
       "src": "audio/cc40d31b5.wav"
      }
     ]
    },
    {
     "id": "t7b6bc3c6",
     "prompt": "audio/p1a466884.wav",
     "text": "The kitchen window faces the small garden behind the building.",
     "clips": [
      {
       "id": "ce261e34a",
       "src": "audio/ce261e34a.wav"
      },
      {
       "id": "c3a9afa39",
       "src": "audio/c3a9afa39.wav"
      },
      {
       "id": "cd9814559",
       "src": "audio/cd9814559.wav"
      },
      {
       "id": "ce2cbbb93",
       "src": "audio/ce2cbbb93.wav"
      },
      {
       "id": "c1f3c42b2",
       "src": "audio/c1f3c42b2.wav"
      },
      {
       "id": "ca06d7a69",
       "src": "audio/ca06d7a69.wav"
      }
     ]
    },
    {
     "id": "t7608d942",
     "prompt": "audio/p51c9bc70.wav",
     "text": "这份报告分为三个部分和一个简短的附录。",
     "clips": [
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
      },
      {
       "id": "c8df05f25",
       "src": "audio/c8df05f25.wav"
      }
     ]
    },
    {
     "id": "tff8b2a6a",
     "prompt": "audio/pe5121482.wav",
     "text": "We need to update the delivery address on the shipping form.",
     "clips": [
      {
       "id": "c4ec0a954",
       "src": "audio/c4ec0a954.wav"
      },
      {
       "id": "c8c53765f",
       "src": "audio/c8c53765f.wav"
      },
      {
       "id": "cccbfd2ec",
       "src": "audio/cccbfd2ec.wav"
      },
      {
       "id": "ca598d0db",
       "src": "audio/ca598d0db.wav"
      },
      {
       "id": "c807c7e30",
       "src": "audio/c807c7e30.wav"
      },
      {
       "id": "cb2c55523",
       "src": "audio/cb2c55523.wav"
      }
     ]
    },
    {
     "id": "ta9f5307c",
     "prompt": "audio/pe255accb.wav",
     "text": "厨房的窗户正对着楼后面的小花园。",
     "clips": [
      {
       "id": "ce842997d",
       "src": "audio/ce842997d.wav"
      },
      {
       "id": "c089b5123",
       "src": "audio/c089b5123.wav"
      },
      {
       "id": "cd4d6d278",
       "src": "audio/cd4d6d278.wav"
      },
      {
       "id": "c4a41f8e4",
       "src": "audio/c4a41f8e4.wav"
      },
      {
       "id": "c511070a7",
       "src": "audio/c511070a7.wav"
      },
      {
       "id": "c7528ea79",
       "src": "audio/c7528ea79.wav"
      }
     ]
    },
    {
     "id": "t35d14880",
     "prompt": "audio/p8306d03b.wav",
     "text": "Please put these folders on the shelf next to the printer.",
     "clips": [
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
      },
      {
       "id": "cede7bd0c",
       "src": "audio/cede7bd0c.wav"
      }
     ]
    },
    {
     "id": "tf79edc82",
     "prompt": "audio/p99dd251d.wav",
     "text": "他今天早上出门之前看了一下天气预报。",
     "clips": [
      {
       "id": "c6cffb0f0",
       "src": "audio/c6cffb0f0.wav"
      },
      {
       "id": "cd7aa2208",
       "src": "audio/cd7aa2208.wav"
      },
      {
       "id": "cba5c875c",
       "src": "audio/cba5c875c.wav"
      },
      {
       "id": "c7aa95416",
       "src": "audio/c7aa95416.wav"
      },
      {
       "id": "cf0acdebe",
       "src": "audio/cf0acdebe.wav"
      },
      {
       "id": "c1075a5b0",
       "src": "audio/c1075a5b0.wav"
      }
     ]
    },
    {
     "id": "tdde3a361",
     "prompt": "audio/pf38b2ffc.wav",
     "text": "我们需要在快递单上更新一下收货地址。",
     "clips": [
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
      },
      {
       "id": "c864fa3f3",
       "src": "audio/c864fa3f3.wav"
      }
     ]
    }
   ],
   "repeats": []
  }
 },
 "submit_url": "",
 "minutes": "26–34",
 "version": "2026-b2r0"
};
