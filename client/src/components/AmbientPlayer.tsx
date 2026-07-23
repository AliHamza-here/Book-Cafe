import React, { useState, useEffect, useRef } from 'react';
import { Coffee, CloudRain, Flame, Music, Volume2, VolumeX, Play, Pause, Sparkles, X, SlidersHorizontal } from 'lucide-react';

export type AmbientSound = 'cafe' | 'rain' | 'fireplace' | 'lofi';

export const AmbientPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSound, setCurrentSound] = useState<AmbientSound>('cafe');
  const [volume, setVolume] = useState(0.4);
  const [isExpanded, setIsExpanded] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const activeNodesRef = useRef<AudioNode[]>([]);

  // Initialize Web Audio Context on play
  const startAudio = () => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    stopCurrentSound();

    const ctx = audioCtxRef.current;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volume, ctx.currentTime);
    masterGain.connect(ctx.destination);
    gainNodeRef.current = masterGain;

    if (currentSound === 'rain') {
      createRainSound(ctx, masterGain);
    } else if (currentSound === 'cafe') {
      createCafeSound(ctx, masterGain);
    } else if (currentSound === 'fireplace') {
      createFireplaceSound(ctx, masterGain);
    } else if (currentSound === 'lofi') {
      createLofiPianoSound(ctx, masterGain);
    }

    setIsPlaying(true);
  };

  const stopCurrentSound = () => {
    activeNodesRef.current.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // ignore disconnect errors
      }
    });
    activeNodesRef.current = [];
  };

  const stopAudio = () => {
    stopCurrentSound();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  // Update volume
  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  // Restart sound when sound selection changes
  useEffect(() => {
    if (isPlaying) {
      startAudio();
    }
  }, [currentSound]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopCurrentSound();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  // Web Audio Synthesizers for Ambient Sounds
  const createRainSound = (ctx: AudioContext, destination: GainNode) => {
    // Pink noise buffer
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.05;
      b6 = white * 0.115926;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000;

    whiteNoise.connect(filter);
    filter.connect(destination);
    whiteNoise.start();

    activeNodesRef.current.push(whiteNoise, filter);
  };

  const createCafeSound = (ctx: AudioContext, destination: GainNode) => {
    // Warm low filter cafe chatter & soft clink hum
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.04;
    }

    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 600;
    bandpass.Q.value = 1.2;

    source.connect(bandpass);
    bandpass.connect(destination);
    source.start();

    // Subtle warm low synth drone
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, ctx.currentTime);
    oscGain.gain.setValueAtTime(0.03, ctx.currentTime);

    osc.connect(oscGain);
    oscGain.connect(destination);
    osc.start();

    activeNodesRef.current.push(source, bandpass, osc, oscGain);
  };

  const createFireplaceSound = (ctx: AudioContext, destination: GainNode) => {
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const isPop = Math.random() < 0.002;
      output[i] = isPop ? (Math.random() * 2 - 1) * 0.3 : (Math.random() * 2 - 1) * 0.02;
    }

    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;

    source.connect(filter);
    filter.connect(destination);
    source.start();

    activeNodesRef.current.push(source, filter);
  };

  const createLofiPianoSound = (ctx: AudioContext, destination: GainNode) => {
    // Gentle recurring ambient chord progression (Cmaj7 -> Am7 -> Fmaj7 -> G7)
    const chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 349.23]  // G7
    ];

    let step = 0;
    const playChord = () => {
      if (!audioCtxRef.current || !isPlaying) return;
      const currentNotes = chords[step % chords.length];
      const now = ctx.currentTime;

      currentNotes.forEach((freq) => {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.04, now + 0.3);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, now);

        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(destination);

        osc.start(now);
        osc.stop(now + 4.0);
        activeNodesRef.current.push(osc, noteGain, filter);
      });

      step++;
    };

    playChord();
    const interval = setInterval(playChord, 3800);

    // Save interval cleanup via a dummy node
    const dummyNode = ctx.createBufferSource();
    activeNodesRef.current.push({
      disconnect: () => clearInterval(interval)
    } as unknown as AudioNode);
  };

  const getSoundIcon = (sound: AmbientSound) => {
    switch (sound) {
      case 'cafe': return <Coffee className="w-4 h-4" />;
      case 'rain': return <CloudRain className="w-4 h-4" />;
      case 'fireplace': return <Flame className="w-4 h-4" />;
      case 'lofi': return <Music className="w-4 h-4" />;
    }
  };

  const soundLabels: Record<AmbientSound, string> = {
    cafe: 'Cozy Cafe Ambiance',
    rain: 'Rain on Window',
    fireplace: 'Crackling Fireplace',
    lofi: 'Warm Ambient Piano'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Control Box */}
      {isExpanded && (
        <div className="mb-3 w-80 p-5 rounded-2xl bg-card border border-border shadow-2xl text-card-foreground animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-sm">Coffee Shop Ambient</h4>
                <p className="text-xs text-muted-foreground">Soundtrack for reading</p>
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded-full text-muted-foreground hover:bg-muted transition-colors"
              aria-label="Close sound menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Sound Selector Buttons */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            {(['cafe', 'rain', 'fireplace', 'lofi'] as AmbientSound[]).map((snd) => (
              <button
                key={snd}
                onClick={() => setCurrentSound(snd)}
                className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-medium transition-all text-left ${
                  currentSound === snd
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-muted/60 hover:bg-muted text-foreground'
                }`}
              >
                {getSoundIcon(snd)}
                <span className="truncate">{soundLabels[snd]}</span>
              </button>
            ))}
          </div>

          {/* Volume Control */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                {volume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                Volume
              </span>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-accent"
            />
          </div>

          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className={`w-full py-2.5 px-4 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-md ${
              isPlaying
                ? 'bg-amber-800 text-amber-50 hover:bg-amber-900 dark:bg-amber-700 dark:hover:bg-amber-600'
                : 'bg-accent text-accent-foreground hover:opacity-90'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" />
                Pause Soundscape
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                Play {soundLabels[currentSound]}
              </>
            )}
          </button>
        </div>
      )}

      {/* Floating Pill Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`flex items-center gap-2.5 px-4 py-3 rounded-full shadow-xl border transition-all hover:scale-105 active:scale-95 ${
          isPlaying
            ? 'bg-amber-900 text-amber-50 border-amber-700 dark:bg-amber-800 dark:border-amber-600'
            : 'bg-card text-card-foreground border-border hover:border-amber-700/50'
        }`}
      >
        <div className={`p-1.5 rounded-full ${isPlaying ? 'bg-amber-700/80 animate-pulse' : 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'}`}>
          {getSoundIcon(currentSound)}
        </div>
        <div className="text-left hidden sm:block">
          <p className="text-xs font-serif font-medium leading-none">
            {isPlaying ? soundLabels[currentSound] : 'Cafe Ambiance'}
          </p>
          <p className="text-[10px] text-amber-200/80 dark:text-amber-300/70 font-sans mt-0.5">
            {isPlaying ? 'Playing • Click for controls' : 'Click to listen'}
          </p>
        </div>
        <SlidersHorizontal className="w-4 h-4 ml-1 opacity-70" />
      </button>
    </div>
  );
};
