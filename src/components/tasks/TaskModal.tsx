import React, { useState, useEffect } from 'react';
import { useApp } from '../../store/useStore';
import { Task, Priority } from '../../types';
import { fetchAISubtasks } from '../../services/aiService';
import { Sparkles, X, Plus, Trash2, Calendar, Clock, BookOpen, AlertCircle } from 'lucide-react';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskToEdit?: Task | null;
}

export const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, taskToEdit }) => {
  const { subjects, addTask, updateTask, addSubject } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState(subjects[0]?.name || 'Mathematics & Calculus');
  const [newCustomSubject, setNewCustomSubject] = useState('');
  const [isCreatingCustomSubject, setIsCreatingCustomSubject] = useState(false);
  const [deadline, setDeadline] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [estimatedDuration, setEstimatedDuration] = useState(60);
  const [subtaskInputs, setSubtaskInputs] = useState<string[]>(['']);

  const [generatingAI, setGeneratingAI] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
      setSubject(taskToEdit.subject);
      setDeadline(taskToEdit.deadline ? taskToEdit.deadline.slice(0, 16) : '');
      setPriority(taskToEdit.priority);
      setEstimatedDuration(taskToEdit.estimatedDuration || 60);
      setSubtaskInputs(taskToEdit.subtasks?.map((s) => s.title) || ['']);
    } else {
      setTitle('');
      setDescription('');
      setSubject(subjects[0]?.name || 'Mathematics & Calculus');
      // Default deadline to tomorrow 5:00 PM
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(17, 0, 0, 0);
      setDeadline(tomorrow.toISOString().slice(0, 16));
      setPriority('medium');
      setEstimatedDuration(60);
      setSubtaskInputs(['']);
    }
    setError('');
  }, [taskToEdit, isOpen, subjects]);

  if (!isOpen) return null;

  const handleAddSubtaskInput = () => {
    setSubtaskInputs([...subtaskInputs, '']);
  };

  const handleRemoveSubtaskInput = (index: number) => {
    setSubtaskInputs(subtaskInputs.filter((_, i) => i !== index));
  };

  const handleSubtaskChange = (index: number, val: string) => {
    const next = [...subtaskInputs];
    next[index] = val;
    setSubtaskInputs(next);
  };

  const handleGenerateAISubtasks = async () => {
    if (!title.trim()) {
      setError('Please enter a task title first so AI can generate subtasks.');
      return;
    }
    setGeneratingAI(true);
    setError('');
    try {
      const aiSubtasks = await fetchAISubtasks(title, subject, description);
      if (aiSubtasks.length > 0) {
        setSubtaskInputs(aiSubtasks);
      }
    } catch (e) {
      console.warn('AI subtask generation fallback', e);
    } finally {
      setGeneratingAI(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }

    let finalSubject = subject;
    if (isCreatingCustomSubject && newCustomSubject.trim()) {
      finalSubject = newCustomSubject.trim();
      addSubject(finalSubject, '#6C4DF6');
    }

    const cleanSubtasks = subtaskInputs
      .filter((s) => s.trim().length > 0)
      .map((st, i) => ({
        id: `sub-${Date.now()}-${i}`,
        title: st.trim(),
        completed: false,
      }));

    if (taskToEdit) {
      updateTask(taskToEdit.id, {
        title: title.trim(),
        description: description.trim(),
        subject: finalSubject,
        deadline: deadline || new Date().toISOString(),
        priority,
        estimatedDuration: Number(estimatedDuration),
        subtasks: cleanSubtasks,
      });
    } else {
      addTask({
        title: title.trim(),
        description: description.trim(),
        subject: finalSubject,
        deadline: deadline || new Date().toISOString(),
        priority,
        estimatedDuration: Number(estimatedDuration),
        subtasks: cleanSubtasks,
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/40 dark:border-white/10 p-6 my-8">
        <div className="flex items-center justify-between pb-4 border-b border-white/20 dark:border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100/80 dark:bg-purple-950 text-[#6C4DF6] flex items-center justify-center font-bold border border-purple-200/50">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              {taskToEdit ? 'Edit Study Task' : 'Create New Study Task'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-white/40 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-200/50 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="mt-4 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Task Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Calculus III Problem Set 4"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2 text-xs sm:text-sm bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Description & Requirements
            </label>
            <textarea
              rows={2}
              placeholder="Add key notes, page numbers, or submission instructions..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 text-xs sm:text-sm bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
            />
          </div>

          {/* Subject & Priority Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Subject */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Subject
              </label>
              {!isCreatingCustomSubject ? (
                <div className="flex items-center gap-2">
                  <select
                    value={subject}
                    onChange={(e) => {
                      if (e.target.value === 'NEW') {
                        setIsCreatingCustomSubject(true);
                      } else {
                        setSubject(e.target.value);
                      }
                    }}
                    className="w-full px-3 py-2 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                    <option value="NEW">+ Create Custom Subject...</option>
                  </select>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Subject Name"
                    value={newCustomSubject}
                    onChange={(e) => setNewCustomSubject(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => setIsCreatingCustomSubject(false)}
                    className="text-xs text-slate-400 hover:text-slate-600"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {/* Priority */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Priority Level
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full px-3 py-2 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
              >
                <option value="high">🔴 High Priority</option>
                <option value="medium">🟡 Medium Priority</option>
                <option value="low">🟢 Low Priority</option>
              </select>
            </div>
          </div>

          {/* Deadline & Estimated Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Deadline (Date & Time)
              </label>
              <input
                type="datetime-local"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Estimated Duration (Minutes)
              </label>
              <input
                type="number"
                min={15}
                step={15}
                value={estimatedDuration}
                onChange={(e) => setEstimatedDuration(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6C4DF6]"
              />
            </div>
          </div>

          {/* Subtasks Management with AI Breakdown */}
          <div className="pt-2 border-t border-white/20 dark:border-white/10">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Actionable Sub-tasks
              </label>
              <button
                type="button"
                onClick={handleGenerateAISubtasks}
                disabled={generatingAI}
                className="px-2.5 py-1 rounded-lg bg-purple-100/80 dark:bg-purple-950 text-[#6C4DF6] dark:text-purple-300 text-[11px] font-bold hover:bg-purple-200 transition-colors flex items-center gap-1 disabled:opacity-50 border border-purple-200/50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{generatingAI ? 'AI Generating...' : 'Auto Breakdown with AI'}</span>
              </button>
            </div>

            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {subtaskInputs.map((sub, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder={`Subtask #${idx + 1}`}
                    value={sub}
                    onChange={(e) => handleSubtaskChange(idx, e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#6C4DF6]"
                  />
                  {subtaskInputs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSubtaskInput(idx)}
                      className="text-slate-400 hover:text-rose-500 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddSubtaskInput}
              className="mt-2 text-xs font-bold text-[#6C4DF6] hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Subtask Step</span>
            </button>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-[#6C4DF6] to-[#7C3AED] text-white shadow-md shadow-purple-500/25 hover:shadow-lg transition-all"
            >
              {taskToEdit ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
