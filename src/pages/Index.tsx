import heroPortrait from "@/assets/hero-portrait.jpg";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  
  const socialLinks = [
    { name: 'LinkedIn', href: '#', icon: '💼' },
    { name: 'YouTube', href: '#', icon: '📺' },
    { name: 'Instagram', href: '#', icon: '📷' },
    { name: 'Behance', href: '#', icon: '🎨' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Hero Content */}
            <div className="space-y-8 animate-slide-right">
              <div className="space-y-4">
                <h1 className="leading-tight">
                  Creative Video Editor & Storyteller
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Transforming raw footage into compelling visual narratives that captivate 
                  audiences and bring creative visions to life.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <button className="btn-hero" onClick={() => navigate('/projects')}>
                  View My Work
                </button>
                <button className="btn-ghost" onClick={() => navigate('/contact')}>
                  Get in Touch
                </button>
              </div>
              
              {/* Social Links */}
              <div className="flex items-center space-x-4 pt-4">
                <span className="text-sm text-muted-foreground">Follow me:</span>
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-accent hover:bg-accent/80 flex items-center justify-center transition-all hover:scale-110"
                    title={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-fade-up delay-200">
              <div className="relative">
                <div className="w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden border-4 border-border/50">
                  <img
                    src={heroPortrait}
                    alt="Umair Tanoli - Video Editor"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full animate-glow" />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20 rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-20 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="animate-fade-up mb-6">Featured Work</h2>
            <p className="text-xl text-muted-foreground animate-fade-up delay-100">
              A glimpse into my recent video editing projects
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Corporate Brand Film', category: 'Commercial', duration: '2:30' },
              { title: 'Wedding Highlights', category: 'Personal', duration: '4:15' },
              { title: 'Product Launch', category: 'Commercial', duration: '1:45' }
            ].map((project, index) => (
              <div
                key={project.title}
                className={`group project-item animate-fade-up delay-${index * 100}`}
              >
                <div className="card-cinematic overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-muted to-accent relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-2 py-1 text-xs font-medium bg-background/80 backdrop-blur-lg rounded-md">
                        {project.duration}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">
                      {project.category}
                    </div>
                    <h3 className="mb-3">{project.title}</h3>
                    <button 
                      className="text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                      onClick={() => navigate('/projects')}
                    >
                      View Project →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="btn-hero animate-fade-up delay-300" onClick={() => navigate('/projects')}>
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="animate-fade-up mb-6">What I Do</h2>
            <p className="text-xl text-muted-foreground animate-fade-up delay-100">
              Professional video editing services for every need
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🎬', title: 'Video Editing', description: 'Professional editing with storytelling focus' },
              { icon: '🎨', title: 'Color Grading', description: 'Cinematic color correction and grading' },
              { icon: '✨', title: 'Motion Graphics', description: 'Custom animations and visual effects' },
              { icon: '🔊', title: 'Sound Design', description: 'Audio editing and enhancement' }
            ].map((service, index) => (
              <div
                key={service.title}
                className={`text-center animate-fade-up delay-${index * 100}`}
              >
                <div className="card-cinematic p-6">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 border-t border-border/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="animate-fade-up mb-6">Ready to Create Something Amazing?</h2>
          <p className="text-xl text-muted-foreground mb-8 animate-fade-up delay-100">
            Let's bring your vision to life with professional video editing that tells your story.
          </p>
          <div className="flex flex-wrap gap-4 justify-center animate-fade-up delay-200">
            <button className="btn-hero" onClick={() => navigate('/contact')}>
              Start Your Project
            </button>
            <button className="btn-ghost" onClick={() => navigate('/projects')}>
              View Portfolio
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
