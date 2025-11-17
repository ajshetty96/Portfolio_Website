import { Card } from "@/components/ui/card";
import { GraduationCap, Award, Users } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-muted/20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">INTRODUCTION</p>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">About Me.</h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 border-border bg-card/50 backdrop-blur-sm" style={{ boxShadow: 'var(--shadow-card)' }}>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              I'm a passionate Computer Engineering graduate from Vidyalankar Institute of Technology, Mumbai, 
              with a strong foundation in data science and machine learning. My experience includes 
              a research internship at Teesside University, UK, where I worked on cutting-edge deep learning 
              projects in medical imaging.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border hover:border-primary/50 transition-all hover:scale-105">
                <div className="inline-flex p-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl mb-4">
                  <GraduationCap className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-3 text-foreground">Education</h3>
                <p className="text-sm text-muted-foreground">B.E. Computer Engineering</p>
                <p className="text-sm text-primary font-semibold mt-1">GPA: 8.48</p>
                <p className="text-xs text-muted-foreground mt-2">Class of 2025</p>
              </div>
              
              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border hover:border-primary/50 transition-all hover:scale-105">
                <div className="inline-flex p-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl mb-4">
                  <Award className="h-10 w-10 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-3 text-foreground">Achievement</h3>
                <p className="text-sm text-muted-foreground">First Class with Distinction</p>
                <p className="text-sm text-primary font-semibold mt-1">Research Internship</p>
                <p className="text-xs text-muted-foreground mt-2">Teesside University, UK</p>
              </div>
              
              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border hover:border-primary/50 transition-all hover:scale-105">
                <div className="inline-flex p-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl mb-4">
                  <Users className="h-10 w-10 text-accent" />
                </div>
                <h3 className="font-semibold text-lg mb-3 text-foreground">Community</h3>
                <p className="text-sm text-muted-foreground">Technical Mentor</p>
                <p className="text-sm text-muted-foreground">Open Source Contributor</p>
                <p className="text-xs text-muted-foreground mt-2">Active Volunteer</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
