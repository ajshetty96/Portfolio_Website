import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated background curves */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-secondary/20 to-primary/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-4">
            Hi, I'm <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Anushree</span>
          </h1>

          {/* Updated Subheading: Quant + ML Engineer */}
          <p className="text-xl md:text-2xl lg:text-3xl text-foreground/90 mb-4 font-light max-w-3xl mx-auto">
            I build intelligent systems powered by machine learning, deep learning, and quantitative data analysis.
          </p>

          {/* Updated Role Summary */}
          <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Machine Learning Engineer & Data Scientist | Specializing in Quantitative Modeling, Time-Series Forecasting, and AI-driven Analytics | Computer Engineering Graduate | Research Intern at Teesside University, UK
          </p>
          
          {/* Contact Links */}
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 hover:bg-primary/10 hover:border-primary text-foreground"
              asChild
            >
              <a href="mailto:anushreeshetty604@gmail.com">
                <Mail className="mr-2 h-5 w-5" />
                Email Me
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 hover:bg-primary/10 hover:border-primary text-foreground"
              asChild
            >
              <a href="tel:+917777054967">
                <Phone className="mr-2 h-5 w-5" />
                Call Me
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 hover:bg-primary/10 hover:border-primary text-foreground"
              asChild
            >
              <a href="https://github.com/ajshetty96" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 hover:bg-primary/10 hover:border-primary text-foreground"
              asChild
            >
              <a href="https://www.linkedin.com/in/anushree-shetty-34589a249/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-5 w-5" />
                LinkedIn
              </a>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce mt-12">
            <div className="w-6 h-10 border-2 border-muted-foreground/50 rounded-full mx-auto flex justify-center">
              <div className="w-1 h-3 bg-gradient-to-b from-primary to-secondary rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
