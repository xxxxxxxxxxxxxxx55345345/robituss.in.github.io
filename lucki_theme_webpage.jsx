import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Copy, Play, Pause, SkipForward, SkipBack } from "lucide-react";

function Sparkles() {
  const sparkles = Array.from({ length: 10 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparkles.map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-1 h-1 bg-purple-400 rounded-full"
          initial={{
            opacity: 0,
            scale: 0.6,
            x: Math.random() * 120 - 60,
            y: 20,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.6, 1, 0.6],
            y: -40 - Math.random() * 40,
            x: Math.random() * 120 - 60,
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [showUsername, setShowUsername] = useState(false);
  const [copied, setCopied] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef(null);

  const songs = [
    { title: "Track One", src: "/music/track1.mp3" },
    { title: "Track Two", src: "/music/track2.mp3" },
    { title: "Track Three", src: "/music/track3.mp3" },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText("@newdrank");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skipSong = (forward = true) => {
    let newIndex = forward ? currentSong + 1 : currentSong - 1;
    if (newIndex >= songs.length) newIndex = 0;
    if (newIndex < 0) newIndex = songs.length - 1;
    setCurrentSong(newIndex);
    setIsPlaying(true);
    setTimeout(() => audioRef.current.play(), 100);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    audio.addEventListener("timeupdate", updateProgress);
    return () => audio.removeEventListener("timeupdate", updateProgress);
  }, [currentSong]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0d0d0f] to-[#1a0b1f] text-white font-mono flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h1 className="text-6xl font-bold tracking-widest text-purple-400 drop-shadow-lg">
          robituss.in
        </h1>
        <p className="mt-4 text-lg text-gray-300 max-w-xl mx-auto">
          connect with me on discord
        </p>

        <Button
          variant="ghost"
          onClick={() => setShowUsername(!showUsername)}
          className="mt-6 text-purple-300 hover:text-white flex items-center gap-2"
        >
          <MessageCircle className="w-5 h-5" /> Discord
        </Button>

        {showUsername && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mt-4 px-6 py-3 bg-[#151515]/80 backdrop-blur-lg border border-purple-800/40 rounded-xl shadow-lg text-purple-200 flex items-center gap-3 cursor-pointer overflow-hidden"
            onClick={handleCopy}
            whileHover={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.6)" }}
            animate={{
              boxShadow: copied
                ? [
                    "0 0 0px rgba(168,85,247,0.0)",
                    "0 0 20px rgba(168,85,247,0.8)",
                    "0 0 0px rgba(168,85,247,0.0)",
                  ]
                : "0 0 10px rgba(168,85,247,0.4)",
            }}
            transition={{ duration: copied ? 1.2 : 2, repeat: copied ? 0 : Infinity, repeatType: "reverse" }}
          >
            <span>@newdrank</span>
            <Copy className="w-4 h-4 text-purple-400" />
            {copied && <span className="text-green-400 text-sm ml-2">Copied!</span>}
            <Sparkles />
          </motion.div>
        )}
      </motion.div>

      {/* Music Player */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-12 w-full max-w-md px-6 py-4 bg-[#151515]/80 backdrop-blur-lg border border-purple-800/40 rounded-2xl shadow-lg flex flex-col items-center"
      >
        <h2 className="text-purple-300 text-lg font-semibold">Now Playing</h2>
        <p className="mt-1 text-gray-300">{songs[currentSong].title}</p>

        <audio ref={audioRef} src={songs[currentSong].src} onEnded={() => skipSong(true)} />

        {/* Progress Bar */}
        <div className="relative w-full h-2 bg-gray-700 rounded-full mt-4 overflow-hidden">
          <motion.div
            className="h-2 bg-purple-400"
            style={{ width: `${progress}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>

        <div className="mt-4 flex items-center gap-6">
          <Button variant="ghost" onClick={() => skipSong(false)}>
            <SkipBack className="w-6 h-6 text-purple-300" />
          </Button>
          <Button variant="ghost" onClick={togglePlay}>
            {isPlaying ? (
              <Pause className="w-6 h-6 text-purple-300" />
            ) : (
              <Play className="w-6 h-6 text-purple-300" />
            )}
          </Button>
          <Button variant="ghost" onClick={() => skipSong(true)}>
            <SkipForward className="w-6 h-6 text-purple-300" />
          </Button>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="mt-16 text-gray-500 text-sm"
      >
        © {new Date().getFullYear()} robituss.in — built in the haze
      </motion.footer>
    </div>
  );
}
