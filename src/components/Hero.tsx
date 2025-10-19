import { Leaf, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black to-zinc-900">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-[30rem] h-[30rem] bg-primary/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-[35rem] h-[35rem] bg-accent/20 rounded-full blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-zinc-800/30 rounded-full blur-[120px] animate-pulse delay-500" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Logo/Icon */}
          <div className="flex justify-center mb-6 animate-float">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl"></div>
              <div className="relative bg-black/40 backdrop-blur-xl p-8 rounded-full border border-white/10 shadow-lg shadow-primary/20">
                <Leaf className="w-16 h-16 text-primary/90" />
              </div>
            </div>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-200 via-white to-zinc-200 leading-tight drop-shadow-2xl">
            Crop Doctor AI
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto">
            Advanced plant disease detection powered by AI. Upload a photo of your crop and get instant diagnosis with treatment recommendations.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-4 pt-8">
            <div className="flex items-center gap-3 bg-black/30 backdrop-blur-xl px-6 py-3 rounded-full border border-white/10 shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:border-primary/30 transition-all duration-300">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-zinc-100 font-medium">Instant Analysis</span>
            </div>
            <div className="flex items-center gap-3 bg-black/30 backdrop-blur-xl px-6 py-3 rounded-full border border-white/10 shadow-lg shadow-accent/10 hover:shadow-accent/20 hover:border-accent/30 transition-all duration-300">
              <Leaf className="w-5 h-5 text-accent" />
              <span className="text-zinc-100 font-medium">Expert Insights</span>
            </div>
            <div className="flex items-center gap-2 bg-background/10 backdrop-blur-sm px-4 py-2 rounded-full border border-background/20">
              <Sparkles className="w-5 h-5 text-background" />
              <span className="text-background font-medium">Expert Solutions</span>
            </div>
            <div className="flex items-center gap-2 bg-background/10 backdrop-blur-sm px-4 py-2 rounded-full border border-background/20">
              <Sparkles className="w-5 h-5 text-background" />
              <span className="text-background font-medium">24/7 Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
