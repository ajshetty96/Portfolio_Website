import { Card } from "@/components/ui/card";
import { Code2, Database, Cloud, Brain, BarChart3, GitBranch } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "C", "SQL"],
  },
  {
    icon: Code2,
    title: "Web Development",
    skills: ["React.js", "Node.js", "Express.js", "HTML/CSS", 
      // "REST APIs", "GraphQL"
    ],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["MongoDB", "MySQL", "DynamoDB"],
  },
  {
    icon: Brain,
    title: "Machine Learning & Deep Learning",
    skills: ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "OpenCV"],
  },
  {
    icon: BarChart3,
    title: "Data Manipulation & Visualization",
    skills: ["NumPy", "Pandas", "Matplotlib"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    skills: ["AWS", "Google Colab"],
  },
  {
    icon: GitBranch,
    title: "Version Control",
    skills: ["Git", "GitHub"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">TECHNICAL EXPERTISE</p>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Skills.</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive set of technologies and tools I work with
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={index} 
                className="p-8 border-border bg-card hover:border-primary/50 transition-all duration-300 hover:scale-105"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl">
                    <IconComponent className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-xl text-foreground">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1.5 bg-gradient-to-br from-primary/5 to-secondary/5 border border-border text-foreground text-sm rounded-lg hover:border-primary/50 hover:scale-105 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
