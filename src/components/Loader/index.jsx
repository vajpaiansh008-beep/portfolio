import { motion } from "framer-motion";

const Loader = () => {
  const dots = [0, 1, 2];

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#0B0B0F]">
      {/* Background glow */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-violet-600/10 blur-[100px]" />

      <div className="relative flex flex-col items-center">
        {/* Animated logo */}
        <div className="relative mb-10 flex h-28 w-28 items-center justify-center">
          {/* Outer rotating ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-violet-400 border-r-fuchsia-500"
            animate={{ rotate: 360 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Inner rotating ring */}
          <motion.div
            className="absolute inset-2 rounded-full border border-violet-500/20 border-b-fuchsia-400"
            animate={{ rotate: -360 }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 1,
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{
              opacity: { duration: 0.5 },
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="flex h-20 w-20 items-center justify-center rounded-full border border-violet-400/20 bg-gradient-to-br from-[#211735] to-[#111119] shadow-lg shadow-violet-500/20"
          >
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-500 bg-clip-text text-3xl font-extrabold tracking-tighter text-transparent">
              AV
            </span>
          </motion.div>
        </div>

        {/* Loading text */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xl font-bold tracking-[0.25em] text-white sm:text-2xl"
        >
          ANSH VAJPAI
        </motion.h1>

        <p className="mt-3 text-xs font-medium uppercase tracking-[0.3em] text-gray-500">
          Full Stack Developer
        </p>

        {/* Animated dots */}
        <div className="mt-8 flex items-center gap-2">
          {dots.map((dot) => (
            <motion.span
              key={dot}
              className="h-2 w-2 rounded-full bg-violet-400"
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.3, 0.8],
              }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: dot * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <motion.p
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mt-4 text-xs tracking-widest text-gray-500"
        >
          INITIALIZING EXPERIENCE
        </motion.p>
      </div>

      {/* Bottom gradient line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute bottom-0 h-[2px] w-full origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-violet-500"
      />
    </div>
  );
};

export default Loader;
