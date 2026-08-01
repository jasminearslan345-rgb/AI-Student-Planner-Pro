import React, { useState } from 'react';
import { useApp } from '../../store/useStore';
import { Task } from '../../types';
import { fetchAISubtasks } from '../../services/aiService';
import {
  CheckCircle2,
  Clock,
  Plus,
  Search,
  Trash2,
  Edit,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Calendar
} from 'lucide-react';

interface TaskManagementViewProps {
  onOpenNewTaskModal: () => void;
  onEditTask: (task: Task) => void;
}

export const TaskManagementView: React.FC<TaskManagementViewProps> = ({
  onOpenNewTaskModal,
  onEditTask,
}) => {
  const {
    tasks,
    subjects,
    toggleTaskComplete,
    toggleSubTaskComplete,
    deleteTask,
    searchQuery,
    setSearchQuery,
    subjectFilter,
    setSubjectFilter,
    priorityFilter,
    setPriorityFilter,
    statusFilter,
    setStatusFilter,
    setTaskSubtasks,
  } = useApp();

  const [expandedTaskIds, setExpandedTaskIds] = useState<string[]>([]);
  const [generatingSubtaskTaskId, setGeneratingSubtaskTaskId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedTaskIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Filter and Sort Tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      !searchQuery ||
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSubject = subjectFilter === 'all' || task.subject === subjectFilter;
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'completed'
        ? task.status === 'completed'
        : task.status !== 'completed';

    return matchesSearch && matchesSubject && matchesPriority && matchesStatus;
  });

  const handleAutoBreakdown = async (task: Task) => {
    setGeneratingSubtaskTaskId(task.id);
    try {
      const subtasks = await fetchAISubtasks(task.title, task.subject, task.description);
      if (subtasks.length > 0) {
        setTaskSubtasks(task.id, subtasks);
        if (!expandedTaskIds.includes(task.id)) {
          setExpandedTaskIds((prev) => [...prev, task.id]);
        }
      }
    } catch (e) {
      console.warn('Subtask AI failed', e);
    } finally {
      setGeneratingSubtaskTaskId(null);
    }
  };

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      {/* Page Header & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Study Tasks & Planner
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Organize, decompose, and prioritize your academic workload.
          </p>
        </div>

        <button
          onClick={onOpenNewTaskModal}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#6C4DF6] to-[#7C3AED] text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-500/25 hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Task</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filter by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
            />
          </div>

          {/* Subject Filter */}
          <div>
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
            >
              <option value="all">All Subjects ({subjects.length})</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
            >
              <option value="all">All Priorities</option>
              <option value="high">🔴 High Priority Only</option>
              <option value="medium">🟡 Medium Priority Only</option>
              <option value="low">🟢 Low Priority Only</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
            >
              <option value="all">All Statuses</option>
              <option value="pending">⏳ Active / Pending Only</option>
              <option value="completed">✅ Completed Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Task List Count Summary */}
      <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
        <span>
          Showing <strong className="text-slate-900 dark:text-white">{filteredTasks.length}</strong> of{' '}
          {tasks.length} tasks
        </span>
        {(subjectFilter !== 'all' || priorityFilter !== 'all' || statusFilter !== 'all' || searchQuery) && (
          <button
            onClick={() => {
              setSubjectFilter('all');
              setPriorityFilter('all');
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="text-[#6C4DF6] hover:underline font-bold"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Task Cards Stack */}
      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800">
            <CheckCircle2 className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              No tasks match your filters
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search criteria or create a new task.
            </p>
            <button
              onClick={onOpenNewTaskModal}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#6C4DF6] text-white text-xs font-bold"
            >
              + Create Task
            </button>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const isExpanded = expandedTaskIds.includes(task.id);
            const isCompleted = task.status === 'completed';

            const subtasksDone = task.subtasks.filter((s) => s.completed).length;
            const totalSubtasks = task.subtasks.length;
            const subtaskPercent = totalSubtasks > 0 ? Math.round((subtasksDone / totalSubtasks) * 100) : 0;

            const formattedDeadline = new Date(task.deadline).toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={task.id}
                className={`p-5 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border transition-all ${
                  isCompleted
                    ? 'border-white/20 dark:border-white/5 opacity-75'
                    : 'border-white/40 dark:border-white/10 shadow-lg shadow-purple-900/5 hover:border-[#6C4DF6]/50'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left Checkbox & Main Info */}
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <button
                      onClick={() => toggleTaskComplete(task.id)}
                      className={`w-6 h-6 rounded-xl border-2 flex items-center justify-center transition-all shrink-0 mt-0.5 ${
                        isCompleted
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-300 dark:border-slate-600 hover:border-purple-500'
                      }`}
                    >
                      {isCompleted && <CheckCircle2 className="w-4 h-4" />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/80 px-2 py-0.5 rounded-md">
                          {task.subject}
                        </span>

                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                            task.priority === 'high'
                              ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300'
                              : task.priority === 'medium'
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300'
                              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {task.priority} Priority
                        </span>
                      </div>

                      <h3
                        className={`font-bold text-sm sm:text-base text-slate-900 dark:text-white ${
                          isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : ''
                        }`}
                      >
                        {task.title}
                      </h3>

                      {task.description && (
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {task.description}
                        </p>
                      )}

                      {/* Deadline & Est Duration */}
                      <div className="mt-3 flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 font-medium flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-purple-500" />
                          <span>Due: {formattedDeadline}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-blue-500" />
                          <span>Est: {task.estimatedDuration} mins</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Right */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleAutoBreakdown(task)}
                      disabled={generatingSubtaskTaskId === task.id}
                      className="p-2 rounded-xl text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 transition-colors text-xs font-bold flex items-center gap-1"
                      title="Generate Subtasks with AI"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">
                        {generatingSubtaskTaskId === task.id ? 'Decomposing...' : 'AI Subtasks'}
                      </span>
                    </button>

                    <button
                      onClick={() => onEditTask(task)}
                      className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Edit Task"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                      title="Delete Task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {totalSubtasks > 0 && (
                      <button
                        onClick={() => toggleExpand(task.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                </div>

                {/* Subtask Section & Progress Bar */}
                {totalSubtasks > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div
                      onClick={() => toggleExpand(task.id)}
                      className="flex items-center justify-between text-xs cursor-pointer select-none"
                    >
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        Subtasks Progress ({subtasksDone}/{totalSubtasks})
                      </span>
                      <span className="font-bold text-[#6C4DF6]">{subtaskPercent}%</span>
                    </div>

                    <div className="mt-1.5 w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#6C4DF6] h-full rounded-full transition-all duration-300"
                        style={{ width: `${subtaskPercent}%` }}
                      />
                    </div>

                    {/* Subtasks Accordion */}
                    {isExpanded && (
                      <div className="mt-3 space-y-2 pl-2">
                        {task.subtasks.map((st) => (
                          <div
                            key={st.id}
                            onClick={() => toggleSubTaskComplete(task.id, st.id)}
                            className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer hover:text-purple-600 transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={st.completed}
                              onChange={() => {}}
                              className="rounded border-slate-300 text-[#6C4DF6] focus:ring-[#6C4DF6]"
                            />
                            <span className={st.completed ? 'line-through text-slate-400' : ''}>
                              {st.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
