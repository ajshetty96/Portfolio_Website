import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-muted/20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">GET IN TOUCH</p>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Contact.</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 border-border bg-card/50 backdrop-blur-sm" style={{ boxShadow: 'var(--shadow-card)' }}>            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <a 
                href="mailto:anushreeshetty604@gmail.com"
                className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border hover:border-primary/50 transition-all hover:scale-105 group"
              >
                <div className="p-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl group-hover:scale-110 transition-transform">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Email</p>
                  <p className="text-sm text-muted-foreground">anushreeshetty604@gmail.com</p>
                </div>
              </a>
              
              <a 
                href="tel:+917777054967"
                className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border hover:border-primary/50 transition-all hover:scale-105 group"
              >
                <div className="p-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl group-hover:scale-110 transition-transform">
                  <Phone className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Phone</p>
                  <p className="text-sm text-muted-foreground">+91 7777054967</p>
                </div>
              </a>
              
              <div className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border md:col-span-2">
                <div className="p-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Location</p>
                  <p className="text-sm text-muted-foreground">Mumbai, India</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 justify-center pt-8 border-t border-border">
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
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
                className="border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                asChild
              >
                <a href="https://www.linkedin.com/in/anushree-shetty-34589a249/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-5 w-5" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </div>
      
      <footer className="mt-16 text-center text-muted-foreground relative z-10">
        <p className="text-sm">
          © 2025 Anushree Shetty. Built with <span className="text-primary">React</span> & <span className="text-primary">Tailwind CSS</span>.
        </p>
      </footer>
    </section>
  );
};

export default Contact;
