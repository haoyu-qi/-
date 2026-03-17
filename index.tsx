import React, { useState, useRef, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import {
  LayoutDashboard,
  Video,
  Search,
  Settings,
  Bell,
  Play,
  Pause,
  RotateCcw,
  Maximize,
  MoreVertical,
  Download,
  Trash2,
  Share2,
  FileText,
  Mic,
  BrainCircuit,
  CheckSquare,
  Hash,
  ListVideo,
  ChevronRight,
  ChevronDown,
  Clock,
  Users,
  HardDrive,
  Calendar,
  Filter,
  User,
  Cpu,
  ArrowLeft,
  Grid,
  List,
  UploadCloud,
  X,
  Link,
  Copy,
  Lock,
  QrCode,
  Shield,
  Volume2,
  VolumeX,
  FileAudio,
  Film,
  Monitor,
  Mic2,
  MessageSquare,
  UserPlus,
  Globe,
  Server,
  Tv,
  Cast,
  Activity,
  Radio,
  MapPin,
  FileCode,
  ShieldAlert,
  Fingerprint,
  Save,
  RefreshCw,
  Sliders,
  Database
} from 'lucide-react';

// --- Types ---

interface TranscriptSegment {
  id: number;
  time: number; // seconds
  speaker: string;
  text: string;
}

interface Chapter {
  time: number;
  title: string;
  description: string;
  thumbnail?: string;
}

interface MeetingMinutes {
  summary: string;
  keywords: string[];
  todos: { text: string; deadline: string; assignee: string }[];
  topics: { time: number; title: string; description: string }[];
}

interface Participant {
  name: string;
  role: string;
  avatar?: string;
}

interface Recording {
  id: string;
  title: string;
  date: string;
  duration: string;
  durationSec: number;
  participantCount: number;
  participants: Participant[];
  size: string;
  status: 'Transcribing' | 'Completed' | 'Processing';
  thumbnail: string;
  videoUrl: string; 
  transcript?: TranscriptSegment[];
  minutes?: MeetingMinutes;
  chapters?: Chapter[];
  initiator: string;
  type: string;
}

// --- Mock Data ---

const MOCK_TRANSCRIPT_CN: TranscriptSegment[] = [
  { id: 1, time: 0, speaker: "南昌会场 (发言人1)", text: "好的，今天我们主要讨论下个季度的产品迭代计划。首先请产品部门介绍一下目前的进展和规划。" },
  { id: 2, time: 15, speaker: "南昌会场 (发言人2)", text: "谢谢。根据上次用户调研的结果，我们计划在下一个版本中重点优化以下三个功能模块：第一是搜索体验优化，第二是会议纪要的自动生成，第三是引入AI助手功能。" },
  { id: 3, time: 42, speaker: "上海会场 (发言人1)", text: "关于搜索体验优化，我们设计团队已经完成了初步的交互设计。主要改进了搜索结果的展示方式，增加了上下文预览功能，让用户可以更快地定位到相关内容。" },
  { id: 4, time: 75, speaker: "上海会场 (发言人2)", text: "从技术实现角度，搜索优化需要我们重构现有的索引结构，预计需要两周时间完成。会议纪要自动生成依赖于我们正在集成的NLP服务，目前已经完成了70%。" },
  { id: 5, time: 105, speaker: "南昌会场 (发言人1)", text: "好的，那AI助手功能的开发进度如何？这是客户反馈中呼声最高的需求。" },
  { id: 6, time: 120, speaker: "南昌会场 (发言人2)", text: "AI助手目前处于原型验证阶段。我们需要更多的数据来训练模型，以确保它能准确理解用户的指令。" },
  { id: 7, time: 140, speaker: "上海会场 (发言人1)", text: "界面上我们考虑使用悬浮窗的形式，这样用户在观看视频时可以随时唤起助手，而不会遮挡主要内容。" },
];

const MOCK_MINUTES_CN: MeetingMinutes = {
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

const MOCK_CHAPTERS: Chapter[] = [
    { time: 0, title: "会议开场与议程介绍", description: "主持人介绍背景及主要议题", thumbnail: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=300&q=80" },
    { time: 15, title: "产品迭代计划概述", description: "重点优化方向阐述", thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=300&q=80" },
    { time: 42, title: "搜索体验优化讨论", description: "交互稿展示与技术评估", thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=300&q=80" },
    { time: 105, title: "会议纪要功能开发进度", description: "NLP服务集成进度汇报", thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=300&q=80" }
  ];

const MOCK_PARTICIPANTS: Participant[] = [
  { name: "南昌会场 (发言人1)", role: "主持人", avatar: "" },
  { name: "南昌会场 (发言人2)", role: "主讲人", avatar: "" },
  { name: "上海会场 (发言人1)", role: "参会人", avatar: "" },
  { name: "上海会场 (发言人2)", role: "参会人", avatar: "" },
  { name: "北京会场 (发言人1)", role: "参会人", avatar: "" },
  { name: "广州会场 (发言人1)", role: "参会人", avatar: "" },
];

const MOCK_RECORDINGS: Recording[] = [
  {
    id: "rec_001",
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

// --- Components ---

const Badge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    'Completed': 'bg-green-100 text-green-800',
    'Transcribing': 'bg-blue-100 text-blue-800 animate-pulse',
    'Processing': 'bg-yellow-100 text-yellow-800',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
};

// --- Modals ---

const UploadModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">上传会议录像</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
             <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-3">
                <UploadCloud className="w-6 h-6 text-blue-600" />
             </div>
             <p className="text-sm font-medium text-gray-900">点击或拖拽文件到此处上传</p>
             <p className="text-xs text-gray-500 mt-1">支持 MP4, MOV, AVI (最大 2GB)</p>
          </div>
          
          <div className="space-y-3">
             <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">会议标题</label>
                <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500" placeholder="请输入会议标题" />
             </div>
          </div>
        </div>
        <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
           <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 rounded-md">取消</button>
           <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-sm">开始上传</button>
        </div>
      </div>
    </div>
  );
}

const ShareModal = ({ isOpen, onClose, recording }: { isOpen: boolean; onClose: () => void; recording?: Recording }) => {
  if (!isOpen) return null;
  const [activeTab, setActiveTab] = useState<'link' | 'user'>('link');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">分享录像</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
        </div>
        
        <div className="flex border-b border-gray-200">
           <button onClick={() => setActiveTab('link')} className={`flex-1 py-3 text-sm font-medium text-center ${activeTab === 'link' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>链接分享</button>
           <button onClick={() => setActiveTab('user')} className={`flex-1 py-3 text-sm font-medium text-center ${activeTab === 'user' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>指定用户</button>
        </div>

        <div className="p-6">
           {activeTab === 'link' ? (
             <div className="space-y-4">
                <div className="bg-blue-50 p-3 rounded-lg flex items-center justify-between border border-blue-100">
                    <div className="flex items-center space-x-3 overflow-hidden">
                        <div className="bg-white p-1.5 rounded-md border border-blue-100">
                            <Link className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="text-xs text-blue-800 truncate">https://u8.meeting/rec/{recording?.id || 'xyz'}</span>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 font-medium text-xs flex-shrink-0 ml-2">复制</button>
                </div>
                
                <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 flex items-center"><Lock className="w-4 h-4 mr-2 text-gray-400" /> 访问密码</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 flex items-center"><QrCode className="w-4 h-4 mr-2 text-gray-400" /> 生成二维码</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                </div>
             </div>
           ) : (
             <div className="space-y-4">
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input type="text" placeholder="搜索用户或部门..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500" />
                 </div>
                 <div className="text-xs text-gray-500">最近分享</div>
                 <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                     <div className="flex items-center space-x-3">
                         <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">JD</div>
                         <div>
                             <p className="text-sm font-medium text-gray-900">John Doe</p>
                             <p className="text-xs text-gray-500">产品部</p>
                         </div>
                     </div>
                     <button className="px-2 py-1 bg-white border border-gray-200 rounded text-xs hover:bg-gray-50">添加</button>
                 </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}

// --- Sub-components for Player ---

const ParticipantList = ({ participants }: { participants: Participant[] }) => (
    <div className="h-full flex flex-col">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
             <h3 className="font-bold text-gray-800 text-sm">参会人员 ({participants.length})</h3>
             <UserPlus className="w-4 h-4 text-gray-400 cursor-pointer hover:text-blue-600" />
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
            {participants.map((p, i) => (
                <div key={i} className="flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-xs font-bold border border-blue-200 shrink-0">
                         {p.name.charAt(0)}
                    </div>
                    <div>
                        <div className="text-sm font-medium text-gray-900 line-clamp-1" title={p.name}>{p.name}</div>
                        <div className="text-xs text-gray-500">{p.role}</div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const AudioPlayerBar = ({ 
    title, 
    currentTime, 
    duration, 
    isPlaying, 
    onPlayPause, 
    playbackRate, 
    onRateChange, 
    onSeek 
}: any) => {
    const formatTime = (t: number) => new Date(t * 1000).toISOString().substr(14, 5);
    
    // Fake waveform visualizer
    const bars = Array.from({ length: 60 }).map((_, i) => (
        <div 
            key={i} 
            className={`w-1 rounded-full mx-px transition-all duration-300 ${i / 60 < currentTime / duration ? 'bg-blue-500' : 'bg-gray-300'}`}
            style={{ height: `${Math.max(20, Math.random() * 40)}%` }} 
        />
    ));

    return (
        <div className="h-20 bg-white border-t border-gray-200 shadow-lg px-6 flex items-center justify-between z-20">
            <div className="flex items-center w-1/4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
                    <FileAudio className="w-6 h-6" />
                </div>
                <div>
                    <div className="text-sm font-bold text-gray-900 truncate">{title}</div>
                    <div className="text-xs text-gray-500">{formatTime(currentTime)} / {formatTime(duration)}</div>
                </div>
            </div>

            <div className="flex-1 px-8 flex flex-col items-center justify-center">
                 {/* Waveform Visualization Placeholder */}
                 <div 
                    className="w-full h-8 flex items-center justify-center mb-2 cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const percent = (e.clientX - rect.left) / rect.width;
                        onSeek(percent * duration);
                    }}
                 >
                     {bars}
                 </div>
                 {/* Seek Bar */}
                 <div className="w-full bg-gray-200 h-1 rounded-full cursor-pointer relative group"
                     onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const percent = (e.clientX - rect.left) / rect.width;
                        onSeek(percent * duration);
                     }}
                 >
                     <div className="bg-blue-600 h-1 rounded-full relative" style={{width: `${(currentTime/duration)*100}%`}}>
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full scale-0 group-hover:scale-100 transition-transform"></div>
                     </div>
                 </div>
            </div>

            <div className="flex items-center justify-end w-1/4 space-x-4">
                 <button onClick={onRateChange} className="text-xs font-medium text-gray-600 hover:text-blue-600 px-2 py-1 bg-gray-100 rounded">{playbackRate}x</button>
                 <button className="text-gray-500 hover:text-gray-800"><Volume2 className="w-5 h-5" /></button>
                 <button 
                    onClick={onPlayPause}
                    className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 shadow-md transition-transform hover:scale-105"
                 >
                     {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
                 </button>
            </div>
        </div>
    );
};

const SpeakerTimeline = ({ 
    transcript, 
    duration, 
    onSeek 
}: { 
    transcript: TranscriptSegment[], 
    duration: number, 
    onSeek: (t: number) => void 
}) => {
    // Determine unique speakers
    const uniqueSpeakers = useMemo(() => {
        const speakers = new Set(transcript.map(t => t.speaker));
        return Array.from(speakers);
    }, [transcript]);

    // Color mapping for speakers
    const speakerColors: Record<string, string> = {
        '南昌会场 (发言人1)': 'bg-blue-500',
        '南昌会场 (发言人2)': 'bg-green-500',
        '上海会场 (发言人1)': 'bg-orange-500',
        '上海会场 (发言人2)': 'bg-pink-500',
        // default fallback
    };
    const getDefaultColor = (index: number) => {
        const colors = ['bg-purple-500', 'bg-indigo-500', 'bg-red-500', 'bg-teal-500'];
        return colors[index % colors.length];
    }

    return (
        <div className="bg-white rounded-lg border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                    <Fingerprint className="w-5 h-5 text-blue-600" />
                    <h3 className="text-sm font-bold text-gray-800">声纹识别分析 (Voiceprint Analysis)</h3>
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span className="text-gray-400">单会场多发言人识别</span>
                </div>
            </div>

            <div className="space-y-6">
                {uniqueSpeakers.map((speaker, idx) => {
                    // Filter segments for this speaker
                    const segments = transcript.filter(s => s.speaker === speaker);
                    const colorClass = speakerColors[speaker] || getDefaultColor(idx);

                    return (
                        <div key={speaker} className="flex items-center group">
                            {/* Speaker Info Left */}
                            <div className="w-36 shrink-0 flex items-center space-x-2 mr-4">
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 overflow-hidden border border-gray-200 shrink-0">
                                    {/* Avatar Logic */}
                                    <span className="text-xs">{speaker.substring(0, 2)}</span>
                                </div>
                                <span className="text-xs font-medium text-gray-700 truncate" title={speaker}>{speaker}</span>
                            </div>

                            {/* Timeline Track */}
                            <div className="flex-1 h-8 bg-gray-100 rounded-full relative overflow-hidden">
                                {segments.map((seg, segIdx) => {
                                    // Calculate simplistic duration
                                    const nextSeg = transcript[transcript.findIndex(t => t.id === seg.id) + 1];
                                    let segDuration = nextSeg ? (nextSeg.time - seg.time) : 20; 
                                    if(!nextSeg && seg.time + 20 < duration) segDuration = duration - seg.time;

                                    const leftPercent = (seg.time / duration) * 100;
                                    const widthPercent = (segDuration / duration) * 100;

                                    return (
                                        <div
                                            key={seg.id}
                                            onClick={() => onSeek(seg.time)}
                                            className={`absolute top-0 bottom-0 ${colorClass} hover:opacity-80 cursor-pointer transition-opacity rounded-sm min-w-[4px]`}
                                            style={{
                                                left: `${leftPercent}%`,
                                                width: `${Math.max(widthPercent, 0.5)}%` 
                                            }}
                                            title={`${speaker}: ${seg.text.substring(0,20)}...`}
                                        ></div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
            
            <div className="mt-4 flex justify-between text-xs text-gray-400 font-mono pl-40">
                <span>00:00</span>
                <span>{new Date(duration * 1000).toISOString().substr(11, 8)}</span>
            </div>
        </div>
    );
}

// --- Main Views ---

const RecordingsList = ({ onSelectRecording }: { onSelectRecording: (rec: Recording) => void }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [selectedForShare, setSelectedForShare] = useState<Recording | undefined>();

  const filtered = MOCK_RECORDINGS.filter(r => 
    r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.participants.some(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const openShare = (e: React.MouseEvent, rec: Recording) => {
      e.stopPropagation();
      setSelectedForShare(rec);
      setIsShareOpen(true);
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 h-full animate-fade-in">
      <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
      <ShareModal isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} recording={selectedForShare} />

      <div className="p-8 pb-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">录像管理</h1>
        <p className="text-gray-500">统一管理所有会议录像文件，进行智能分析与检索。</p>
      </div>

      {/* Filters & Actions */}
      <div className="px-8 pb-6">
          <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center space-x-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text"
                  placeholder="搜索会议标题、参会人或关键词..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-2 text-gray-500 text-sm border-l pl-4 border-gray-200">
                 <span className="cursor-pointer hover:text-blue-600 flex items-center">
                    <Filter className="w-4 h-4 mr-1" /> 筛选
                 </span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
                <div className="flex bg-gray-100 rounded-lg p-1 mr-2">
                    <button 
                        onClick={() => setViewMode('list')}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        <List className="w-4 h-4" />
                    </button>
                    <button 
                        onClick={() => setViewMode('grid')}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        <Grid className="w-4 h-4" />
                    </button>
                </div>
                <button className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                   <Download className="w-4 h-4 mr-2" /> 导出列表
                </button>
                <button 
                    onClick={() => setIsUploadOpen(true)}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 shadow-sm"
                >
                   <UploadCloud className="w-4 h-4 mr-2" /> 上传录像
                </button>
            </div>
          </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto px-8 pb-8">
        {viewMode === 'list' ? (
             <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">会议信息</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">日期 & 时长</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">参会人</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">大小</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filtered.map((rec) => (
                      <tr 
                        key={rec.id} 
                        className="hover:bg-gray-50 transition-colors group cursor-pointer"
                        onClick={() => rec.status === 'Completed' ? onSelectRecording(rec) : null}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-16 relative rounded bg-gray-200 overflow-hidden border border-gray-300">
                                 {rec.thumbnail ? (
                                     <img src={rec.thumbnail} alt="" className="h-full w-full object-cover" />
                                 ) : (
                                     <div className="flex items-center justify-center h-full w-full bg-gray-100">
                                         <Video className="w-4 h-4 text-gray-400" />
                                     </div>
                                 )}
                                 <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 flex items-center justify-center transition-all">
                                     <Play className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 drop-shadow-md" fill="currentColor" />
                                 </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{rec.title}</div>
                              <div className="text-xs text-gray-500">ID: {rec.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{rec.date}</div>
                          <div className="text-xs text-gray-500 flex items-center mt-1">
                              <Clock className="w-3 h-3 mr-1" /> {rec.duration}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex -space-x-2 overflow-hidden">
                            {rec.participants.slice(0, 3).map((p, i) => (
                                 <div key={i} className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-blue-100 flex items-center justify-center overflow-hidden">
                                     {p.avatar ? <img src={p.avatar} className="w-full h-full object-cover"/> : <span className="text-[10px] font-bold text-blue-600">{p.name.charAt(0)}</span>}
                                 </div>
                            ))}
                            {rec.participants.length > 3 && (
                                <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500">
                                    +{rec.participants.length - 3}
                                </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {rec.size}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge status={rec.status} />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button onClick={(e) => openShare(e, rec)} className="text-gray-400 hover:text-blue-600 mx-2" title="分享"><Share2 className="w-4 h-4" /></button>
                          <button className="text-gray-400 hover:text-red-600 mx-2" title="删除"><Trash2 className="w-4 h-4" /></button>
                          <button className="text-gray-400 hover:text-gray-800 mx-2"><MoreVertical className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((rec) => (
                    <div 
                        key={rec.id} 
                        className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer group flex flex-col"
                        onClick={() => rec.status === 'Completed' ? onSelectRecording(rec) : null}
                    >
                        {/* Thumbnail */}
                        <div className="aspect-video bg-gray-200 relative overflow-hidden">
                             {rec.thumbnail ? (
                                 <img src={rec.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                             ) : (
                                 <div className="w-full h-full flex items-center justify-center bg-gray-100"><Video className="w-10 h-10 text-gray-400"/></div>
                             )}
                             <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/60 text-white text-xs rounded backdrop-blur-sm">
                                 {rec.duration}
                             </div>
                             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                 <Play className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 drop-shadow-xl transition-opacity transform scale-90 group-hover:scale-100" fill="currentColor" />
                             </div>
                        </div>
                        
                        {/* Content */}
                        <div className="p-4 flex-1 flex flex-col">
                             <div className="flex justify-between items-start mb-2">
                                 <h3 className="font-bold text-gray-900 line-clamp-2 leading-tight flex-1 mr-2 group-hover:text-blue-600 transition-colors">
                                     {rec.title}
                                 </h3>
                                 <button onClick={(e) => openShare(e, rec)} className="text-gray-400 hover:text-blue-600 p-1 rounded-full hover:bg-gray-100">
                                     <Share2 className="w-4 h-4" />
                                 </button>
                             </div>
                             
                             <div className="mt-auto space-y-3">
                                 <div className="flex items-center text-xs text-gray-500">
                                     <Calendar className="w-3 h-3 mr-1.5" />
                                     {rec.date}
                                     <span className="mx-2 text-gray-300">|</span>
                                     <User className="w-3 h-3 mr-1.5 truncate max-w-[80px]" />
                                     {rec.initiator.split(' ')[0]}
                                 </div>
                                 <div className="flex items-center justify-between">
                                     <Badge status={rec.status} />
                                     <span className="text-xs text-gray-400">{rec.size}</span>
                                 </div>
                             </div>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

const RecordingSearchView = ({ onSelectRecording }: { onSelectRecording: (rec: Recording) => void }) => {
    return (
        <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 h-full animate-fade-in">
             <div className="p-8 pb-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">录像搜索</h1>
                <p className="text-gray-500">多维度高级检索，快速定位会议内容。</p>
             </div>
             
             <div className="px-8 pb-6">
                 <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-6">
                     {/* Search Bar */}
                     <div className="relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input 
                            type="text" 
                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                            placeholder="输入关键词搜索：会议标题、发言内容、参会人..." 
                        />
                     </div>
                     
                     {/* Advanced Filters */}
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-2">时间范围</label>
                             <div className="flex space-x-2">
                                 <input type="date" className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm" />
                                 <span className="text-gray-400 self-center">-</span>
                                 <input type="date" className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm" />
                             </div>
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-2">会场/部门</label>
                             <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
                                 <option>全部会场</option>
                                 <option>南昌会场</option>
                                 <option>上海会场</option>
                                 <option>北京会场</option>
                             </select>
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-2">发起人</label>
                             <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" placeholder="输入姓名" />
                         </div>
                     </div>
                     
                     <div className="flex justify-end pt-2">
                         <button className="px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 shadow-sm">
                             开始搜索
                         </button>
                     </div>
                 </div>
             </div>

             <div className="flex-1 overflow-auto px-8">
                 <h3 className="text-sm font-bold text-gray-700 mb-4">最近搜索</h3>
                 <div className="flex flex-wrap gap-2 mb-8">
                     {['产品迭代', '年度规划', '南昌会场', 'AI助手'].map(tag => (
                         <span key={tag} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600 hover:bg-gray-50 cursor-pointer">
                             {tag}
                         </span>
                     ))}
                 </div>
                 
                 <h3 className="text-sm font-bold text-gray-700 mb-4">热门推荐</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     {MOCK_RECORDINGS.slice(0, 3).map(rec => (
                         <div key={rec.id} onClick={() => onSelectRecording(rec)} className="flex bg-white p-3 rounded-lg border border-gray-200 cursor-pointer hover:shadow-md transition-shadow">
                             <div className="w-24 h-16 bg-gray-200 rounded overflow-hidden mr-3 shrink-0">
                                 {rec.thumbnail && <img src={rec.thumbnail} className="w-full h-full object-cover" />}
                             </div>
                             <div>
                                 <div className="text-sm font-bold text-gray-900 line-clamp-1">{rec.title}</div>
                                 <div className="text-xs text-gray-500 mt-1">{rec.date}</div>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
        </div>
    );
};

const MyUploadsView = () => {
    return (
        <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 h-full animate-fade-in">
             <div className="p-8 pb-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">我的上传</h1>
                <p className="text-gray-500">查看及管理您上传的本地录像文件。</p>
             </div>
             
             <div className="flex-1 overflow-auto px-8 pb-8">
                 <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                     <table className="min-w-full divide-y divide-gray-200">
                         <thead className="bg-gray-50">
                             <tr>
                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">文件名</th>
                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">上传时间</th>
                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">大小</th>
                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">处理进度</th>
                                 <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
                             </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-200">
                             {[1, 2, 3].map((i) => (
                                 <tr key={i} className="hover:bg-gray-50">
                                     <td className="px-6 py-4 text-sm font-medium text-gray-900 flex items-center">
                                         <Video className="w-4 h-4 text-gray-400 mr-3" />
                                         本地会议记录_2023102{i}.mp4
                                     </td>
                                     <td className="px-6 py-4 text-sm text-gray-500">2023-10-2{i} 14:30</td>
                                     <td className="px-6 py-4 text-sm text-gray-500">{150 * i} MB</td>
                                     <td className="px-6 py-4 text-sm">
                                         {i === 1 ? (
                                             <span className="flex items-center text-blue-600"><RefreshCw className="w-3 h-3 mr-1 animate-spin" /> 转写中 45%</span>
                                         ) : (
                                             <span className="flex items-center text-green-600"><CheckSquare className="w-3 h-3 mr-1" /> 已完成</span>
                                         )}
                                     </td>
                                     <td className="px-6 py-4 text-right text-sm font-medium">
                                         <button className="text-blue-600 hover:text-blue-900 mr-3">详情</button>
                                         <button className="text-red-600 hover:text-red-900">删除</button>
                                     </td>
                                 </tr>
                             ))}
                         </tbody>
                     </table>
                 </div>
             </div>
        </div>
    );
};

const RecordingSettingsView = () => {
    return (
        <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 h-full animate-fade-in">
             <div className="p-8 pb-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">录像设置</h1>
                <p className="text-gray-500">配置录像存储策略、AI分析参数及访问权限。</p>
             </div>
             
             <div className="flex-1 overflow-auto px-8 pb-8">
                 <div className="max-w-3xl space-y-6">
                     {/* Section 1: Storage */}
                     <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                         <div className="flex items-center mb-4 text-gray-900 font-bold text-lg">
                             <Database className="w-5 h-5 mr-2 text-blue-600" /> 存储策略
                         </div>
                         <div className="space-y-4">
                             <div className="flex items-center justify-between py-2">
                                 <div>
                                     <div className="text-sm font-medium text-gray-900">自动清理过期录像</div>
                                     <div className="text-xs text-gray-500">开启后将自动删除超过保留期限的录像文件</div>
                                 </div>
                                 <label className="relative inline-flex items-center cursor-pointer">
                                     <input type="checkbox" className="sr-only peer" defaultChecked />
                                     <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                 </label>
                             </div>
                             <div>
                                 <label className="block text-sm font-medium text-gray-700 mb-1">保留期限 (天)</label>
                                 <select className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                     <option>30天</option>
                                     <option>90天</option>
                                     <option>180天</option>
                                     <option>永久保存</option>
                                 </select>
                             </div>
                         </div>
                     </div>

                     {/* Section 2: AI Config */}
                     <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                         <div className="flex items-center mb-4 text-gray-900 font-bold text-lg">
                             <BrainCircuit className="w-5 h-5 mr-2 text-purple-600" /> AI 智能分析
                         </div>
                         <div className="space-y-4">
                             <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                 <div>
                                     <div className="text-sm font-medium text-gray-900">自动语音转写</div>
                                     <div className="text-xs text-gray-500">录像上传后自动进行语音转文字处理</div>
                                 </div>
                                 <label className="relative inline-flex items-center cursor-pointer">
                                     <input type="checkbox" className="sr-only peer" defaultChecked />
                                     <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                 </label>
                             </div>
                             <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                 <div>
                                     <div className="text-sm font-medium text-gray-900">声纹识别增强</div>
                                     <div className="text-xs text-gray-500">启用多说话人区分 (单会场多角色)</div>
                                 </div>
                                 <label className="relative inline-flex items-center cursor-pointer">
                                     <input type="checkbox" className="sr-only peer" defaultChecked />
                                     <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                 </label>
                             </div>
                             <div className="flex items-center justify-between py-2">
                                 <div>
                                     <div className="text-sm font-medium text-gray-900">智能纪要生成</div>
                                     <div className="text-xs text-gray-500">自动提取关键词、待办事项及摘要</div>
                                 </div>
                                 <label className="relative inline-flex items-center cursor-pointer">
                                     <input type="checkbox" className="sr-only peer" defaultChecked />
                                     <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                 </label>
                             </div>
                         </div>
                     </div>

                     <div className="flex justify-end">
                         <button className="px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 shadow-sm flex items-center">
                             <Save className="w-4 h-4 mr-2" /> 保存配置
                         </button>
                     </div>
                 </div>
             </div>
        </div>
    );
};

const PlayerView = ({ recording, onBack }: { recording: Recording, onBack: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [activeTab, setActiveTab] = useState<'chapters' | 'speakers'>('chapters');
  const [playerMode, setPlayerMode] = useState<'standard' | 'text' | 'video'>('standard');
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Sync Video Time
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    
    // Attempt to restore state if re-mounted (simplified)
    if(currentTime > 0 && Math.abs(video.currentTime - currentTime) > 1) {
        video.currentTime = currentTime;
    }

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, [playerMode]); // Re-bind events when layout changes

  // Auto Scroll Transcript
  useEffect(() => {
    if (!recording.transcript) return;
    const activeIndex = recording.transcript.findIndex((seg, idx) => {
      const nextSeg = recording.transcript![idx + 1];
      return currentTime >= seg.time && (!nextSeg || currentTime < nextSeg.time);
    });

    if (activeIndex !== -1 && scrollRef.current) {
        const activeElement = scrollRef.current.children[activeIndex] as HTMLElement;
        if(activeElement) {
             activeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
  }, [currentTime, recording.transcript]);

  const seekTo = (time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      videoRef.current.play();
    }
  };

  const togglePlay = () => {
      if(videoRef.current) {
          if(videoRef.current.paused) videoRef.current.play();
          else videoRef.current.pause();
      }
  }

  const changeSpeed = () => {
      const newRate = playbackRate === 1 ? 1.5 : playbackRate === 1.5 ? 2 : 1;
      setPlaybackRate(newRate);
      if(videoRef.current) videoRef.current.playbackRate = newRate;
  }

  const formatTime = (time: number) => new Date(time * 1000).toISOString().substr(11, 8);

  // Common Transcript Component
  const TranscriptPanel = () => (
      <div className="flex-1 flex flex-col bg-white h-full overflow-hidden">
        <div className="h-12 flex items-center justify-between px-4 border-b border-gray-100 bg-white shrink-0">
            <h3 className="font-bold text-gray-800 text-sm">会议文档</h3>
            <div className="flex space-x-1 text-gray-400">
                <Search className="w-4 h-4 cursor-pointer hover:text-blue-600" />
                <Filter className="w-4 h-4 cursor-pointer hover:text-blue-600" />
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar" ref={scrollRef}>
            {recording.transcript?.map((seg) => {
                const isActive = currentTime >= seg.time && currentTime < (recording.transcript![seg.id]?.time || Infinity);
                return (
                    <div key={seg.id} className="group">
                        <div className="flex items-baseline mb-1">
                            <span className="text-xs font-bold text-blue-600 mr-2">{seg.speaker}</span>
                            <span className="text-xs text-gray-300 font-mono">({new Date(seg.time * 1000).toISOString().substr(14, 5)})</span>
                        </div>
                        <p 
                        onClick={() => seekTo(seg.time)}
                        className={`text-sm leading-relaxed cursor-pointer transition-colors p-1 rounded -ml-1 ${isActive ? 'bg-yellow-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                        >
                            {seg.text}
                        </p>
                    </div>
                );
            })}
        </div>
    </div>
  );

  // Common Smart Minutes Component
  const SmartMinutesPanel = () => (
    <div className="flex-1 flex flex-col bg-white h-full overflow-hidden">
        <div className="h-12 flex items-center px-4 border-b border-gray-100 bg-white shrink-0">
            <h3 className="font-bold text-gray-800 text-sm">智能纪要</h3>
        </div>

        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-gray-50/50 space-y-6">
            
            {/* AI Summary Card */}
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs font-bold text-blue-600">
                        <BrainCircuit className="w-3 h-3 mr-1" />
                        AI 总结
                    </div>
                    <div className="flex space-x-1">
                    <span className="px-1.5 py-0.5 bg-white border rounded text-[10px] text-gray-500">卡片</span>
                    <span className="px-1.5 py-0.5 bg-gray-100 rounded text-[10px] text-gray-400">思维导图</span>
                    </div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-6 text-center shadow-sm">
                    <div className="mb-4">
                        <h4 className="text-xl font-bold text-blue-600 mb-1">AI Meeting Summary Card</h4>
                    </div>
                    <button className="bg-white/80 hover:bg-white border border-blue-100 text-blue-600 text-xs px-3 py-1.5 rounded-full inline-flex items-center shadow-sm transition-all">
                        <Download className="w-3 h-3 mr-1.5" /> 下载卡片
                    </button>
                </div>
            </div>

            {/* Keywords */}
            <div className="space-y-2">
                <div className="flex items-center text-xs font-bold text-gray-500">
                    <Hash className="w-3 h-3 mr-1" />
                    关键词
                </div>
                <div className="flex flex-wrap gap-2">
                    {recording.minutes?.keywords.map(k => (
                        <span key={k} className="px-2.5 py-1 bg-blue-50 text-blue-600 text-xs rounded-full border border-blue-100">
                            {k}
                        </span>
                    ))}
                </div>
            </div>

            {/* Action Items */}
            <div className="space-y-2">
                <div className="flex items-center text-xs font-bold text-gray-500">
                    <CheckSquare className="w-3 h-3 mr-1" />
                    待办事项
                </div>
                <div className="space-y-2">
                    {recording.minutes?.todos.map((todo, i) => (
                        <div key={i} className="bg-green-50 border border-green-100 p-3 rounded-lg flex flex-col relative group">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-xs font-bold text-green-800">{todo.assignee} {todo.text}</span>
                            </div>
                            <span className="text-[10px] text-green-600 mt-1">{todo.deadline}</span>
                            <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-4 h-4 rounded border border-green-400 cursor-pointer hover:bg-green-200"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Detailed Content */}
            <div className="space-y-2">
                <div className="flex items-center text-xs font-bold text-gray-500">
                    <ListVideo className="w-3 h-3 mr-1" />
                    详细会议内容
                </div>
                <div className="space-y-4">
                    {recording.minutes?.topics.map((topic, i) => (
                        <div key={i} className="group cursor-pointer" onClick={() => seekTo(topic.time)}>
                            <h5 className="text-sm font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
                                {i + 1}. {topic.title}
                            </h5>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                {topic.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white font-sans overflow-hidden">
      <ShareModal isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} recording={recording} />

      {/* Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 bg-white shrink-0 z-20">
        <div className="flex items-center">
            <button onClick={onBack} className="flex items-center text-gray-500 hover:text-gray-800 font-medium text-sm mr-6">
                <ArrowLeft className="w-4 h-4 mr-1" />
                返回
            </button>
            <h1 className="text-lg font-bold text-gray-900 truncate max-w-xs">{recording.title}</h1>
        </div>
        
        {/* Mode Switcher */}
        <div className="flex bg-gray-100 p-1 rounded-lg">
             <button 
                onClick={() => setPlayerMode('standard')}
                className={`flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-all ${playerMode === 'standard' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
             >
                <Monitor className="w-3 h-3 mr-2" /> 标准模式
             </button>
             <button 
                onClick={() => setPlayerMode('text')}
                className={`flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-all ${playerMode === 'text' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
             >
                <FileAudio className="w-3 h-3 mr-2" /> 文本模式
             </button>
             <button 
                onClick={() => setPlayerMode('video')}
                className={`flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-all ${playerMode === 'video' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
             >
                <Film className="w-3 h-3 mr-2" /> 视频模式
             </button>
        </div>

        <div className="flex items-center text-gray-500 text-sm space-x-3">
             <button onClick={() => setIsShareOpen(true)} className="flex items-center text-gray-600 hover:text-blue-600 px-3 py-1.5 hover:bg-gray-50 rounded transition-colors">
                 <Share2 className="w-4 h-4 mr-2" /> 分享
             </button>
        </div>
      </div>

      {/* Main Content Area based on Mode */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* 1. TEXT MODE (Audio Focus) */}
        {playerMode === 'text' && (
            <>
                <div className="w-64 border-r border-gray-200 bg-gray-50 flex flex-col shrink-0">
                    <ParticipantList participants={recording.participants} />
                </div>
                <div className="flex-1 flex flex-col">
                     <div className="flex-1 flex overflow-hidden">
                        <div className="flex-1 border-r border-gray-200">
                             <TranscriptPanel />
                        </div>
                        <div className="flex-1">
                             <SmartMinutesPanel />
                        </div>
                     </div>
                     <AudioPlayerBar 
                        title={recording.title}
                        currentTime={currentTime}
                        duration={recording.durationSec}
                        isPlaying={isPlaying}
                        onPlayPause={togglePlay}
                        playbackRate={playbackRate}
                        onRateChange={changeSpeed}
                        onSeek={seekTo}
                     />
                     {/* Hidden Video Player for Audio Logic */}
                     <div className="hidden">
                        <video ref={videoRef} src={recording.videoUrl} />
                     </div>
                </div>
            </>
        )}

        {/* 2. VIDEO MODE (Cinema) */}
        {playerMode === 'video' && (
            <div className="flex-1 flex bg-black overflow-hidden">
                 <div className="flex-1 flex items-center justify-center relative p-1">
                     <div className="w-full max-h-full aspect-video bg-black relative group rounded-lg overflow-hidden shadow-2xl border border-gray-800">
                        <video 
                            ref={videoRef}
                            src={recording.videoUrl} 
                            className="w-full h-full object-contain"
                            controls={false}
                        />
                        {/* Custom Overlay Controls (Reusable logic ideally, duplicated for simplicity here) */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="w-full bg-gray-600/50 h-1.5 rounded-full mb-4 cursor-pointer backdrop-blur-sm" onClick={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                const percent = (e.clientX - rect.left) / rect.width;
                                seekTo(percent * recording.durationSec);
                            }}>
                                <div className="bg-blue-500 h-1.5 rounded-full relative" style={{width: `${(currentTime / recording.durationSec) * 100}%`}}>
                                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md"></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between text-white">
                                <div className="flex items-center space-x-4">
                                    <button onClick={togglePlay}>{isPlaying ? <Pause className="w-6 h-6 fill-current"/> : <Play className="w-6 h-6 fill-current"/>}</button>
                                    <span className="text-sm font-mono">{formatTime(currentTime)} / {formatTime(recording.durationSec)}</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <button onClick={changeSpeed} className="px-2 py-0.5 bg-gray-700 rounded text-xs hover:bg-gray-600 border border-gray-600">{playbackRate}x</button>
                                </div>
                            </div>
                        </div>
                        {!isPlaying && (
                             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                 <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/20">
                                     <Play className="w-10 h-10 text-white fill-white ml-1" />
                                 </div>
                             </div>
                        )}
                     </div>
                 </div>
                 <div className="w-80 border-l border-gray-200 bg-white flex flex-col shrink-0">
                      <ParticipantList participants={recording.participants} />
                      <div className="p-4 border-t border-gray-100 flex-1 overflow-y-auto">
                          <h3 className="font-bold text-gray-800 text-sm mb-3">章节</h3>
                          <div className="space-y-3">
                            {recording.chapters?.map((chapter, idx) => (
                                <div key={idx} onClick={() => seekTo(chapter.time)} className="flex items-start cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors">
                                    <div className="w-24 aspect-video bg-gray-200 rounded overflow-hidden mr-3 shrink-0 relative">
                                        {chapter.thumbnail && <img src={chapter.thumbnail} className="w-full h-full object-cover" />}
                                        <div className="absolute bottom-0 right-0 px-1 bg-black/60 text-white text-[9px]">{formatTime(chapter.time)}</div>
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-gray-900 line-clamp-2">{chapter.title}</div>
                                    </div>
                                </div>
                            ))}
                          </div>
                      </div>
                 </div>
            </div>
        )}

        {/* 3. STANDARD MODE (Updated 3-Col Layout) */}
        {playerMode === 'standard' && (
            <>
                {/* Column 1: Smart Minutes (Moved to Left) */}
                <div className="w-[380px] border-r border-gray-200 flex flex-col bg-white shrink-0">
                     <SmartMinutesPanel />
                </div>

                {/* Column 2: Transcript (Moved to Middle) */}
                <div className="w-[380px] border-r border-gray-200 flex flex-col bg-white shrink-0">
                     <TranscriptPanel />
                </div>

                {/* Column 3: Video & Content (Moved to Right) */}
                <div className="flex-1 flex flex-col overflow-y-auto custom-scrollbar bg-white">
                    <div className="w-full bg-black aspect-video relative group flex items-center justify-center">
                        <video 
                            ref={videoRef}
                            src={recording.videoUrl} 
                            className="w-full h-full object-contain"
                            controls={false}
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                            <div className="w-full bg-gray-600/50 h-1.5 rounded-full mb-4 cursor-pointer backdrop-blur-sm" onClick={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                const percent = (e.clientX - rect.left) / rect.width;
                                seekTo(percent * recording.durationSec);
                            }}>
                                <div className="bg-blue-500 h-1.5 rounded-full relative" style={{width: `${(currentTime / recording.durationSec) * 100}%`}}>
                                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md"></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between text-white">
                                <div className="flex items-center space-x-4">
                                    <button onClick={togglePlay}>{isPlaying ? <Pause className="w-5 h-5 fill-current"/> : <Play className="w-5 h-5 fill-current"/>}</button>
                                    <span className="text-xs font-mono">{formatTime(currentTime)} / {recording.duration}</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <button onClick={changeSpeed} className="px-2 py-0.5 bg-gray-700 rounded text-xs hover:bg-gray-600 transition-colors border border-gray-600">{playbackRate}x</button>
                                    <Maximize className="w-4 h-4 cursor-pointer hover:text-blue-400" />
                                </div>
                            </div>
                        </div>
                        {!isPlaying && (
                             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                 <div className="w-16 h-16 rounded-full bg-black/40 flex items-center justify-center backdrop-blur-sm border border-white/10">
                                     <Play className="w-8 h-8 text-white fill-white ml-1" />
                                 </div>
                             </div>
                        )}
                    </div>

                    <div className="p-8 space-y-8">
                        <section>
                            <div className="flex items-center mb-3">
                                <FileText className="w-4 h-4 text-blue-600 mr-2" />
                                <h3 className="font-bold text-gray-900">会议摘要</h3>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-sm text-gray-700 leading-relaxed">
                                {recording.minutes?.summary}
                            </div>
                        </section>

                        <section>
                            <div className="border-b border-gray-200 mb-4">
                                <div className="flex space-x-8">
                                    <button 
                                        onClick={() => setActiveTab('chapters')}
                                        className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'chapters' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                                    >
                                        章节 (Chapters)
                                    </button>
                                    <button 
                                        onClick={() => setActiveTab('speakers')}
                                        className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'speakers' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                                    >
                                        发言 (Speakers)
                                    </button>
                                </div>
                            </div>

                            {activeTab === 'chapters' && (
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                    {recording.chapters?.map((chapter, idx) => (
                                        <div key={idx} onClick={() => seekTo(chapter.time)} className="group cursor-pointer rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-all bg-white">
                                            <div className="aspect-video bg-gray-200 relative">
                                                {chapter.thumbnail && <img src={chapter.thumbnail} className="w-full h-full object-cover" />}
                                                <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/70 text-white text-[10px] rounded">
                                                    {formatTime(chapter.time)}
                                                </div>
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                                    <Play className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 drop-shadow-lg" fill="currentColor" />
                                                </div>
                                            </div>
                                            <div className="p-3">
                                                <h4 className="font-bold text-xs text-gray-900 mb-1 truncate" title={chapter.title}>{chapter.title}</h4>
                                                <p className="text-[10px] text-gray-500 line-clamp-2 leading-tight">{chapter.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            
                            {activeTab === 'speakers' && (
                                 <SpeakerTimeline 
                                    transcript={recording.transcript || []} 
                                    duration={recording.durationSec} 
                                    onSeek={seekTo} 
                                 />
                            )}
                        </section>
                    </div>
                </div>
            </>
        )}
      </div>
    </div>
  );
};

// --- App Layout ---

// New Sidebar Component for AVCON style
const Sidebar = ({ currentView, onChangeView }: { currentView: string, onChangeView: (view: any) => void }) => {
    // State to toggle the "录播管理" (Recording Management) menu
    const [isRecordingMenuOpen, setIsRecordingMenuOpen] = useState(true);

    const MenuItem = ({ icon: Icon, label, hasSubMenu, isOpen, active, onClick }: any) => (
        <div 
            className={`px-6 py-3 cursor-pointer flex items-center justify-between transition-colors
                ${active ? 'bg-[#1890ff] text-white' : 'text-gray-300 hover:text-white hover:bg-black/20'}`}
            onClick={onClick}
        >
            <div className="flex items-center">
                <Icon className="w-4 h-4 mr-3" />
                <span className="text-sm tracking-wide">{label}</span>
            </div>
            {hasSubMenu && (
                <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            )}
        </div>
    );

    const SubMenuItem = ({ label, active, onClick }: any) => (
        <div 
            className={`pl-14 pr-6 py-2.5 text-xs cursor-pointer transition-colors
            ${active ? 'text-[#1890ff] bg-black/10 font-medium' : 'text-gray-400 hover:text-white hover:bg-black/10'}`}
            onClick={onClick}
        >
            {label}
        </div>
    );

    return (
        <div className="w-64 bg-[#001529] flex flex-col h-full shrink-0 font-sans shadow-xl z-20">
            {/* Logo Area */}
            <div className="h-16 flex items-center pl-6 border-b border-gray-700/50 bg-[#002140] shadow-sm">
                 <h1 className="text-white font-bold text-lg tracking-wider">AVCON管理系统</h1>
            </div>

            {/* Menu List */}
            <div className="flex-1 overflow-y-auto py-2 custom-scrollbar">
                <MenuItem icon={Users} label="部门用户" />
                <MenuItem icon={Globe} label="区域管理" />
                <MenuItem icon={Server} label="设备管理" />
                <MenuItem icon={UserPlus} label="角色管理" />
                <MenuItem icon={Tv} label="电视墙管理" />
                <MenuItem icon={Play} label="频道查看" />
                <MenuItem icon={Video} label="自动录像" />
                <MenuItem icon={Activity} label="灾情速递" />
                <MenuItem icon={Radio} label="推送设备" />
                <MenuItem icon={Monitor} label="会议管理" />
                
                <MenuItem icon={MapPin} label="地图" hasSubMenu />
                <MenuItem icon={Shield} label="授权管控" />

                {/* Main Functional Menu: Recording Management */}
                <MenuItem 
                    icon={Film} 
                    label="录播管理" 
                    hasSubMenu 
                    isOpen={isRecordingMenuOpen} 
                    onClick={() => setIsRecordingMenuOpen(!isRecordingMenuOpen)}
                />
                
                {/* Sub Menu for Recording Management */}
                {isRecordingMenuOpen && (
                    <div className="bg-[#000c17] py-1 transition-all">
                        <SubMenuItem 
                            label="录像管理" 
                            active={currentView === 'list' || currentView === 'player'} 
                            onClick={() => onChangeView('list')} 
                        />
                        <SubMenuItem 
                            label="录像搜索" 
                            active={currentView === 'search'} 
                            onClick={() => onChangeView('search')} 
                        />
                        <SubMenuItem 
                            label="我的上传" 
                            active={currentView === 'uploads'} 
                            onClick={() => onChangeView('uploads')} 
                        />
                        <SubMenuItem 
                            label="录像设置" 
                            active={currentView === 'settings'} 
                            onClick={() => onChangeView('settings')} 
                        />
                    </div>
                )}

                <MenuItem icon={BrainCircuit} label="人工智能" hasSubMenu />
                <MenuItem icon={FileCode} label="日志管理" hasSubMenu />
            </div>
        </div>
    );
};

const App = () => {
  const [currentView, setCurrentView] = useState<'list' | 'search' | 'uploads' | 'settings' | 'player'>('list');
  const [selectedRecording, setSelectedRecording] = useState<Recording | null>(null);

  const handleSelectRecording = (rec: Recording) => {
    setSelectedRecording(rec);
    setCurrentView('player');
  };

  const handleChangeView = (view: any) => {
      setCurrentView(view);
      setSelectedRecording(null);
  }

  const getPageTitle = () => {
      switch(currentView) {
          case 'list': return '录像管理';
          case 'search': return '录像搜索';
          case 'uploads': return '我的上传';
          case 'settings': return '录像设置';
          case 'player': return '播放详情';
          default: return '录像管理';
      }
  }

  return (
    <div className="flex h-full font-sans antialiased text-gray-900 bg-gray-100">
      
      {/* Sidebar Navigation */}
      <Sidebar currentView={currentView} onChangeView={handleChangeView} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-white">
        {/* Top Navbar - Only show on management pages */}
        {currentView !== 'player' && (
          <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10 shrink-0">
            <div className="flex items-center text-gray-500 text-sm">
               <span className="hover:text-blue-600 cursor-pointer">录播管理</span>
               <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
               <span className="text-gray-900 font-medium">{getPageTitle()}</span>
            </div>
            <div className="flex items-center space-x-5">
                <button className="relative p-2 text-gray-400 hover:text-gray-600">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="flex items-center space-x-3 pl-5 border-l border-gray-200">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                        Admin
                    </div>
                    <div className="text-sm">
                        <div className="font-medium text-gray-900">管理员</div>
                        <div className="text-xs text-gray-500">IT 部门</div>
                    </div>
                </div>
            </div>
          </header>
        )}

        {/* Content */}
        {currentView === 'list' && <RecordingsList onSelectRecording={handleSelectRecording} />}
        {currentView === 'search' && <RecordingSearchView onSelectRecording={handleSelectRecording} />}
        {currentView === 'uploads' && <MyUploadsView />}
        {currentView === 'settings' && <RecordingSettingsView />}
        {currentView === 'player' && selectedRecording && <PlayerView recording={selectedRecording} onBack={() => handleChangeView('list')} />}
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);