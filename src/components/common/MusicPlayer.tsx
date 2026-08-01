import React, { useState } from 'react';
import { soundFX, AMBIENT_TRACKS, AmbientTrackId } from '../../utils/audio';
import { Play, Pause, Volume2, VolumeX, Music, Disc } from 'lucide-react';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(soundFX.getIsPlayingMusic());
  const [currentTrack, setCurrentTrack] = useState<AmbientTrackId>(soundFX.getCurrentTrack());
  const [volume, setVolume] = useState(soundFX.getMusicVolume() * 100);
  const [isOpen, setIsOpen] = useState(false);

  const handleTogglePlay = (trackId?: AmbientTrackId) => {
    const nextIsPlaying = soundFX.toggleMusic(trackId);
    setIsPlaying(nextIsPlaying);
    setCurrentTrack(soundFX.getCurrentTrack());
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    soundFX.setMusicVolume(newVol / 100);
  };

  const activeTrackObj = AMBIENT_TRACKS.find((t) => t.id === currentTrack) || AMBIENT_TRACKS[0];

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
          isPlaying
            ? 'bg-purple-600 text-white border-purple-400 shadow-md shadow-purple-500/30 animate-pulse'
            : 'bg-white/40 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 border-white/40 dark:border-white/10 hover:bg-white/60 dark:hover:bg-slate-800/60'
        }`}
        title="Ambient Study Music Player"
      >
        <Music className={`w-3.5 h-3.5 ${isPlaying ? 'animate-spin' : ''}`} />
        <span className="hidden sm:inline truncate max-w-[100px]">
          {isPlaying ? activeTrackObj.name : 'Study Music'}
        </span>
        {isPlaying && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/40 dark:border-white/10 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-white/20 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Disc className="w-4 h-4 text-[#6C4DF6] animate-spin" />
              <h4 className="font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                Focus Music Synthesizer
              </h4>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-300">
              Web Audio
            </span>
          </div>

          {/* Active Track Banner */}
          <div className="mt-3 p-3 rounded-xl bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-500/20 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-purple-900 dark:text-purple-200">
                {activeTrackObj.name}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                {activeTrackObj.description}
              </p>
            </div>
            <button
              onClick={() => handleTogglePlay()}
              className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#6C4DF6] to-[#7C3AED] text-white flex items-center justify-center shadow-md shadow-purple-500/30 hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 pl-0.5" />}
            </button>
          </div>

          {/* Volume Control */}
          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => handleVolumeChange(volume > 0 ? 0 : 30)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              className="w-full accent-[#6C4DF6] h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
            <span className="text-[10px] font-mono text-slate-500 w-7 text-right">
              {volume}%
            </span>
          </div>

          {/* Track Selection List */}
          <div className="mt-3 space-y-1.5 max-h-48 overflow-y-auto pr-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
              Select Soundscape
            </p>
            {AMBIENT_TRACKS.map((t) => {
              const isSelected = currentTrack === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => handleTogglePlay(t.id)}
                  className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#6C4DF6] text-white shadow-xs'
                      : 'bg-white/40 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Music className="w-3.5 h-3.5 opacity-70" />
                    <span>{t.name}</span>
                  </div>
                  {isSelected && isPlaying && (
                    <span className="text-[10px] font-mono animate-bounce">Playing ♪</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
