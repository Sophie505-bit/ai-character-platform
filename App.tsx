import React, { useState } from 'react';
import { 
  Plus, 
  MoreHorizontal, 
  MessageSquare, 
  Volume2, 
  History, 
  Languages, 
  Search, 
  Filter, 
  Calendar, 
  Layout, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---
type Priority = 'Urgent' | 'High' | 'Medium' | 'Low';
type Label = 'Feature' | 'Task' | 'Bug' | 'Design' | 'Research';
type Role = 'BE' | 'UI/UX' | 'QA' | 'PM';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  label: Label;
  assignee: string;
  role: Role;
  dueDate?: string;
  startDate?: string;
}

interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

// --- Initial Data (Team-Specific & Timeline-Matched) ---
const initialData: Column[] = [
  {
    id: 'prioritized',
    title: 'Sprint: Final Delivery (Apr 21 - 23)',
    tasks: [
      {
        id: 'p1',
        title: 'Presentation Rehearsal',
        description: 'Final walkthrough with all 5 members for the April 23rd submission.',
        priority: 'Urgent',
        label: 'Task',
        assignee: 'PM',
        role: 'PM',
        startDate: 'Apr 21',
        dueDate: 'Apr 22'
      },
      {
        id: 'p2',
        title: 'Demo Environment Prep',
        description: 'Prepare the "Wise Fantasy Wizard" persona for the live demonstration.',
        priority: 'High',
        label: 'Design',
        assignee: 'Tsviktoriaa',
        role: 'UI/UX',
        startDate: 'Apr 20',
        dueDate: 'Apr 22'
      }
    ]
  },
  {
    id: 'doing',
    title: 'In Progress (Current)',
    tasks: [
      {
        id: 'd1',
        title: 'Edge Case Validation',
        description: 'Testing empty prompts and ultra-long character descriptions.',
        priority: 'High',
        label: 'Bug',
        assignee: 'PhantomPlaying',
        role: 'QA',
        startDate: 'Apr 18',
        dueDate: 'Apr 21'
      },
      {
        id: 'd2',
        title: 'Privacy-First Storage Fix',
        description: 'Ensure local chat persistence is encrypted and user-only.',
        priority: 'Urgent',
        label: 'Feature',
        assignee: 'Khinkalinka',
        role: 'BE',
        startDate: 'Apr 17',
        dueDate: 'Apr 20'
      }
    ]
  },
  {
    id: 'review',
    title: 'Ready for Review',
    tasks: [
      {
        id: 'r1',
        title: 'AI Response Latency Check',
        description: 'Optimize backend calls to reduce generation wait time.',
        priority: 'Medium',
        label: 'Task',
        assignee: 'blacktearemos',
        role: 'BE',
        startDate: 'Apr 15',
        dueDate: 'Apr 19'
      },
      {
        id: 'r2',
        title: 'Clean Navigation UI',
        description: 'Final check on distraction-free messaging interface.',
        priority: 'Medium',
        label: 'Design',
        assignee: 'Tsviktoriaa',
        role: 'UI/UX',
        startDate: 'Apr 14',
        dueDate: 'Apr 18'
      }
    ]
  },
  {
    id: 'done',
    title: 'Completed (Mar 23 - Apr 15)',
    tasks: [
      {
        id: 'done1',
        title: 'Core Backend Architecture',
        description: 'Setup server-side logic and database schema.',
        priority: 'Low',
        label: 'Feature',
        assignee: 'Khinkalinka',
        role: 'BE',
        startDate: 'Mar 23',
        dueDate: 'Mar 30'
      },
      {
        id: 'done2',
        title: 'AI Model Integration',
        description: 'Connected backend to the AI API for response generation.',
        priority: 'Low',
        label: 'Feature',
        assignee: 'blacktearemos',
        role: 'BE',
        startDate: 'Apr 1',
        dueDate: 'Apr 5'
      },
      {
        id: 'done3',
        title: 'Stable History Logic',
        description: 'Persistence system for saving chats per user.',
        priority: 'Medium',
        label: 'Task',
        assignee: 'blacktearemos',
        role: 'BE',
        startDate: 'Apr 6',
        dueDate: 'Apr 12'
      }
    ]
  }
];

// --- Components ---

const Badge = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${className}`}>
    {children}
  </span>
);

const TaskCard = ({ task }: { task: Task }) => {
  const priorityColors = {
    Urgent: 'bg-red-100 text-red-700 border-red-200',
    High: 'bg-orange-100 text-orange-700 border-orange-200',
    Medium: 'bg-blue-100 text-blue-700 border-blue-200',
    Low: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  const labelColors = {
    Feature: 'bg-purple-50 text-purple-600',
    Task: 'bg-emerald-50 text-emerald-600',
    Bug: 'bg-red-50 text-red-600',
    Design: 'bg-pink-50 text-pink-600',
    Research: 'bg-amber-50 text-amber-600',
  };

  const roleColors = {
    BE: 'bg-blue-500 text-white',
    'UI/UX': 'bg-pink-500 text-white',
    QA: 'bg-emerald-500 text-white',
    PM: 'bg-indigo-500 text-white',
  };

  const getTaskIcon = () => {
    if (task.title.toLowerCase().includes('voice')) return <Volume2 size={12} className="text-indigo-500" />;
    if (task.title.toLowerCase().includes('language')) return <Languages size={12} className="text-blue-500" />;
    if (task.title.toLowerCase().includes('chat') || task.title.toLowerCase().includes('conversation')) return <MessageSquare size={12} className="text-emerald-500" />;
    if (task.priority === 'Urgent') return <AlertCircle size={12} className="text-red-500" />;
    return null;
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing mb-3 group"
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <Badge className={labelColors[task.label]}>{task.label}</Badge>
          {getTaskIcon()}
        </div>
        <button className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-600 transition-opacity">
          <MoreHorizontal size={14} />
        </button>
      </div>
      
      <h4 className="text-sm font-semibold text-slate-800 mb-1 leading-snug">{task.title}</h4>
      <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
        {task.description}
      </p>

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-50">
        <div className="flex items-center gap-1.5 flex-wrap">
          <Badge className={`${priorityColors[task.priority]} border`}>{task.priority}</Badge>
          <div className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${roleColors[task.role]}`}>
            {task.role}
          </div>
          {task.dueDate && (
            <div className="flex items-center text-[10px] text-slate-400 ml-auto">
              <Calendar size={10} className="mr-1" />
              {task.dueDate}
            </div>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-2">
        <span className="text-[10px] font-medium text-slate-400 truncate max-w-[120px]">
          {task.assignee}
        </span>
        <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white uppercase ring-2 ring-white shadow-sm">
          {task.assignee.charAt(0)}
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [columns] = useState<Column[]>(initialData);
  const [activeTab, setActiveTab] = useState<'board' | 'timeline' | 'backlog'>('board');

  const allTasks = columns.flatMap(col => col.tasks).sort((a, b) => {
    const dateA = a.startDate || '';
    const dateB = b.startDate || '';
    return dateA.localeCompare(dateB);
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Layout className="text-white" size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900">AI Character Chat Platform</h1>
            <p className="text-xs text-slate-500">Submission Date: April 23, 2024</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-2 mr-4">
            {['K', 'B', 'T', 'P', 'PM'].map((user, i) => (
              <div key={i} title={['Khinkalinka', 'blacktearemos', 'Tsviktoriaa', 'PhantomPlaying', 'PM'][i]} className="w-8 h-8 rounded-full border-2 border-white bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white cursor-pointer hover:z-10 transition-all">
                {user}
              </div>
            ))}
          </div>
          <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-md text-sm font-medium flex items-center gap-2 hover:bg-indigo-700 transition-colors">
            <Plus size={16} /> New Task
          </button>
        </div>
      </header>

      {/* Sub-header / Controls */}
      <div className="px-6 py-4 flex items-center justify-between bg-white border-b border-slate-200 shadow-sm">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setActiveTab('board')}
            className={`flex items-center gap-1.5 text-sm font-medium pb-4 -mb-4 transition-all ${activeTab === 'board' ? 'text-slate-900 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Layout size={16} /> Board
          </button>
          <button 
            onClick={() => setActiveTab('timeline')}
            className={`flex items-center gap-1.5 text-sm font-medium pb-4 -mb-4 transition-all ${activeTab === 'timeline' ? 'text-slate-900 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Clock size={16} /> Timeline
          </button>
          <button 
            onClick={() => setActiveTab('backlog')}
            className={`flex items-center gap-1.5 text-sm font-medium pb-4 -mb-4 transition-all ${activeTab === 'backlog' ? 'text-slate-900 border-b-2 border-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <History size={16} /> Backlog
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input 
              type="text" 
              placeholder="Search tasks..." 
              className="pl-9 pr-4 py-1.5 bg-slate-100 border-none rounded-md text-sm w-64 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-md transition-colors flex items-center gap-1.5 text-sm px-3 border border-slate-200">
            <Filter size={14} /> Filter
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="p-6">
        {activeTab === 'board' && (
          <div className="flex gap-6 overflow-x-auto min-h-[calc(100vh-250px)] pb-4">
            {columns.map((column) => (
              <div key={column.id} className="flex-shrink-0 w-80 flex flex-col">
                <div className="flex items-center justify-between mb-4 px-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">{column.title}</h3>
                    <span className="bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded text-[10px] font-bold">
                      {column.tasks.length}
                    </span>
                  </div>
                </div>

                <div className="flex-1 rounded-xl bg-slate-100/50 p-2 overflow-y-auto max-h-[calc(100vh-280px)] scrollbar-hide">
                  <AnimatePresence>
                    {column.tasks.map((task) => (
                      <TaskCard key={task.id} task={task} />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 overflow-x-auto shadow-sm">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Clock className="text-indigo-600" /> Project Timeline: Mar 23 - Apr 23
            </h2>
            <div className="space-y-4">
              {allTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-4 group">
                  <div className="w-24 text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
                    {task.startDate} — {task.dueDate}
                  </div>
                  <div className="relative flex-1 h-8 bg-slate-50 rounded-full border border-slate-100 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      className={`absolute inset-y-0 left-0 bg-indigo-500/10 border-r-4 border-indigo-500 flex items-center px-4`}
                    >
                      <span className="text-xs font-semibold text-slate-700 truncate">{task.title}</span>
                    </motion.div>
                  </div>
                  <div className={`text-[10px] font-bold px-2 py-1 rounded w-16 text-center ${
                    task.role === 'BE' ? 'bg-blue-500 text-white' : 
                    task.role === 'UI/UX' ? 'bg-pink-500 text-white' : 
                    task.role === 'QA' ? 'bg-emerald-500 text-white' : 'bg-indigo-500 text-white'
                  }`}>
                    {task.role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'backlog' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Task</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Owner</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Due Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {allTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-slate-800">{task.title}</div>
                        <div className="text-[11px] text-slate-500">{task.description}</div>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-600">{task.assignee}</td>
                      <td className="px-6 py-4">
                         <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                            task.role === 'BE' ? 'bg-blue-500 text-white' : 
                            task.role === 'UI/UX' ? 'bg-pink-500 text-white' : 
                            task.role === 'QA' ? 'bg-emerald-500 text-white' : 'bg-indigo-500 text-white'
                          }`}>
                            {task.role}
                          </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{task.priority}</span>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-400">{task.dueDate}</td>
                    </tr>
                  ))}
                </tbody>
             </table>
          </div>
        )}
      </main>

      {/* Floating Status Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md border border-slate-200 rounded-full px-6 py-3 shadow-2xl flex items-center gap-8 z-20">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
          Final Sprint: Delivery
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 border-l border-slate-200 pl-8">
          <AlertCircle size={14} className="text-red-500" />
          Submission: April 23rd
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 border-l border-slate-200 pl-8">
          <CheckCircle2 size={14} className="text-emerald-500" />
          Backend logic stable
        </div>
      </div>
    </div>
  );
}
