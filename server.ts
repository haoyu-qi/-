import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- Mock Data ---
  const MOCK_ROOMS = [
    { id: 'room_101', roomNumber: '101', name: '战略决策室', recordingCount: 12 },
    { id: 'room_102', roomNumber: '102', name: '产品研讨室', recordingCount: 8 },
    { id: 'room_201', roomNumber: '201', name: '市场分析室', recordingCount: 15 },
    { id: 'room_202', roomNumber: '202', name: '技术攻关室', recordingCount: 20 },
  ];

  const MOCK_PARTICIPANTS = [
    { name: "南昌会场 (发言人1)", role: "主持人", avatar: "" },
    { name: "南昌会场 (发言人2)", role: "主讲人", avatar: "" },
    { name: "上海会场 (发言人1)", role: "参会人", avatar: "" },
    { name: "上海会场 (发言人2)", role: "参会人", avatar: "" },
    { name: "北京会场 (发言人1)", role: "参会人", avatar: "" },
    { name: "广州会场 (发言人1)", role: "参会人", avatar: "" },
  ];

  const MOCK_TRANSCRIPT_CN = [
    { id: 1, time: 0, speaker: "南昌会场 (发言人1)", text: "好的，今天我们主要讨论下个季度的产品迭代计划。首先请产品部门介绍一下目前的进展和规划。" },
    { id: 2, time: 15, speaker: "南昌会场 (发言人2)", text: "谢谢。根据上次用户调研的结果，我们计划在下一个版本中重点优化以下三个功能模块：第一是搜索体验优化，第二是会议纪要的自动生成，第三是引入AI助手功能。" },
    { id: 3, time: 42, speaker: "上海会场 (发言人1)", text: "关于搜索体验优化，我们设计团队已经完成了初步的交互设计。主要改进了搜索结果的展示方式，增加了上下文预览功能，让用户可以更快地定位到相关内容。" },
    { id: 4, time: 75, speaker: "上海会场 (发言人2)", text: "从技术实现角度，搜索优化需要我们重构现有的索引结构，预计需要两周时间完成。会议纪要自动生成依赖于我们正在集成的NLP服务，目前已经完成了70%。" },
    { id: 5, time: 105, speaker: "南昌会场 (发言人1)", text: "好的，那AI助手功能的开发进度如何？这是客户反馈中呼声最高的需求。" },
    { id: 6, time: 120, speaker: "南昌会场 (发言人2)", text: "AI助手目前处于原型验证阶段。我们需要更多的数据来训练模型，以确保它能准确理解用户的指令。" },
    { id: 7, time: 140, speaker: "上海会场 (发言人1)", text: "界面上我们考虑使用悬浮窗的形式，这样用户在观看视频时可以随时唤起助手，而不会遮挡主要内容。" },
  ];

  const MOCK_MINUTES_CN = {
    summary: "本次会议制定了下一季度产品迭代计划，重点关注三个功能模块：搜索体验优化、会议纪要自动生成和AI助手功能。设计团队已完成搜索优化的交互设计，开发团队预计两周完成索引重构。NLP服务集成已完成70%，AI助手功能是客户关注重点。",
    keywords: ["产品迭代", "搜索优化", "会议纪要", "AI助手", "NLP服务"],
    todos: [
      { assignee: "上海会场 (发言人2)", text: "完成索引重构", deadline: "明天截止" },
      { assignee: "南昌会场 (发言人2)", text: "整理AI助手功能需求文档", deadline: "3天后截止" },
      { assignee: "上海会场 (发言人1)", text: "完成AI助手交互设计", deadline: "本周五前" }
    ],
    topics: [
      { time: 0, title: "会议开场与议程介绍", description: "主持人介绍本次会议的背景，旨在启动2025年度产品规划。会议将围绕过去一年的复盘、核心战略方向确定以及各部门预研任务分配三个主要议题展开。" },
      { time: 15, title: "产品迭代计划概述", description: "详细阐述了下一版本的重点优化方向。基于用户调研，团队一致决定聚焦于搜索体验优化、会议纪要自动生成及AI助手引入。这些改进旨在解决用户反馈中最紧迫的痛点。" },
      { time: 42, title: "搜索体验优化讨论", description: "展示了搜索优化的交互稿，强调了上下文预览的重要性。开发团队评估了技术难度，指出需要重构索引结构以支持新特性。" },
      { time: 105, title: "AI助手功能开发进度", description: "讨论了AI助手的原型验证情况及界面交互方案。团队一致认为需要更多数据支持模型训练。" }
    ]
  };

  const MOCK_CHAPTERS = [
    { time: 0, title: "会议开场与议程介绍", description: "主持人介绍背景及主要议题", thumbnail: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=300&q=80" },
    { time: 15, title: "产品迭代计划概述", description: "重点优化方向阐述", thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=300&q=80" },
    { time: 42, title: "搜索体验优化讨论", description: "交互稿展示与技术评估", thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=300&q=80" },
    { time: 105, title: "会议纪要功能开发进度", description: "NLP服务集成进度汇报", thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=300&q=80" }
  ];

  const MOCK_RECORDINGS = [
    {
      id: "rec_001",
      roomId: "room_101",
      title: "产品迭代规划会议",
      date: "2023-06-15",
      duration: "01:26:00",
      durationSec: 5160,
      participantCount: 6,
      participants: MOCK_PARTICIPANTS,
      size: "450 MB",
      status: "Completed",
      thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      transcript: MOCK_TRANSCRIPT_CN,
      minutes: MOCK_MINUTES_CN,
      chapters: MOCK_CHAPTERS,
      initiator: "南昌会场 (发言人1)",
      type: "部门例会"
    },
    {
      id: "rec_002",
      roomId: "room_102",
      title: "Marketing Weekly Sync",
      date: "2023-10-23",
      duration: "00:45:12",
      durationSec: 2712,
      participantCount: 4,
      participants: MOCK_PARTICIPANTS.slice(0, 4),
      size: "320 MB",
      status: "Completed",
      thumbnail: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
      videoUrl: "",
      initiator: "上海会场 (发言人1)",
      type: "周会"
    },
    {
      id: "rec_003",
      roomId: "room_101",
      title: "Client Requirements Discovery",
      date: "2023-10-22",
      duration: "01:30:00",
      durationSec: 5400,
      participantCount: 5,
      participants: MOCK_PARTICIPANTS.slice(0, 3),
      size: "800 MB",
      status: "Transcribing",
      thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
      videoUrl: "",
      initiator: "南昌会场 (发言人2)",
      type: "客户会议"
    }
  ];

  const MOCK_UPLOADS = [
    { id: 'up_001', name: '本地会议记录_20231021.mp4', date: '2023-10-21 14:30', size: '150 MB', status: 'Completed', progress: 100 },
    { id: 'up_002', name: '本地会议记录_20231022.mp4', date: '2023-10-22 14:30', size: '300 MB', status: 'Processing', progress: 45 },
    { id: 'up_003', name: '本地会议记录_20231023.mp4', date: '2023-10-23 14:30', size: '450 MB', status: 'Completed', progress: 100 },
  ];

  // --- API Routes ---

  // Get all rooms
  app.get("/api/rooms", (req, res) => {
    res.json(MOCK_ROOMS);
  });

  // Get all recordings
  app.get("/api/recordings", (req, res) => {
    const { roomId } = req.query;
    if (roomId) {
      return res.json(MOCK_RECORDINGS.filter(r => r.roomId === roomId));
    }
    res.json(MOCK_RECORDINGS);
  });

  // Get all uploads
  app.get("/api/uploads", (req, res) => {
    res.json(MOCK_UPLOADS);
  });

  // Get recording by ID
  app.get("/api/recordings/:id", (req, res) => {
    const recording = MOCK_RECORDINGS.find(r => r.id === req.params.id);
    if (recording) {
      res.json(recording);
    } else {
      res.status(404).json({ error: "Recording not found" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
