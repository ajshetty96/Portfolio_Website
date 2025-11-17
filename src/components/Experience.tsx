import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Calendar } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">PROFESSIONAL JOURNEY</p>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">Experience.</h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 border-border bg-card hover:border-primary/50 transition-all" style={{ boxShadow: 'var(--shadow-card)' }}>
            <div className="flex items-start gap-6">
              <div className="p-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl">
                <Briefcase className="h-10 w-10 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-foreground mb-2">Research Intern</h3>
                <p className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-semibold mb-4">Teesside University, UK</p>
                
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>Middlesbrough, United Kingdom</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>June 2023 - July 2023 (45 days)</span>
                  </div>
                </div>

                <Badge className="mb-6 bg-gradient-to-r from-primary/20 to-secondary/20 text-white border-primary/30 px-4 py-1">
                  Deep Learning & Medical Imaging
                </Badge>


                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3 group">
                    <span className="text-primary mt-1 text-xl group-hover:scale-125 transition-transform">•</span>
                    <span className="leading-relaxed">Worked on research project titled "Brain Tumor Segmentation"</span>
                  </li>
                  <li className="flex items-start gap-3 group">
                    <span className="text-primary mt-1 text-xl group-hover:scale-125 transition-transform">•</span>
                    <span className="leading-relaxed">Developed a U-Net–based segmentation model leveraging transfer learning with VGG19 as the encoder</span>
                  </li>
                  <li className="flex items-start gap-3 group">
                    <span className="text-primary mt-1 text-xl group-hover:scale-125 transition-transform">•</span>
                    <span className="leading-relaxed">Processed and trained on MRI brain tumor datasets to generate accurately segmented tumor regions</span>
                  </li>
                  <li className="flex items-start gap-3 group">
                    <span className="text-primary mt-1 text-xl group-hover:scale-125 transition-transform">•</span>
                    <span className="leading-relaxed">Presented research outcomes to the supervising team and contributed to result analysis and documentation</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;
