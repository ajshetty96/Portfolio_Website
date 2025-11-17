import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, ShoppingCart, ClipboardCheck, Github, ExternalLink, LineChart, BarChart3} from "lucide-react";

const projects = [
  {
    icon: Brain,
    title: "Brain Tumor Segmentation",
    date: "June 2023",
    description: "Developed a deep learning model for automatic segmentation of brain tumors from MRI images using U-Net architecture integrated with VGG19 for transfer learning.",
    role: "Designed and implemented the segmentation pipeline, preprocessed MRI datasets, trained and fine-tuned the model, and evaluated performance metrics to achieve high segmentation accuracy.",
    tech: ["Python", "TensorFlow", "Keras", "NumPy", "OpenCV", "Matplotlib", "Google Colab"],
    github: "https://github.com/ajshetty96/Brain_Tumor_Segmentation",
    live: null,
  },
    {
    icon: LineChart,
    title: "Stock Trend Prediction using LSTM",
    date: "October 2025",
    description: "Built an interactive stock trend forecasting system that predicts future stock prices using historical data, LSTM neural networks, and real-time market feeds.",
    role: "Developed a Streamlit-based web app that fetches real-time stock data from Yahoo Finance, performed time-series preprocessing with MinMax scaling, trained and integrated an LSTM model for price prediction, and visualized trends using moving averages and comparison graphs.",
    tech: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Streamlit", "Yahoo Finance API"],
    github: "https://github.com/ajshetty96/Stock_Trend_Prediction",
    live: null
  },
    {
    icon: BarChart3,
    title: "Customer Shopping Behaviour Analysis",
    date: "November 2025",
    description:
      "Performed end-to-end customer behaviour analysis using Python, SQL, and Power BI to identify spending trends, customer segments, high-value products, and subscription patterns across 3,900+ retail transactions.",
    role:
      "Cleaned and transformed raw retail data, implemented feature engineering for age groups and purchase frequency, loaded processed data into PostgreSQL for business-driven SQL analytics, and built an interactive Power BI dashboard summarizing key KPIs and customer insights.",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "PostgreSQL",
      "SQL",
      "Power BI",
      "Data Visualization"
    ],
    github: "https://github.com/ajshetty96/Customer_behavior_analysis",
    live: null
  },


  {
    icon: ShoppingCart,
    title: "Online Bookstore Application",
    date: "August 2023",
    description: "Built a full-stack online bookstore with secure user authentication, real-time data handling, and integrated payment processing.",
    role: "Developed and deployed the application using AWS services; designed DynamoDB data models and Lambda functions for backend logic; implemented checkout flow with Stripe and managed static hosting on S3.",
    tech: ["React", "AWS Amplify", "AppSync", "DynamoDB", "Lambda", "S3", "Cognito", "Stripe", "GraphQL"],
    github: "https://github.com/ajshetty96/Online_Book_Store_using_AWS",
    // live: "https://yourbookstore.com",
  },
  {
    icon: ClipboardCheck,
    title: "Performance Appraisal System",
    date: "March 2025",
    description: "Developed a multi-role web application for faculty performance evaluation, enabling teachers to submit academic forms and Review Officers to assess and provide feedback.",
    role: "Designed and implemented the full-stack system with separate dashboards; built secure authentication with role-based access; created 64 structured forms across 6 performance buckets with progress tracking and email alerts.",
    tech: ["React", "Express.js", "Node.js", "MongoDB", "Bootstrap", "JWT", "Nodemailer"],
    github: "https://github.com/ajshetty96/Performance_Appraisal_System",
    // live: "https://yourapp.com",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden">
        {/* <div className="max-w-4xl mb-16">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">MY WORK</p>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Projects.</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Following projects showcase my skills and experience through real-world examples of my work. 
            Each project is briefly described with links to code repositories and live demos. It reflects 
            my ability to solve complex problems, work with different technologies, and manage projects effectively.
          </p>
        </div> */}

        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">MY WORK</p>
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Projects.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Following projects showcase my skills and experience through real-world examples of my work. 
              Each project is briefly described with links to code repositories and live demos. It reflects 
              my ability to solve complex problems, work with different technologies, and manage projects effectively.
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <Card 
                key={index} 
                className="group bg-card border-border hover:border-primary/50 transition-all duration-500 flex flex-col overflow-hidden"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                {/* Icon Header */}
                <div className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-b border-border">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    {project.github && (
                      <Button
                        asChild
                        variant="ghost"
                        size="icon"
                        className="hover:bg-primary/10 hover:text-primary"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-5 w-5" />
                        </a>
                      </Button>
                    )}
                  </div>
                  <CardTitle className="text-2xl text-foreground mb-2">{project.title}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">{project.date}</CardDescription>
                </div>

                <CardContent className="flex-1 flex flex-col p-6">
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <p className="text-sm text-foreground font-medium mb-4">
                    <span className="text-primary">Role:</span> <span className="font-normal text-muted-foreground">{project.role}</span>
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="text-xs text-primary font-mono">
                        #{tech.toLowerCase().replace(/\s+/g, '')}
                      </span>
                    ))}
                  </div>
                  
                  {/* Project Links */}
                  <div className="flex gap-3 mt-auto">
                    {project.github && (
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="flex-1 border-primary/30 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.live && (
                      <Button
                        asChild
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground"
                      >
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
    </section>
  );
};

export default Projects;
