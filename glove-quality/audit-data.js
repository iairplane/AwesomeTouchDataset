window.gloveAudit = {
  "recommendation": "要扩量先从 EgoForce 做按指掩码筛选。需要手姿时优先 HumanTouch，需要全手接触与切向变化时优先 TouchScale。精确接触监督和 CARD 重定向均需补手物或接触界面证据。",
  "coverageNote": "横条展示各自行中已核对的工程覆盖。EgoForce 和 HumanTouch 使用发布掩码，TouchScale 使用头摄有帧区间和原生法向时戳。可入选量按各行的视角和窗判定口径计算。训练放行还需结合许可与下游目标。",
  "datasets": [
    {
      "name": "EgoForce",
      "tag": "conditional",
      "disposition": "扩量候选",
      "volume": "735.61 h",
      "duration": "单段中位 122.8 秒",
      "auditCount": "30 随机 + 10 难例",
      "briefHours": "头摄＋双手指尖候选约 648 h",
      "advantage": "规模最大。头戴双目和双腕适合互补，指尖读数可做长段和多阶段任务的数据底座。",
      "problem": "只有指尖阵列。随机样本 E09 右手只在 1,071/4,030 个发布帧有读数。E23 整个抽窗都有指通道被屏蔽。",
      "use": "合并双手掩码，按目标指和视角选段。优先用握持、工具操作与多阶段整段做小试。",
      "engineering": "30 条随机原流中 126,570/130,408 帧双手共同有效。工程覆盖估计 708 h（95% 近似区间 659–736 h）。",
      "maskCoverage": 0.9705692902275934,
      "effective": "头摄＋双手指尖的抽帧联合可用估计 648 h（95% 近似区间 570–726 h）。",
      "scoreDenominator": "30 条随机",
      "scores": {
        "A1": [
          17,
          13,
          0,
          0
        ],
        "A2": [
          14,
          11,
          0,
          5
        ],
        "A3": [
          30,
          0,
          0,
          0
        ],
        "A4": [
          8,
          21,
          1,
          0
        ],
        "A5": [
          17,
          13,
          0,
          0
        ]
      },
      "links": [
        [
          "固定发布版本",
          "https://huggingface.co/datasets/zhicao/EgoForce/tree/76d8ec55a8e000cde1abe99b92c15366330b9366"
        ],
        [
          "发布说明与许可",
          "https://huggingface.co/datasets/zhicao/EgoForce"
        ],
        [
          "目录条目",
          "../#ego_force"
        ]
      ]
    },
    {
      "name": "HumanTouch",
      "tag": "use",
      "disposition": "优先用手姿",
      "volume": "132.29 h",
      "duration": "单段中位 24.0 秒",
      "auditCount": "30 随机 + 10 难例",
      "briefHours": "严格头摄窗口候选约 69 h",
      "advantage": "发布相机、双腕和每手 25 点骨架，同网格有双手压力。抓放、折叠、开合的粗粒度阶段清楚。",
      "problem": "33 条录像缺对应状态文件。拧螺母的接触界面遮挡明显。30 条随机录制中 22 条可见反向操作或复位。",
      "use": "做手部动作与压力表征学习。语言策略先切正向动作，接触监督补腕摄与分区信号，重定向补物体追踪。",
      "engineering": "60,097/60,097 个随机样本发布状态帧两手与手姿掩码齐。30 条头摄容器索引和状态长度一致。",
      "maskCoverage": 1.0,
      "effective": "严格头摄窗口筛选估计 69 h（95% 近似区间 45–92 h）。先换视角或切段的候选另列。",
      "scoreDenominator": "30 条随机",
      "scores": {
        "A1": [
          24,
          5,
          1,
          0
        ],
        "A2": [
          13,
          14,
          0,
          3
        ],
        "A3": [
          27,
          0,
          0,
          3
        ],
        "A4": [
          25,
          0,
          0,
          5
        ],
        "A5": [
          15,
          12,
          3,
          0
        ]
      },
      "links": [
        [
          "固定发布版本",
          "https://huggingface.co/datasets/chuqiaoLyu/Xspark-HumanTouch/tree/81822a10cac5def2638db546eaeced581d71a8b5"
        ],
        [
          "ModelScope 许可",
          "https://www.modelscope.cn/datasets/chuqiaoLyu/Xspark-HumanTouch"
        ],
        [
          "目录条目",
          "../#twintouch"
        ]
      ]
    },
    {
      "name": "TouchScale",
      "tag": "use",
      "disposition": "优先用密集触觉",
      "volume": "100.00 h",
      "duration": "单段中位 21.9 秒",
      "auditCount": "30 随机 + 10 难例",
      "briefHours": "预览＋原流候选约 87 h",
      "advantage": "22 个场景，头部 RGB-D、双腕、每手 880 点及法向／切向数据。26/30 个随机预览窗可直接做动作级筛选。",
      "problem": "杯口、插头、工具尖等局部界面常遮挡。原流打包在 430 个分片中，先从预览挑片有助于减少接入时的原流下载。",
      "use": "先用搬放、擦拭和柔性物操作。旋拧、插入等只标可见的动作阶段，精确界面需要额外追踪。",
      "engineering": "核对 43 条原流（30 随机、10 难例、3 摸底），每手最近邻 P95 为 6.8–16.8 ms。头摄有新帧支持的 1331.9 秒中，1331.9 秒在 ±33 ms 内两手均有有效法向样本。",
      "maskCoverage": 1.0,
      "effective": "预览与原流配对交集的窗口筛选估计 87 h（95% 近似区间 69–95 h）。",
      "scoreDenominator": "30 条随机",
      "scores": {
        "A1": [
          22,
          8,
          0,
          0
        ],
        "A2": [
          25,
          5,
          0,
          0
        ],
        "A3": [
          29,
          1,
          0,
          0
        ],
        "A4": [
          0,
          0,
          0,
          30
        ],
        "A5": [
          16,
          14,
          0,
          0
        ]
      },
      "links": [
        [
          "固定发布版本",
          "https://huggingface.co/datasets/2077AIDataFoundation/TouchScale/tree/74914cc2e11d0a7f37ddbe5d57db4fe4e14a0a7e"
        ],
        [
          "发布方项目与示例",
          "https://touch-scale.github.io/"
        ],
        [
          "目录条目",
          "../#touchscale"
        ]
      ]
    }
  ],
  "cases": [
    {
      "title": "EgoForce · 右手触觉缺测",
      "label": "筛掉缺测窗",
      "className": "exclude",
      "note": "E09 做电脑背板操作，右手全段有效 1,071/4,030 帧。本次约 5.93 秒抽窗中，两手共同有效仅约 0.74 秒。",
      "chart": "bar",
      "values": [
        {
          "label": "抽查窗内双手共同有效",
          "detail": "0.74 / 5.93 秒",
          "ratio": 0.1239460370994941
        },
        {
          "label": "全段右手有效帧",
          "detail": "1,071 / 4,030 帧",
          "ratio": 0.26575682382133997
        }
      ],
      "source": "https://huggingface.co/datasets/zhicao/EgoForce/tree/76d8ec55a8e000cde1abe99b92c15366330b9366"
    },
    {
      "title": "HumanTouch · 拧螺母",
      "label": "只用可见阶段",
      "className": "conditional",
      "note": "头摄被双手和手套挡住。复看双腕仍难看到螺接界面，可保留任务级配对。",
      "chart": "steps",
      "values": [
        {
          "label": "头摄",
          "detail": "手套遮住螺母"
        },
        {
          "label": "双腕复查",
          "detail": "螺接界面仍受遮挡"
        },
        {
          "label": "触觉",
          "detail": "左手有响应，受力界面未确认"
        }
      ],
      "source": "https://huggingface.co/datasets/chuqiaoLyu/Xspark-HumanTouch/tree/81822a10cac5def2638db546eaeced581d71a8b5"
    },
    {
      "title": "TouchScale · 双手移托盘",
      "label": "优先入选",
      "className": "use",
      "note": "从低响应到抓住托盘边、抬起并移放，头摄与腕摄可互证。可支持动作级预训练。",
      "chart": "steps",
      "values": [
        {
          "label": "接近",
          "detail": "读数接近背景"
        },
        {
          "label": "抓住托盘边",
          "detail": "双手响应上升"
        },
        {
          "label": "放置托盘",
          "detail": "松手后响应回落"
        }
      ],
      "source": "https://huggingface.co/datasets/2077AIDataFoundation/TouchScale/tree/74914cc2e11d0a7f37ddbe5d57db4fe4e14a0a7e"
    },
    {
      "title": "EgoForce · 拉展布料",
      "label": "保留待判",
      "className": "conditional",
      "note": "双手拿住白布时指尖汇总接近背景。软物低载、掌面未覆盖和指通道掩码都需按原始证据判断。",
      "chart": "steps",
      "values": [
        {
          "label": "画面",
          "detail": "双手拉展布料"
        },
        {
          "label": "触觉",
          "detail": "指尖汇总接近背景"
        },
        {
          "label": "取舍",
          "detail": "保留动作配对，接触起落待核"
        }
      ],
      "source": "https://huggingface.co/datasets/zhicao/EgoForce/tree/76d8ec55a8e000cde1abe99b92c15366330b9366"
    },
    {
      "title": "HumanTouch · 折好后又展开",
      "label": "任务需切片",
      "className": "conditional",
      "note": "一条录制里有展开、折好和再次摊开。训练折叠任务时只选正向阶段。",
      "chart": "steps",
      "values": [
        {
          "label": "前段",
          "detail": "展开布料"
        },
        {
          "label": "18.4–25.0 秒",
          "detail": "布料折成小块"
        },
        {
          "label": "约 31 秒",
          "detail": "布料已重新展开"
        }
      ],
      "source": "https://huggingface.co/datasets/chuqiaoLyu/Xspark-HumanTouch/tree/81822a10cac5def2638db546eaeced581d71a8b5"
    },
    {
      "title": "TouchScale · 夹具放泡棉",
      "label": "只标手握工具",
      "className": "conditional",
      "note": "能看清一手握夹具及触觉区亮起。泡棉、夹头与透明杯之间的接触只在有限视角可见。",
      "chart": "steps",
      "values": [
        {
          "label": "手与夹具",
          "detail": "腕摄和触觉均可对照"
        },
        {
          "label": "夹头与泡棉",
          "detail": "接触区域部分遮挡"
        },
        {
          "label": "泡棉与杯口",
          "detail": "落杯过程证据有限"
        }
      ],
      "source": "https://huggingface.co/datasets/2077AIDataFoundation/TouchScale/tree/74914cc2e11d0a7f37ddbe5d57db4fe4e14a0a7e"
    }
  ],
  "metrics": [
    [
      "P1 · 同步",
      "头摄与预对齐触觉索引 P95 数值差 ≤0.012 ms。真实接触偏移待测。",
      "使用 60 Hz 共享发布索引，独立源时钟偏移未测。",
      "核对 43 条原流（30 随机、10 难例、3 摸底），每手最近邻 P95 为 6.8–16.8 ms。腕部放瓶案例可区分卸载和手指分离，独立同步误差待测。"
    ],
    [
      "P2 · 坏点",
      "十指未屏蔽且双手有效的发布帧 75,597/130,408。发布器屏蔽与硬件坏点分开。",
      "少变分区出现 15/360 录制×分区配对。活跃加载覆盖和坏点待测。",
      "几乎无变化只记低激发。原始税尔级故障需要同部位已知加载。"
    ],
    [
      "P3 · 饱和",
      "独立量程证据不足。可从高载难例补查已知量程。",
      "原始导出量与量程关系待核。",
      "预览缩放随片变化。已确认量程和源值相结合后可测。"
    ],
    [
      "P4 · 漂移",
      "独立同会话无载参考不足。",
      "长段有复位可作候选静息区，实际无载需看片确认。",
      "短录制为主。跨录制同设备、同材料的独立无载基准待核。"
    ],
    [
      "P5 · 噪声",
      "低力与被屏蔽分别处理。独立无载/已知加载待核。",
      "总压力近底时仍看见指尖夹持。建议比较分区，再估噪声。",
      "短暂触觉活动和接近基线可在预览找候选。原信号值才可计 SNR。"
    ],
    [
      "P6 · 断流",
      "配对发布头摄时戳重复 0.683%，>66.7 ms 间隔 0.019%（78,147,255 个间隔）。",
      "随机样本发布状态 60,097 帧无 >1.5 倍帧周期长间隔。",
      "原流测量 38 个 >1.5 倍中位周期的头摄间隔（39,957 帧）。"
    ],
    [
      "P7 · 空间映射",
      "每手 5×12 指尖通道。掌面未覆盖。",
      "每手 360 有位置压力点，发布维度 460；每手 25 点骨架。",
      "每手 880 点、15 垫，提供局部位置与切向字段。"
    ],
    [
      "P8 · 力标定",
      "牛顿字段可复用。跨会话绝对力误差待独立加载。",
      "本轮按发布原压力量使用，绝对力待校验。",
      "数据卡给单点法向牛顿并附标定文件。切向轴和跨手套绝对精度待验证。"
    ],
    [
      "P9 · 标签",
      "按可见操作确认任务类。通道屏蔽与标签错误分别记录。",
      "多条有任务完成后复位，语言标签按阶段细分。",
      "数量按 953 ID、920 唯一名称列。双手要求与实际分工有少数差异。"
    ],
    [
      "P10 · 任务完整",
      "时长中位 122.8 秒，长片有多个动作和准备/结束段。",
      "发布时长中位 24.0 秒。成对掩码完整的一段也可能含逆操作。",
      "发布时长中位 21.9 秒。最长难例约 118 秒，视触可用性随阶段变化。"
    ],
    [
      "P11 · 规模",
      "18,373 条头摄中 18,311 条有配对触觉，差 62 条。",
      "17,608 条头摄元数据中 17,575 条有成套文件，差 33 条。",
      "15,324 唯一 ID 的元数据合计 100.00 h。完整 500 h 未计入交付。"
    ],
    [
      "P12 · 许可",
      "CC BY-NC 4.0。",
      "ModelScope 标为 CC BY-NC 4.0。",
      "CC BY-NC 4.0，受访问条款管理。"
    ]
  ],
  "secondReading": "独立复看由两次独立模型判读完成。EgoForce 10 条中 28/39 个可比较分项一致。HumanTouch 10 条中 41/47 个可比较分项一致。TouchScale 10 条中 32/40 个可比较分项一致。",
  "agreement": {
    "EgoForce": {
      "A1": {
        "matches": 7,
        "comparable": 10,
        "kappa": 0.21052631578947367
      },
      "A2": {
        "matches": 6,
        "comparable": 9,
        "kappa": 0.4
      },
      "A3": {
        "matches": 10,
        "comparable": 10,
        "kappa": null
      },
      "A4": {
        "matches": 0,
        "comparable": 0,
        "kappa": null
      },
      "A5": {
        "matches": 5,
        "comparable": 10,
        "kappa": 0.19354838709677424
      }
    },
    "HumanTouch": {
      "A1": {
        "matches": 9,
        "comparable": 10,
        "kappa": 0.6153846153846154
      },
      "A2": {
        "matches": 7,
        "comparable": 9,
        "kappa": 0.5714285714285714
      },
      "A3": {
        "matches": 9,
        "comparable": 9,
        "kappa": null
      },
      "A4": {
        "matches": 9,
        "comparable": 9,
        "kappa": null
      },
      "A5": {
        "matches": 7,
        "comparable": 10,
        "kappa": 0.6511627906976745
      }
    },
    "TouchScale": {
      "A1": {
        "matches": 8,
        "comparable": 10,
        "kappa": 0.4117647058823529
      },
      "A2": {
        "matches": 8,
        "comparable": 10,
        "kappa": 0.375
      },
      "A3": {
        "matches": 9,
        "comparable": 10,
        "kappa": 0.6153846153846154
      },
      "A4": {
        "matches": 0,
        "comparable": 0,
        "kappa": null
      },
      "A5": {
        "matches": 7,
        "comparable": 10,
        "kappa": 0.34782608695652173
      }
    }
  },
  "samples": [
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E01",
      "task": "Pour water",
      "window": "15.60–20.80 s",
      "scores": [
        "1",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "头摄可见绿壶、杯和双手。局部先持壶再转腕，右手有低幅持续响应。液面和接触点难核对。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E02",
      "task": "Wooden Shape Matching",
      "window": "40.03–45.75 s",
      "scores": [
        "2",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "彩色拼块和插槽在头摄中清楚。右手近 45 秒翻移拼块，触觉抬升，放置的整体动作可判。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E03",
      "task": "Check the ruler",
      "window": "59.75–65.73 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "尺子与双手在画面内，62–62.5 秒左手取尺附近左侧响应升降，可辨换手动作。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E04",
      "task": "Origami",
      "window": "37.25–42.57 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "双手折黄纸，37.8–38.3 秒信号对应一次压折。约 39.5 秒视线抬高，部分手指动作在画面底缘。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E05",
      "task": "Quality inspection of tableware",
      "window": "64.37–70.22 s",
      "scores": [
        "2",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "桌面盒与杯碟明显。约 68.7 秒白色餐具换手时右手响应迅速回落，左手响应上升。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E06",
      "task": "Sorting Brushes",
      "window": "0.00–5.80 s",
      "scores": [
        "1",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "开场双手与待分拣画笔都在画面中。约 5.3 秒右手开始拾取时信号上升。开场触觉有效掩码需保留。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E07",
      "task": "Unpacking andAttaching BookCovers",
      "window": "33.35–38.91 s",
      "scores": [
        "1",
        "U",
        "2",
        "2",
        "1"
      ],
      "note": "书本和薄套可在概览辨认。33.6–38.7 秒手与薄套落到取景下缘，关键贴合看不见，曲线多近背景。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E08",
      "task": "Clean the glasses",
      "window": "125.43–131.40 s",
      "scores": [
        "2",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "双手在桌面反复取放黑色杯具。129 秒后左手抬起物体时有持续负载变化，保持和放回可作阶段学习。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E09",
      "task": "Disassembly andAssembly of Computer Backplane",
      "window": "94.84–100.77 s",
      "scores": [
        "1",
        "U",
        "2",
        "0",
        "2"
      ],
      "note": "背板和双手在画面内。随机窗约 5.93 秒，只有约 0.735 秒双手配对有效。右手长段缺流。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E10",
      "task": "Organize and categorize hair ties",
      "window": "11.37–17.06 s",
      "scores": [
        "2",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "对编号盒和小件做分类。12–13 秒双手共持编号件，左手 15 秒前后翻动时响应可复核。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E11",
      "task": "Quality inspection of tableware",
      "window": "99.71–105.58 s",
      "scores": [
        "2",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "纸盒、包装和双手均可见。100–105 秒重复抓放薄包装，左右手轮流有响应。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E12",
      "task": "Small Bead Classification",
      "window": "35.09–40.93 s",
      "scores": [
        "1",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "绿盘和挑拣动作可辨，右侧约 40.5 秒信号抬升。具体珠子与指尖被挡，标签只做到动作阶段。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E13",
      "task": "Small Bead Classification",
      "window": "35.76–41.72 s",
      "scores": [
        "2",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "头摄能看到两手在绿盘上分类。36–41.5 秒手套挡住珠子、触觉变化弱，单颗抓取证据不足。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E14",
      "task": "Quality inspection of tableware",
      "window": "188.76–194.66 s",
      "scores": [
        "1",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "纸盒和白色杯具可辨，189 秒前后右手负载由高变低。后半手指在画面下缘且杯缘接触难看清。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E15",
      "task": "Small Bead Classification",
      "window": "82.89–88.81 s",
      "scores": [
        "1",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "绿盘与格盒之间的小动作可见，手指位置与珠子之间的接触无法由此判定。曲线是弱响应。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E16",
      "task": "Sorting Brushes",
      "window": "135.83–141.73 s",
      "scores": [
        "1",
        "2",
        "2",
        "2",
        "1"
      ],
      "note": "片段开始左手放下刷具附近响应回落。137.5–140.5 秒操作转向笔记本界面，排除结束录制控制动作。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E17",
      "task": "Store the beads",
      "window": "152.84–158.71 s",
      "scores": [
        "1",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "左手在浅蓝盘上移动半透明小件，右手在盘边。约 154 秒左手有独立力峰，手物关系可识别。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E18",
      "task": "Store the beads",
      "window": "215.10–221.07 s",
      "scores": [
        "2",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "整理浅蓝盘和小袋，手与目标区在画面下缘。可用于粗动作配对，单颗珠子接触与左右力峰归属不明。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E19",
      "task": "untie the shoelaces",
      "window": "0.00–5.78 s",
      "scores": [
        "1",
        "U",
        "2",
        "1",
        "2"
      ],
      "note": "随机窗是解鞋带前的准备，蓝鞋、双手及桌面可见，触觉近背景。仅作有上下文的等待或接近片段。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E20",
      "task": "Fold clothes",
      "window": "23.95–29.93 s",
      "scores": [
        "2",
        "1",
        "2",
        "1",
        "2"
      ],
      "note": "24–30 秒双手拉展浅色布料，画面动作清楚，指尖力接近背景且有局部筛除。弱信号可用于配对，不能标布料的接触起落。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E21",
      "task": "Organize Toolbox",
      "window": "23.48–29.35 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "工具盒与双手反复捏、放小件。临近 29 秒左手变为持握/稳定，左手强响应，指腹与工具的接触法向仍未测。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E22",
      "task": "Removing andInstalling Nuts",
      "window": "11.91–17.87 s",
      "scores": [
        "2",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "双手在桌面螺件附近操作，12–18 秒有明显左右交替响应。手套遮住螺纹及具体旋转轴。9000 帧尾部可见放开工件并将双手撤出。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E23",
      "task": "Small Bead Classification",
      "window": "44.77–50.37 s",
      "scores": [
        "2",
        "U",
        "2",
        "1",
        "1"
      ],
      "note": "窗内已接近分拣结束，手停在绿盘近侧。所有帧都有指通道被遮蔽，近零读数不能当作无接触真值。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E24",
      "task": "Sorting Brushes",
      "window": "83.68–89.66 s",
      "scores": [
        "1",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "两手与桌面画笔可见，右手持握期间信号稳定，左手约 87–88 秒有波动。具体笔尖接触常在取景底缘。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E25",
      "task": "Check the ruler",
      "window": "0.00–5.95 s",
      "scores": [
        "2",
        "U",
        "2",
        "1",
        "2"
      ],
      "note": "随机窗在检查前，手和尺标同时入画，背景读数为零。可作有上下文的接近或等待样例。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E26",
      "task": "Check the ruler",
      "window": "5.93–11.86 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "彩色尺子逐个进入画面底部，两手信号有起落。局部目标出现在边缘，适合作动作级配对。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E27",
      "task": "Disassembly andAssembly of Shelves",
      "window": "105.63–111.50 s",
      "scores": [
        "2",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "组装框架时，107.5–109 秒双手抬起黑色杆件，力信号随转移升高并回落。精确插接位置要补腕视角。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E28",
      "task": "Organize Toolbox",
      "window": "65.25–71.18 s",
      "scores": [
        "2",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "打开的工具盒、上下格与两手可见。66–68 秒左手调整零件时有清楚响应，移动离开后回落。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E29",
      "task": "Organize and categorize hair ties",
      "window": "17.38–23.17 s",
      "scores": [
        "1",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "左手翻换绿色编号卡，18 秒前后卸力、22 秒再次持握可核。窗内始终至少有一指被发布器遮蔽，使用逐通道掩码。"
    },
    {
      "corpus": "EgoForce",
      "kind": "random",
      "label": "E30",
      "task": "Quality inspection of tableware",
      "window": "89.39–95.35 s",
      "scores": [
        "1",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "双手整理箱内的黑色包材。约 90.8 秒右手读数快速回落，画面同阶段释放，局部指通道仍有筛除。9000 帧结尾双手仍在处理包材，标为尾部待切。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E31",
      "task": "Sorting Brushes",
      "window": "27.60–33.12 s",
      "scores": [
        "1",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "左手托住黄色筒，约 32 秒交到右手后左手信号回落、右手抬升。三视角均有可复查资料。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E32",
      "task": "Small Bead Classification",
      "window": "11.66–17.49 s",
      "scores": [
        "1",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "13–22 秒从三视角可见右手在绿盘挑拣。16–18 秒主要响应来自左手支撑。遮挡使逐珠标签证据不足。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E33",
      "task": "Check the ruler",
      "window": "17.39–23.19 s",
      "scores": [
        "1",
        "1",
        "2",
        "2",
        "0"
      ],
      "note": "头摄中尺子主要操作在取景下缘之外，19 秒右腕视角可见握尺且右拇指读数 21.5 N。头摄排除，腕摄可用。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E34",
      "task": "Disassembly andAssembly of Computer Backplane",
      "window": "173.46–179.44 s",
      "scores": [
        "1",
        "2",
        "2",
        "1",
        "2"
      ],
      "note": "背板任务另一录制。左手稳定背板，173.7–177 秒持续响应，177.5 秒手退出时响应回落再上升。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E35",
      "task": "Removing andInstalling Nuts",
      "window": "148.94–154.90 s",
      "scores": [
        "1",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "蓝托盘前双手拧装螺件，153–155 秒逐渐出现负载。手指互遮且多个局部通道被筛除。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E36",
      "task": "Starting andHammering Nails",
      "window": "4.87–9.73 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "持锤和挥动清楚，6–7 秒右手握锤信号明显。信号来自手和锤柄，锤头击钉载荷需外部测量。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E37",
      "task": "lace up shoes",
      "window": "104.77–110.60 s",
      "scores": [
        "2",
        "2",
        "2",
        "1",
        "1"
      ],
      "note": "系鞋带阶段，右手约 109 秒拿起并拉动鞋带时响应突起。鞋带细线和指腹在头摄中常互相遮住。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E38",
      "task": "Origami",
      "window": "45.42–51.09 s",
      "scores": [
        "2",
        "1",
        "2",
        "1",
        "1"
      ],
      "note": "折叠绿色纸材阶段，几次捏折只伴低幅响应，可按折叠阶段训练，暂不支持贴合点监督。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E39",
      "task": "Pour water",
      "window": "29.12–34.94 s",
      "scores": [
        "1",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "右手持绿壶，29–35 秒移壶和倒水任务阶段与右手持续负载相符。液体流量和容器间受力另测。"
    },
    {
      "corpus": "EgoForce",
      "kind": "targeted",
      "label": "E40",
      "task": "Wooden Shape Matching",
      "window": "45.36–51.02 s",
      "scores": [
        "2",
        "1",
        "2",
        "1",
        "2"
      ],
      "note": "双手在不同木形状与插槽间切换，约 46 秒前两手均有响应，后续轻触幅度小。头摄可支持动作分段。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H01",
      "task": "将任意物体放入篮子",
      "window": "5.77–11.54 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "6.87–9.02 秒右手拿长方物放到篮中，随放手降到背景。约 10.47 秒左手接续移物并出现明显左侧响应。 6–12 秒右手将橙色物体放入，33.93 秒同色物体在篮外，末帧双手重新展开。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H02",
      "task": "将任意物体放入篮子",
      "window": "15.07–20.10 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "15.4–17.9 秒双手在篮沿近旁，右侧有持续响应后回零。手指与篮内物体重叠，不能分清右手拿取还是扶篮。 0.47 秒篮内较空，9.05 秒物体已入篮，25.33 秒蓝物在左侧拿出，末段篮与两手仍在画面内。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H03",
      "task": "将任意物体放入篮子",
      "window": "14.88–19.84 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "15.82–17.05 秒左手搬蓝色物至篮边时左侧读数升高。17.68 秒手回篮外且曲线近零，18.92 秒再次拿取时回升。 篮内蓝物和其他物件先移到桌面，12.4 秒篮内较空，16.9 秒后再次装入，首尾场景和动作可辨。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H04",
      "task": "将任意物体放入篮子",
      "window": "75.30–81.09 s",
      "scores": [
        "2",
        "2",
        "1",
        "2",
        "2"
      ],
      "note": "76.38–78.57 秒右手把橙色圆柱从篮内移到桌上，放下后右侧读数回落。属任务中的取出或复位阶段。 多个位置的篮内物体数量反复增加与减少，74 秒后有取出，154 秒近末端两手张开。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H05",
      "task": "堆叠碗",
      "window": "10.63–15.95 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "约 11.6–13 秒右手移紫碗、13.6–14.8 秒左手移碗，两个分区响应分先后，物品和双手都在画面内。 开头桌上只有一叠外观，约 8 秒三只紫碗分开，15.7 秒重新叠回。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H06",
      "task": "堆叠碗",
      "window": "0.00–3.27 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "约 0.62–1.43 秒左手先取紫碗，约 2.27–3.08 秒右手拿另一个碗。左右响应的先后顺序和画面一致。 0.1 秒一叠碗，3.28 秒三个分开放，6.47 秒合并成叠。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H07",
      "task": "堆叠碗",
      "window": "0.00–3.65 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "0.70–1.60 秒左手抓提紫碗伴随左侧响应上升。2.07–2.52 秒双手靠近两个碗，右侧有短脉冲，碗与碗的直接接触未独立确认。 近起点和末尾为一叠碗，2.2–6.1 秒分开三个碗并轮流拿起。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H08",
      "task": "堆叠碗",
      "window": "22.11–27.64 s",
      "scores": [
        "1",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "22.1–27.6 秒双手几乎固定在碗口，右侧有低幅稳定读数。可作持握背景，窗口内未见清晰堆叠动作。 手套持续遮挡碗口，部分点能看见多只碗，近末帧有两手分中，开始到单次结束阶段未能稳定复核。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H09",
      "task": "插入试管",
      "window": "10.72–16.08 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "约 11.73–14.42 秒能辨认多次取放试管，手套遮住管端与插孔。两手响应有重叠，仅标任务阶段和可见手。 0.25 秒蓝架较空，4.8–11 秒起更多试管插入，15.85 秒大部分取回桌面。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H10",
      "task": "插入试管",
      "window": "4.64–9.28 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "6.68–7.25 秒左手到橙帽试管并抬起，左侧此前上升后回落，右手一直靠近架子。插孔和指尖常被遮住，能保留动作配对。 初始在架外，6.97–9.47 秒多个管插入，13.7 秒部分已取回桌上。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H11",
      "task": "插入试管",
      "window": "5.77–11.54 s",
      "scores": [
        "2",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "右手在 7.58–9.03 秒多帧似张开立于架右侧，右侧在约 8.2 秒有大峰。插管动作和峰所在手难直接对应，保留难例用于查腕摄。 试管先在架外，约 11.8 秒可见多个橙帽在架中，17.1 秒回到架旁。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H12",
      "task": "插入试管",
      "window": "29.07–34.89 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "29–35 秒管架清楚且两手响应重叠。手套遮住接触的架孔，插入与扶持只能按粗阶段使用。 橙帽管从蓝架外到插在架中，再回到桌面，录制中有多个重复往返。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H13",
      "task": "将水果放到盘子上",
      "window": "5.07–10.15 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "2"
      ],
      "note": "6.67–9.20 秒左手拿深色果实放到盘中，末段盘两侧同时操作和读数抬升。单果抓握段的全手读数较低。 0.38 秒盘空，12.68 秒盘内有多种水果，25 秒再次盘空且果实在盘外。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H14",
      "task": "将水果放到盘子上",
      "window": "0.00–5.26 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "1.00–2.30 秒右手将橙色水果移到盘内，右手信号抬升后回落。3.62–4.28 秒再次移放和小峰对应。 7.88 秒盘内有三色果实，13.25 秒橙色果已出盘，15.53 秒橙黄两果都到桌上。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H15",
      "task": "将水果放到盘子上",
      "window": "4.07–8.14 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "2"
      ],
      "note": "4.33–6.37 秒桌上水果与双手看得见。6.88 秒左手持橙色物体离开盘边，右手随后在盘边操作时分区总响应抬升。精确触点被手套挡住。 起点盘边有水果，3.67 秒盘内积累三个，10.27 秒青色果已在盘外。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H16",
      "task": "将水果放到盘子上",
      "window": "39.22–44.82 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "2"
      ],
      "note": "约 39.6–42 秒右手接触盘缘及之后放松对应右侧升降。43.8 秒左手再伸进水果盘。盘缘支撑可以和取果单独标。 首帧盘空，11.77、39.22 和 65.9 秒均可见满盘。23.53、53.35 和近末又复位为空盘。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H17",
      "task": "将手机装入盒子",
      "window": "38.78–44.32 s",
      "scores": [
        "1",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "39–42 秒双手重叠在两个手机盒上，分区汇总交替上升。头摄难区分握持手机还是托盒，不能直接打逐对象接触标签。 8.3 秒多部手机在盒外，16.6–27.7 秒装入后 46.6 秒又见手机在盒外。末帧两手仍覆于手机。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H18",
      "task": "将手机装入盒子",
      "window": "0.00–3.21 s",
      "scores": [
        "0",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "右手在多个手机与盒之间移放，画面可辨任务。左手响应持续上升且右侧部分可见动作只有短脉冲，逐事件要看分区与腕摄。 6.42 秒录制从右手已握手机开始，近末帧双手仍在手机上且未见清楚放手或复位。只能做局部动作窗。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H19",
      "task": "将手机装入盒子",
      "window": "22.02–27.52 s",
      "scores": [
        "1",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "25.12–25.82 秒左手竖举橙色手机时左侧强响应，移向另一手后左侧读数回落。盒边细接触仍需近视角。 13–22 秒手机在盒边，29.95–37 秒可见空盒和取出摆放。末帧仍在移放，最终释放边界未确认。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H20",
      "task": "将手机装入盒子",
      "window": "59.99–65.99 s",
      "scores": [
        "1",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "65.62 秒可见举起橙色手机。62–65 秒手机、盒边和手套重叠且两手响应交替，需要腕摄区分夹手机或托盒。 从桌上多个手机逐个移入盒子，后段又见手机摆在盒外。近末仍在操作一个手机，最后放手未见。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H21",
      "task": "折叠衣物",
      "window": "0.00–5.11 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "1.6 秒双手展开紫衣，3.52–4.8 秒双手夹住布边并折叠，后段双手分区响应与其操作阶段对应。 衣物从团状展开并折成小块，17.38–21.47 秒展开回大面，25.17 秒回团状。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H22",
      "task": "折叠衣物",
      "window": "15.81–21.08 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "约 17–19.45 秒双手夹折衣边与平顺布料。左侧持续响应及之后回背景可与抓持、卸载阶段对应。 0.63 秒是团状，28.68 秒折成小块，35.43 秒重新展开，41.55 秒回团状。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H23",
      "task": "折叠衣物",
      "window": "10.51–15.77 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "10.85–12.17 秒双手拉展开布边后读数回落，约 14.8–15.45 秒两手重新夹折时读数上升，衣物形变清楚。 0.57 秒衣物团状，18.4–25.03 秒折成小块，30.92 秒已展开，36.25 秒再次回团状。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H24",
      "task": "折叠衣物",
      "window": "53.60–59.56 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "54.72–56.22 秒左手拉折布料，左侧读数先持续较高再回落。56.95 秒后布已在桌面压平，读数近背景。 紫衣从团状到铺展和折叠，90.05 秒重新铺展，105.6 秒回到褶团。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H25",
      "task": "将瓶子丢入垃圾桶",
      "window": "31.39–36.62 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "33.68 秒左手举瓶，右手在桶边有较大的持续读数。画面足以区分搬瓶和扶桶，放手边界和作用对象要分手记录。 画面同时有桌外瓶、桶内瓶及举瓶，序列前后可辨。桶口与手遮挡导致同一瓶进出难定。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H26",
      "task": "将瓶子丢入垃圾桶",
      "window": "5.15–10.30 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "7.42–8.05 秒右手将瓶状物举到桶口，右侧读数升高。约 8.7 秒物体落入桶附近后右侧降至背景。 前半段可见瓶向桶口移动，25.97 秒桌面和桶口都有瓶。稀疏帧无法确认它们是否为同一只瓶。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H27",
      "task": "将瓶子丢入垃圾桶",
      "window": "11.17–16.75 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "12.92 秒左手抬瓶到桶口，右手伴随桶壁附近持握有更大的持续读数。保留左右分工，禁止用总力峰标落瓶。 采样看到双手抓瓶与桶上方举瓶，近末帧显示可停止状态。桶壁挡住多次进出，具体瓶的逆向阶段无法从这些帧确定。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H28",
      "task": "将瓶子丢入垃圾桶",
      "window": "34.04–39.71 s",
      "scores": [
        "1",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "35.1–39.4 秒双手靠桶口且遮住部分瓶子。右侧约 37.9 秒有峰值，无法单凭这个峰确认哪一只瓶已释放。 大部分取帧时两手都在桶边，部分时点见瓶帽。桶口视线重叠，无法确认完整的放入与取出边界。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H29",
      "task": "将螺母拧到螺栓上",
      "window": "39.40–45.03 s",
      "scores": [
        "1",
        "U",
        "U",
        "U",
        "0"
      ],
      "note": "39.4–45 秒两手套在同一视线重叠，螺母和指腹基本看不见。左手有持续响应，头摄无法确认转动或完成接触。  小黑件在首尾短暂入画，拧动区几乎始终在双手套之间，不能确认关键接触与结束状态。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H30",
      "task": "将螺母拧到螺栓上",
      "window": "58.42–64.27 s",
      "scores": [
        "1",
        "U",
        "U",
        "U",
        "0"
      ],
      "note": "58.4–64.3 秒双拳挡住螺件，读数左右切换。头摄无法确认扭转和螺纹进展。 双手和白色桌面都在画面内，动作对象仅短暂露出，螺纹进展和终态不可确认。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H31",
      "task": "将螺母拧到螺栓上",
      "window": "63.79–69.59 s",
      "scores": [
        "1",
        "U",
        "U",
        "U",
        "0"
      ],
      "note": "63.8–69.6 秒左侧多次出现波包而螺件几乎始终夹在手套之间。头摄不能判定哪个峰属于拧紧、换握或左手支撑。 长录制多个取帧点仅见双手重叠，78.3 秒可见手短暂分开。拧紧与拆回的终态仍不可辨。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H32",
      "task": "将螺母拧到螺栓上",
      "window": "81.90–87.75 s",
      "scores": [
        "1",
        "U",
        "1",
        "U",
        "1"
      ],
      "note": "84.47–86.67 秒短暂看到桌面几个小件和两手分离。执行拧紧时小件在手套之间，头摄难判断螺纹接触和完成度。 84.83 和 167.12 秒小件置桌，多个中段时点双手覆盖接触区。装合和拆回无法确证。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H33",
      "task": "填装蛋托",
      "window": "0.00–5.50 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "2.42–4.48 秒可见双手靠近并操作蛋盒，同时触觉先右后左上升。遮挡限制逐指接触定位。 开始蛋在碗，32.33 秒三个蛋在托盘，近末帧蛋回到左碗，透明托盘在旁。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H34",
      "task": "填装蛋托",
      "window": "0.00–5.31 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "3–5 秒两手在透明蛋盒近旁活动且双侧读数增加，手套挡住盒盖与指腹，宜保留开盒阶段。 4.78 秒开蛋托，26.75 秒蛋在右侧蛋托且左碗近空，31.37 秒部分蛋重新出现在碗里。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H35",
      "task": "填装蛋托",
      "window": "11.22–16.83 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "14.38–15.08 秒右手接近并放入鸡蛋，右侧压力先升后退。16.48 秒蛋托内多颗鸡蛋可辨。 起点蛋在碗，23.57 秒多颗蛋在透明蛋托，27.63 秒蛋回到碗而蛋托在旁。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H36",
      "task": "填装蛋托",
      "window": "65.26–71.19 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "66.38–67.87 秒托盘内鸡蛋可见，约 68.6–70.83 秒右手再拿放，右侧响应多次起落。绝对载荷仍需独立标定。 数次在碗和蛋托间往复移放，114.63 秒蛋托有多个蛋，近末蛋向碗内集中。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H37",
      "task": "填装笔筒",
      "window": "5.38–10.75 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "7.73–9.08 秒左手在桌中央夹起细长物并转向容器，左侧响应上升。右手因镜头近而遮住筒口，插入时刻无法判读。 4.85 秒多支笔在桌，16.13 秒可见笔在筒中竖立，31.77 秒多支已又放回桌面。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H38",
      "task": "填装笔筒",
      "window": "0.00–5.43 s",
      "scores": [
        "2",
        "2",
        "2",
        "2",
        "2"
      ],
      "note": "约 1–4 秒右手拿放笔具与右侧持续读数对应。约 4.5 秒后换为左手拿取并出现左侧读数。 近起点笔筒和桌上笔可辨，约 18 秒从筒中操作，末段笔回桌面。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "random",
      "label": "H39",
      "task": "填装笔筒",
      "window": "11.85–17.77 s",
      "scores": [
        "2",
        "1",
        "2",
        "2",
        "1"
      ],
      "note": "13.72 秒和 17.4 秒右手在容器旁举细长物，右侧多次响应，左侧稳定。半透明筒口难看清，保留粗动作窗。 筒和细长物体在首末可定位，中段能看见举笔和手移到筒边。小件插入后再取出的方向证据不足。"
    },
    {
      "corpus": "HumanTouch",
      "kind": "targeted",
      "label": "H40",
      "task": "填装笔筒",
      "window": "51.99–57.77 s",
      "scores": [
        "2",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "约 53–55.25 秒左手向筒口移细物，右侧持续有响应且左侧多数时间低。只能确认操作阶段，插入的瞬间与受力侧需分区对照。 1.65 秒多支笔在筒外，32.93 和 74.65 秒有笔在筒内，108.13 秒已经把笔取回桌面。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T01",
      "task": "Clean the snack-placement area",
      "window": "5.51–11.02 s",
      "scores": [
        "2",
        "1",
        "2",
        "U",
        "2"
      ],
      "note": "5.5–9.2 秒右手用布擦台面，主要力峰在操作前后，擦拭中不能从预览定接触起点。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T02",
      "task": "Align and screw the spray-bottle nozzle assembly tight",
      "window": "11.13–16.70 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "11.2–16.7 秒左手稳瓶右手拧喷嘴。双手显示载荷随操作维持，精确螺纹接触被遮。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T03",
      "task": "Organize the drink-and-cup pickup area",
      "window": "10.52–15.78 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "10.5–15.8 秒先双手移放饮料再移杯，腕视角和双手热图可对照。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T04",
      "task": "Organize the self-serve pickup path",
      "window": "0.00–5.01 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "0–5 秒从悬手和低响应转为双手竖起菜单板，局部热图随抓持出现。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T05",
      "task": "Move the old sample into the drawer for temporary storage",
      "window": "5.41–10.81 s",
      "scores": [
        "1",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "5.4–10.8 秒开抽屉后抓红瓶移向抽屉，腕摄与触觉起伏对应。抽屉闭合后内部物体不可见。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T06",
      "task": "Hang the hanger with the jacket on the hanger rod",
      "window": "4.63–9.27 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "4.7–9.3 秒一手提衣物一手持衣架，双手压力从背景升高，稍后衣服挂上杆。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T07",
      "task": "Take the small blanket out of the storage basket and spread it flat on the table",
      "window": "0.00–5.59 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "开始数秒双手在篮外等待、响应接近背景。5.6 秒取毯时双手激活，取出与摊开清楚。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T08",
      "task": "Roll the towel into a cylinder",
      "window": "0.00–5.67 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "0–5.7 秒双手从悬手到滚毛巾，腕摄可见夹住布料，热图随后激活。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T09",
      "task": "Dry the inside of the plastic bowl with a dry towel",
      "window": "11.04–16.55 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "11–16.6 秒两手持红碗和布持续擦，碗内接触被手遮，腕视角可辨手与碗的阶段。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T10",
      "task": "Seal the dry snacks and keep them away from the wet zone",
      "window": "4.99–9.97 s",
      "scores": [
        "1",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "5–10 秒右手拿取并整理干零食包装，细小封口受遮挡，有同段右手触觉变化。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T11",
      "task": "Peel a potato",
      "window": "20.66–25.83 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "20.7–25.8 秒结束剥皮、放下土豆与工具，热图减弱。刀刃接触仅局部露出。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T12",
      "task": "Pick up a strip snack with chopsticks",
      "window": "5.40–10.80 s",
      "scores": [
        "1",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "5.4–10.8 秒右手持筷操作，筷尖与零食接触难确认。读数能做手工具配对。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T13",
      "task": "Put the dry bread into the prep bowl for later use",
      "window": "8.71–13.07 s",
      "scores": [
        "2",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "8.8–13 秒左手把小面包件移入碗中，后段总体触觉较弱，抓取信号待看分区原流。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T14",
      "task": "Clean the dust out of the module's seams",
      "window": "0.00–5.33 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "0–5.3 秒从准备到夹持小件、拿刷子，腕摄可见工具，但缝内接触不可判。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T15",
      "task": "Compare the same procedure with pliers and tweezers",
      "window": "5.41–10.81 s",
      "scores": [
        "1",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "5.4–10.8 秒右手抬取细工具伴随右侧响应。全段两种工具是否执行同样操作需密看。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T16",
      "task": "Cut out a tool-separator piece",
      "window": "29.66–35.60 s",
      "scores": [
        "1",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "29.7–35.6 秒左手拿小件，右手更换工具，剪切过程被遮，细件与触觉归属需原片选窗。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T17",
      "task": "Retrieve the rod from the container",
      "window": "10.71–16.07 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "10.7–16.1 秒右手用镊类工具提出细杆，头腕可辨，腕图也显示贴手接触。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T18",
      "task": "Pour the buffer solution from the beaker into the glass graduated cylinder up to the target mark",
      "window": "4.68–9.35 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "4.7–9.3 秒两手托住烧杯和量筒、持续倾倒，显示两侧响应。透明液面刻度不可判。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T19",
      "task": "Using both hands and a large plastic transfer pipette, aspirate the colored water from the 15 mL centrifuge tube standing upright in the rack and dispense it into the waste beaker, noticeably reducing the liquid in the tube, getting the waste liquid into the beaker, and keeping the rack stable",
      "window": "0.00–4.88 s",
      "scores": [
        "1",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "0–4.9 秒左右手分别取管和滴管，手工具与激活对应。最终液位只在完整原片核对。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T20",
      "task": "Using both hands, lift the washed wide-mouth plastic sample cup from upright on the anti-slip mat, flip it 180 degrees, and set it down slowly on the silicone drying mat, leaving it stably inverted mouth-down, and finishing with both hands not touching anything",
      "window": "0.00–4.52 s",
      "scores": [
        "2",
        "2",
        "1",
        "U",
        "2"
      ],
      "note": "0–4.5 秒左手首先提起透明杯，触觉升高。指示双手翻扣，右手角色需要细看确认。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T21",
      "task": "Using both hands, lift the tray holding two empty plastic beakers level from its original spot on the table and move it to the marked target area 30-50 cm away, placing the tray fully within the target area, keeping both beakers upright, and finishing with both hands not touching anything",
      "window": "0.00–4.99 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "0–5 秒从无载到两手抓托盘边并开始提起，双侧响应抬升。全局能辨认起终位置。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T22",
      "task": "Align the cable end with the connector and try inserting it",
      "window": "0.00–5.11 s",
      "scores": [
        "1",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "0–5.1 秒抓线端并移动，触觉短峰可对照。接头里侧看不清，插入成功要额外观察。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T23",
      "task": "Reopen the four untaped top flaps of the carton",
      "window": "10.47–15.70 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "10.5–15.7 秒翻开纸箱盖，双手与薄纸板的操作在腕摄可辨，左手显示更明显的响应。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T24",
      "task": "Apply the large adhesive bandage to the marked area on the foam",
      "window": "15.92–21.22 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "15.9–21.3 秒把绷带贴到泡棉上、沿边压平，触觉有重复起落。部分贴面被手掌盖住。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T25",
      "task": "Cover the ointment-coated foam target area with clean gauze",
      "window": "15.26–20.34 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "15.3–20.3 秒两手把纱布固定并按压，头部可见纱布位置，腕部补的是按压侧面。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T26",
      "task": "Fold the large gauze pad in half once along the centerline",
      "window": "20.22–25.27 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "20.3–25.2 秒将叠好纱布压住，右掌有反应，随后放开并回到低值。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T27",
      "task": "Use a silicone-head food clip to place a high-density rectangular foam block into the wide-mouth plastic cup",
      "window": "9.27–13.90 s",
      "scores": [
        "1",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "9.3–13.9 秒腕摄可证实握夹工具，夹取泡棉和落入透明杯的界面需逐帧核。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T28",
      "task": "Place the small gauze pad on the marked wound area on the foam",
      "window": "5.81–11.62 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "5.8–11.6 秒两手在泡棉定位并压纱布，头视角随头移动，腕摄仍能判断阶段。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T29",
      "task": "Fold a precut sheet of bubble wrap in half once",
      "window": "0.00–5.07 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "0–5.1 秒双手从靠近转为拿住气泡膜一侧，单侧先抬升。其后可以看到折起及最终放回。"
    },
    {
      "corpus": "TouchScale",
      "kind": "random",
      "label": "T30",
      "task": "Put the item into the bubble mailer and press the self-adhesive seal shut",
      "window": "0.00–5.47 s",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "0–5.5 秒两手准备信封、往开口送物，画面可辨，信封内的接触对象在后半被遮。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T31",
      "task": "Clean up and reset the tea-break table",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "115 秒复位桌面。叠杯、擦拭、移动托盘依次出现，多界面同时存在，适合按动作切段。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T32",
      "task": "Set up the plated-snack pickup area",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "25 秒布置点心盘。翻袋和倒出可见，后段显示压力弱，薄包装接触不能从预览单独确认。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T33",
      "task": "Place the cucumber snack in its section",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "2",
        "1",
        "U",
        "1"
      ],
      "note": "115 秒含多次切黄瓜和最后布置，发布标题只提摆放。可切分单动作或补细阶段标签。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T34",
      "task": "Turn the bell pepper over to the other side with one hand",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "约 2–10 秒右手拾取并转动甜椒，腕图清楚。相对低接触占比的录制仍有可用阶段。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T35",
      "task": "Organize the stable-vessel area",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "2"
      ],
      "note": "118 秒分次整理试管架、工具和容器，视触对应随阶段变化，整段统一标签粒度有限。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T36",
      "task": "Check the tactile rebound feel of the button",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "重复按小按钮的姿态可辨，接触区域常被厚手套遮。显示的几次脉冲不能当精确回弹力。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T37",
      "task": "Press and open the small rectangular box",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "约 13.7、27.3 秒两手反复掰透明盒，腕图补侧视。扣边和密封面隔着手套不可定。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T38",
      "task": "Turn the large 4x4 cube one full rotation in hand",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "2",
        "1",
        "U",
        "2"
      ],
      "note": "4–10 秒双手交替翻转和彩色方块放回，腕视图明确。确切整周角度需要物体姿态。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T39",
      "task": "Undo the charging cable's hook-and-loop strap and unwind the cable",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "1",
        "2",
        "U",
        "1"
      ],
      "note": "早期拆扎带时有明显读数。11.7 秒后两手展开细线、头部转向，触觉回到较弱水平，细线接触归属不清。"
    },
    {
      "corpus": "TouchScale",
      "kind": "targeted",
      "label": "T40",
      "task": "Cap the double-ended marker and pull it back off",
      "window": "按全段取代表帧",
      "scores": [
        "2",
        "2",
        "2",
        "U",
        "1"
      ],
      "note": "约 18–30 秒两手试装、拔取笔帽，末段有突出的显示峰。配合界面常遮挡，精确卡扣时点需额外观察。"
    }
  ]
};
