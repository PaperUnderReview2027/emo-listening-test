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
     "id": "t4a41f8e4",
     "prompt": "audio/p9f199504.wav",
     "text": "她在路口向左转，然后朝公交车站走去。",
     "clips": [
      {
       "id": "c511070a7",
       "src": "audio/c511070a7.wav"
      },
      {
       "id": "c7528ea79",
       "src": "audio/c7528ea79.wav"
      },
      {
       "id": "ceab42bd6",
       "src": "audio/ceab42bd6.wav"
      },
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
      }
     ],
     "g": 2,
     "s": 1
    },
    {
     "id": "tced66b44",
     "prompt": "audio/p99dd251d.wav",
     "text": "包裹星期二到了，放在了前台。",
     "clips": [
      {
       "id": "c6f29a9f1",
       "src": "audio/c6f29a9f1.wav"
      },
      {
       "id": "c8ece78b0",
       "src": "audio/c8ece78b0.wav"
      },
      {
       "id": "ca9f5307c",
       "src": "audio/ca9f5307c.wav"
      },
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
      }
     ],
     "g": 2,
     "s": 1
    },
    {
     "id": "tb07822db",
     "prompt": "audio/p8e7aa6e9.wav",
     "text": "商店里的大部分商品是按照颜色摆放的。",
     "clips": [
      {
       "id": "cb76dc0c3",
       "src": "audio/cb76dc0c3.wav"
      },
      {
       "id": "cc8fb4456",
       "src": "audio/cc8fb4456.wav"
      },
      {
       "id": "cf6540600",
       "src": "audio/cf6540600.wav"
      },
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
      }
     ],
     "g": 0,
     "s": 1
    },
    {
     "id": "tc0433cbd",
     "prompt": "audio/p1a466884.wav",
     "text": "The report is divided into three sections and a short appendix.",
     "clips": [
      {
       "id": "c00a61f93",
       "src": "audio/c00a61f93.wav"
      },
      {
       "id": "c731c9452",
       "src": "audio/c731c9452.wav"
      },
      {
       "id": "c5071950e",
       "src": "audio/c5071950e.wav"
      },
      {
       "id": "cede7bd0c",
       "src": "audio/cede7bd0c.wav"
      },
      {
       "id": "ca341738c",
       "src": "audio/ca341738c.wav"
      },
      {
       "id": "c4ac87fc0",
       "src": "audio/c4ac87fc0.wav"
      }
     ],
     "g": 1,
     "s": 0
    },
    {
     "id": "te2cbbb93",
     "prompt": "audio/p99dd251d.wav",
     "text": "She turned left at the corner and walked toward the bus stop.",
     "clips": [
      {
       "id": "c1f3c42b2",
       "src": "audio/c1f3c42b2.wav"
      },
      {
       "id": "ca06d7a69",
       "src": "audio/ca06d7a69.wav"
      },
      {
       "id": "cb3618e1c",
       "src": "audio/cb3618e1c.wav"
      },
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
      }
     ],
     "g": 2,
     "s": 0
    },
    {
     "id": "tb6eafff5",
     "prompt": "audio/p9f199504.wav",
     "text": "Please put these folders on the shelf next to the printer.",
     "clips": [
      {
       "id": "cedf165da",
       "src": "audio/cedf165da.wav"
      },
      {
       "id": "cf5a9ca5f",
       "src": "audio/cf5a9ca5f.wav"
      },
      {
       "id": "cfcbad167",
       "src": "audio/cfcbad167.wav"
      },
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
      }
     ],
     "g": 2,
     "s": 0
    },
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
     ],
     "g": 1,
     "s": 0
    },
    {
     "id": "t81f8c04a",
     "prompt": "audio/pd7a7a3cc.wav",
     "text": "这份报告分为三个部分和一个简短的附录。",
     "clips": [
      {
       "id": "c697b65cb",
       "src": "audio/c697b65cb.wav"
      },
      {
       "id": "c63f1bbbc",
       "src": "audio/c63f1bbbc.wav"
      },
      {
       "id": "cced8c284",
       "src": "audio/cced8c284.wav"
      },
      {
       "id": "c2606799c",
       "src": "audio/c2606799c.wav"
      },
      {
       "id": "c8520bf0c",
       "src": "audio/c8520bf0c.wav"
      },
      {
       "id": "cce918208",
       "src": "audio/cce918208.wav"
      }
     ],
     "g": 3,
     "s": 1
    },
    {
     "id": "t6dedc86a",
     "prompt": "audio/pe5121482.wav",
     "text": "The package arrived on Tuesday and was left at the front desk.",
     "clips": [
      {
       "id": "c78549014",
       "src": "audio/c78549014.wav"
      },
      {
       "id": "c2475263c",
       "src": "audio/c2475263c.wav"
      },
      {
       "id": "c7b6bc3c6",
       "src": "audio/c7b6bc3c6.wav"
      },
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
      }
     ],
     "g": 4,
     "s": 0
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
     ],
     "g": 7,
     "s": 0
    },
    {
     "id": "t8350a73f",
     "prompt": "audio/p39292d22.wav",
     "text": "We need to update the delivery address on the shipping form.",
     "clips": [
      {
       "id": "cc40d31b5",
       "src": "audio/cc40d31b5.wav"
      },
      {
       "id": "ce306f0c4",
       "src": "audio/ce306f0c4.wav"
      },
      {
       "id": "caba4c70e",
       "src": "audio/caba4c70e.wav"
      },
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
      }
     ],
     "g": 4,
     "s": 0
    },
    {
     "id": "tec0643b1",
     "prompt": "audio/p6bad6be2.wav",
     "text": "图书馆周一到周五晚上六点关门。",
     "clips": [
      {
       "id": "cf71bd135",
       "src": "audio/cf71bd135.wav"
      },
      {
       "id": "c2edc49c1",
       "src": "audio/c2edc49c1.wav"
      },
      {
       "id": "cf79edc82",
       "src": "audio/cf79edc82.wav"
      },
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
      }
     ],
     "g": 0,
     "s": 1
    },
    {
     "id": "tc50029ab",
     "prompt": "audio/pc4a334bf.wav",
     "text": "请把这些文件夹放在打印机旁边的架子上。",
     "clips": [
      {
       "id": "cf1f02f49",
       "src": "audio/cf1f02f49.wav"
      },
      {
       "id": "c069a306f",
       "src": "audio/c069a306f.wav"
      },
      {
       "id": "c068c8f90",
       "src": "audio/c068c8f90.wav"
      },
      {
       "id": "c82a8c712",
       "src": "audio/c82a8c712.wav"
      },
      {
       "id": "c79dcbc81",
       "src": "audio/c79dcbc81.wav"
      },
      {
       "id": "c53e81536",
       "src": "audio/c53e81536.wav"
      }
     ],
     "g": 7,
     "s": 1
    },
    {
     "id": "t5ec0c260",
     "prompt": "audio/p9293de8f.wav",
     "text": "The meeting has been moved to the small conference room on the second floor.",
     "clips": [
      {
       "id": "c18bee074",
       "src": "audio/c18bee074.wav"
      },
      {
       "id": "c31d06d9c",
       "src": "audio/c31d06d9c.wav"
      },
      {
       "id": "cbf5f85e2",
       "src": "audio/cbf5f85e2.wav"
      },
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
      }
     ],
     "g": 6,
     "s": 0
    },
    {
     "id": "t325abdec",
     "prompt": "audio/pbb049a79.wav",
     "text": "我们需要在快递单上更新一下收货地址。",
     "clips": [
      {
       "id": "c6041f10e",
       "src": "audio/c6041f10e.wav"
      },
      {
       "id": "c039e257a",
       "src": "audio/c039e257a.wav"
      },
      {
       "id": "cf57585ce",
       "src": "audio/cf57585ce.wav"
      },
      {
       "id": "c1b2b980e",
       "src": "audio/c1b2b980e.wav"
      },
      {
       "id": "c63ac4f14",
       "src": "audio/c63ac4f14.wav"
      },
      {
       "id": "ce344f1c3",
       "src": "audio/ce344f1c3.wav"
      }
     ],
     "g": 5,
     "s": 1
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
     ],
     "g": 2,
     "s": 1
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
     ],
     "g": 0,
     "s": 1
    },
    {
     "id": "t85dc0a68",
     "prompt": "audio/p39292d22.wav",
     "text": "去市中心的地铁每隔十分钟发一班。",
     "clips": [
      {
       "id": "ced4d19b8",
       "src": "audio/ced4d19b8.wav"
      },
      {
       "id": "c7d510557",
       "src": "audio/c7d510557.wav"
      },
      {
       "id": "c5c24c1ae",
       "src": "audio/c5c24c1ae.wav"
      },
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
      }
     ],
     "g": 4,
     "s": 1
    },
    {
     "id": "tb14ab8e9",
     "prompt": "audio/p9293de8f.wav",
     "text": "新的课程表明天会贴在公告栏上。",
     "clips": [
      {
       "id": "c81356bc5",
       "src": "audio/c81356bc5.wav"
      },
      {
       "id": "c4a6a03b3",
       "src": "audio/c4a6a03b3.wav"
      },
      {
       "id": "c159d6a38",
       "src": "audio/c159d6a38.wav"
      },
      {
       "id": "c6af38f6c",
       "src": "audio/c6af38f6c.wav"
      },
      {
       "id": "cab266981",
       "src": "audio/cab266981.wav"
      },
      {
       "id": "c28fdb92d",
       "src": "audio/c28fdb92d.wav"
      }
     ],
     "g": 6,
     "s": 1
    },
    {
     "id": "t3f724926",
     "prompt": "audio/pbb049a79.wav",
     "text": "He checked the weather forecast before he left the house this morning.",
     "clips": [
      {
       "id": "c1eedfcfc",
       "src": "audio/c1eedfcfc.wav"
      },
      {
       "id": "c9efebfda",
       "src": "audio/c9efebfda.wav"
      },
      {
       "id": "c0b6ec6f3",
       "src": "audio/c0b6ec6f3.wav"
      },
      {
       "id": "cc07991d4",
       "src": "audio/cc07991d4.wav"
      },
      {
       "id": "c8be40e7f",
       "src": "audio/c8be40e7f.wav"
      },
      {
       "id": "cf4d475ec",
       "src": "audio/cf4d475ec.wav"
      }
     ],
     "g": 5,
     "s": 0
    },
    {
     "id": "t503dc86b",
     "prompt": "audio/pc4a334bf.wav",
     "text": "Most of the items in the store are arranged by color.",
     "clips": [
      {
       "id": "caa220078",
       "src": "audio/caa220078.wav"
      },
      {
       "id": "c9543c6c3",
       "src": "audio/c9543c6c3.wav"
      },
      {
       "id": "c93043fca",
       "src": "audio/c93043fca.wav"
      },
      {
       "id": "cc4ffc64e",
       "src": "audio/cc4ffc64e.wav"
      },
      {
       "id": "ced1ba5c8",
       "src": "audio/ced1ba5c8.wav"
      },
      {
       "id": "cf32efa03",
       "src": "audio/cf32efa03.wav"
      }
     ],
     "g": 7,
     "s": 0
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
     ],
     "g": 3,
     "s": 0
    },
    {
     "id": "tef5fd31c",
     "prompt": "audio/p8c3d5f16.wav",
     "text": "会议改到了二楼的小会议室举行。",
     "clips": [
      {
       "id": "c22a60b44",
       "src": "audio/c22a60b44.wav"
      },
      {
       "id": "cc88f63d6",
       "src": "audio/cc88f63d6.wav"
      },
      {
       "id": "cc84c1884",
       "src": "audio/cc84c1884.wav"
      },
      {
       "id": "cea3e7f73",
       "src": "audio/cea3e7f73.wav"
      },
      {
       "id": "c96060250",
       "src": "audio/c96060250.wav"
      },
      {
       "id": "c4e564cbf",
       "src": "audio/c4e564cbf.wav"
      }
     ],
     "g": 3,
     "s": 1
    },
    {
     "id": "tb1515fff",
     "prompt": "audio/pe5121482.wav",
     "text": "他今天早上出门之前看了一下天气预报。",
     "clips": [
      {
       "id": "c7c4e4248",
       "src": "audio/c7c4e4248.wav"
      },
      {
       "id": "c7776c655",
       "src": "audio/c7776c655.wav"
      },
      {
       "id": "c82e26123",
       "src": "audio/c82e26123.wav"
      },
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
      }
     ],
     "g": 4,
     "s": 1
    },
    {
     "id": "t6edd77d8",
     "prompt": "audio/p1a466884.wav",
     "text": "会议改到了二楼的小会议室举行。",
     "clips": [
      {
       "id": "c33d91808",
       "src": "audio/c33d91808.wav"
      },
      {
       "id": "c4b5c1a95",
       "src": "audio/c4b5c1a95.wav"
      },
      {
       "id": "cd4f398ee",
       "src": "audio/cd4f398ee.wav"
      },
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
      }
     ],
     "g": 1,
     "s": 1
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
     ],
     "g": 6,
     "s": 1
    },
    {
     "id": "t730b89dc",
     "prompt": "audio/p8c3d5f16.wav",
     "text": "The report is divided into three sections and a short appendix.",
     "clips": [
      {
       "id": "cea9e7ab5",
       "src": "audio/cea9e7ab5.wav"
      },
      {
       "id": "c0397a31d",
       "src": "audio/c0397a31d.wav"
      },
      {
       "id": "c17985d06",
       "src": "audio/c17985d06.wav"
      },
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
      }
     ],
     "g": 3,
     "s": 0
    },
    {
     "id": "t3911c9b0",
     "prompt": "audio/pc88b2875.wav",
     "text": "厨房的窗户正对着楼后面的小花园。",
     "clips": [
      {
       "id": "c791572d5",
       "src": "audio/c791572d5.wav"
      },
      {
       "id": "c9682e074",
       "src": "audio/c9682e074.wav"
      },
      {
       "id": "c219763c5",
       "src": "audio/c219763c5.wav"
      },
      {
       "id": "cf551abfd",
       "src": "audio/cf551abfd.wav"
      },
      {
       "id": "c991f77c9",
       "src": "audio/c991f77c9.wav"
      },
      {
       "id": "ce0412118",
       "src": "audio/ce0412118.wav"
      }
     ],
     "g": 6,
     "s": 1
    },
    {
     "id": "t44becdce",
     "prompt": "audio/pc6cd75e9.wav",
     "text": "She turned left at the corner and walked toward the bus stop.",
     "clips": [
      {
       "id": "cab215122",
       "src": "audio/cab215122.wav"
      },
      {
       "id": "cc1f6192b",
       "src": "audio/cc1f6192b.wav"
      },
      {
       "id": "ca2aa216a",
       "src": "audio/ca2aa216a.wav"
      },
      {
       "id": "c5b74c718",
       "src": "audio/c5b74c718.wav"
      },
      {
       "id": "c279e6933",
       "src": "audio/c279e6933.wav"
      },
      {
       "id": "c01504585",
       "src": "audio/c01504585.wav"
      }
     ],
     "g": 5,
     "s": 0
    },
    {
     "id": "t8f4ecb4f",
     "prompt": "audio/p8e7aa6e9.wav",
     "text": "The library closes at six o'clock from Monday to Friday.",
     "clips": [
      {
       "id": "c66eebc57",
       "src": "audio/c66eebc57.wav"
      },
      {
       "id": "cab74fe57",
       "src": "audio/cab74fe57.wav"
      },
      {
       "id": "cff8b2a6a",
       "src": "audio/cff8b2a6a.wav"
      },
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
      }
     ],
     "g": 0,
     "s": 0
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
     ],
     "g": 1,
     "s": 1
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
     ],
     "g": 4,
     "s": 0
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
     ],
     "g": 6,
     "s": 0
    },
    {
     "id": "t8bed5b65",
     "prompt": "audio/pd7a7a3cc.wav",
     "text": "The subway to the city center runs every ten minutes.",
     "clips": [
      {
       "id": "ceea33d4e",
       "src": "audio/ceea33d4e.wav"
      },
      {
       "id": "cd61b5e08",
       "src": "audio/cd61b5e08.wav"
      },
      {
       "id": "c1543c8ef",
       "src": "audio/c1543c8ef.wav"
      },
      {
       "id": "c9c31b930",
       "src": "audio/c9c31b930.wav"
      },
      {
       "id": "ccb348cea",
       "src": "audio/ccb348cea.wav"
      },
      {
       "id": "c32e4034c",
       "src": "audio/c32e4034c.wav"
      }
     ],
     "g": 3,
     "s": 0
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
     ],
     "g": 4,
     "s": 1
    },
    {
     "id": "t7aa95416",
     "prompt": "audio/pc88b2875.wav",
     "text": "The new class schedule will be posted on the notice board tomorrow.",
     "clips": [
      {
       "id": "cf0acdebe",
       "src": "audio/cf0acdebe.wav"
      },
      {
       "id": "c1075a5b0",
       "src": "audio/c1075a5b0.wav"
      },
      {
       "id": "ca60741f3",
       "src": "audio/ca60741f3.wav"
      },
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
      }
     ],
     "g": 6,
     "s": 0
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
     ],
     "g": 0,
     "s": 0
    },
    {
     "id": "ta598d0db",
     "prompt": "audio/p6bad6be2.wav",
     "text": "The kitchen window faces the small garden behind the building.",
     "clips": [
      {
       "id": "c807c7e30",
       "src": "audio/c807c7e30.wav"
      },
      {
       "id": "cb2c55523",
       "src": "audio/cb2c55523.wav"
      },
      {
       "id": "c7a98b9ac",
       "src": "audio/c7a98b9ac.wav"
      },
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
      }
     ],
     "g": 0,
     "s": 0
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
     ],
     "g": 7,
     "s": 1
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
     ],
     "g": 5,
     "s": 1
    },
    {
     "id": "t265c28ea",
     "prompt": "audio/pe255accb.wav",
     "text": "这份报告分为三个部分和一个简短的附录。",
     "clips": [
      {
       "id": "ca7d83351",
       "src": "audio/ca7d83351.wav"
      },
      {
       "id": "ce1cd7be8",
       "src": "audio/ce1cd7be8.wav"
      },
      {
       "id": "c98e6e5b7",
       "src": "audio/c98e6e5b7.wav"
      },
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
      }
     ],
     "g": 1,
     "s": 1
    },
    {
     "id": "tdc56dc87",
     "prompt": "audio/p7dabe929.wav",
     "text": "The library closes at six o'clock from Monday to Friday.",
     "clips": [
      {
       "id": "c7df2fc58",
       "src": "audio/c7df2fc58.wav"
      },
      {
       "id": "cb093e3b4",
       "src": "audio/cb093e3b4.wav"
      },
      {
       "id": "cb870e4e1",
       "src": "audio/cb870e4e1.wav"
      },
      {
       "id": "cf000e394",
       "src": "audio/cf000e394.wav"
      },
      {
       "id": "c22867c53",
       "src": "audio/c22867c53.wav"
      },
      {
       "id": "c8bb9c912",
       "src": "audio/c8bb9c912.wav"
      }
     ],
     "g": 7,
     "s": 0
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
     ],
     "g": 3,
     "s": 1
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
     ],
     "g": 2,
     "s": 0
    },
    {
     "id": "t49a047dc",
     "prompt": "audio/pe255accb.wav",
     "text": "The subway to the city center runs every ten minutes.",
     "clips": [
      {
       "id": "cb766ff10",
       "src": "audio/cb766ff10.wav"
      },
      {
       "id": "c5d111a9d",
       "src": "audio/c5d111a9d.wav"
      },
      {
       "id": "c8df05f25",
       "src": "audio/c8df05f25.wav"
      },
      {
       "id": "cc0099eba",
       "src": "audio/cc0099eba.wav"
      },
      {
       "id": "c864fa3f3",
       "src": "audio/c864fa3f3.wav"
      },
      {
       "id": "c7aac319f",
       "src": "audio/c7aac319f.wav"
      }
     ],
     "g": 1,
     "s": 0
    },
    {
     "id": "t12cc86e3",
     "prompt": "audio/pc6cd75e9.wav",
     "text": "包裹星期二到了，放在了前台。",
     "clips": [
      {
       "id": "c0d26efa0",
       "src": "audio/c0d26efa0.wav"
      },
      {
       "id": "cd573e7bb",
       "src": "audio/cd573e7bb.wav"
      },
      {
       "id": "c58d62944",
       "src": "audio/c58d62944.wav"
      },
      {
       "id": "ca5721c6a",
       "src": "audio/ca5721c6a.wav"
      },
      {
       "id": "c5a789b32",
       "src": "audio/c5a789b32.wav"
      },
      {
       "id": "cef3e4144",
       "src": "audio/cef3e4144.wav"
      }
     ],
     "g": 5,
     "s": 1
    },
    {
     "id": "taecb9e68",
     "prompt": "audio/p7dabe929.wav",
     "text": "商店里的大部分商品是按照颜色摆放的。",
     "clips": [
      {
       "id": "c4dbd6e02",
       "src": "audio/c4dbd6e02.wav"
      },
      {
       "id": "c733c6676",
       "src": "audio/c733c6676.wav"
      },
      {
       "id": "c5377899a",
       "src": "audio/c5377899a.wav"
      },
      {
       "id": "ce9f91484",
       "src": "audio/ce9f91484.wav"
      },
      {
       "id": "c1f124a78",
       "src": "audio/c1f124a78.wav"
      },
      {
       "id": "c7f60b9fa",
       "src": "audio/c7f60b9fa.wav"
      }
     ],
     "g": 7,
     "s": 1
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
     ],
     "g": 5,
     "s": 0
    }
   ],
   "per_rater": 1,
   "repeats": []
  }
 },
 "submit_url": "",
 "minutes": "26–34",
 "version": "2026-b1r0k1n48"
};
