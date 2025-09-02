import { useNavigate } from 'react-router-dom';

const Projects = () => {
  const navigate = useNavigate();
  const projects = [
    {
      id: 1,
      title: 'Corporate Brand Film',
      category: 'Commercial',
      description: 'A cinematic brand story showcasing company values and culture through compelling visuals.',
      duration: '2:30',
      client: 'Tech Startup'
    },
    {
      id: 2,
      title: 'Wedding Highlights',
      category: 'Personal',
      description: 'Emotional wedding highlight reel capturing the most precious moments of the special day.',
      duration: '4:15',
      client: 'Private Client'
    },
    {
      id: 3,
      title: 'Product Launch Video',
      category: 'Commercial',
      description: 'Dynamic product reveal with motion graphics and sleek visual effects.',
      duration: '1:45',
      client: 'E-commerce Brand'
    },
    {
      id: 4,
      title: 'Documentary Short',
      category: 'Documentary',
      description: 'Compelling short documentary about local artists and their creative process.',
      duration: '8:20',
      client: 'Independent Film'
    },
    {
      id: 5,
      title: 'Music Video',
      category: 'Creative',
      description: 'Artistic music video with creative visual effects and dynamic storytelling.',
      duration: '3:45',
      client: 'Indie Artist'
    },
    {
      id: 6,
      title: 'Event Highlight Reel',
      category: 'Event',
      description: 'High-energy event coverage capturing the atmosphere and key moments.',
      duration: '5:30',
      client: 'Corporate Event'
    }
  ];

  const categories = ['All', 'Commercial', 'Personal', 'Documentary', 'Creative', 'Event'];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="animate-fade-up mb-6">Featured Projects</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up delay-100">
            A showcase of my recent work spanning commercials, documentaries, personal projects, and creative collaborations.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`btn-ghost animate-fade-up delay-${index * 50}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`group project-item animate-fade-up delay-${index * 100}`}
              >
                <div className="card-cinematic overflow-hidden">
                  {/* Project Thumbnail Placeholder */}
                  <div className="aspect-video bg-gradient-to-br from-muted to-accent relative overflow-hidden">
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
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                        {project.category}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {project.client}
                      </span>
                    </div>
                    
                    <h3 className="mb-3">{project.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <button className="text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                        View Project →
                      </button>
                      <div className="flex space-x-2">
                        <button className="w-8 h-8 rounded-full bg-accent hover:bg-accent/80 transition-colors flex items-center justify-center">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>
                        <button className="w-8 h-8 rounded-full bg-accent hover:bg-accent/80 transition-colors flex items-center justify-center">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="mb-6 animate-fade-up">Ready to Create Something Amazing?</h2>
          <p className="text-xl text-muted-foreground mb-8 animate-fade-up delay-100">
            Let's bring your vision to life with professional video editing services.
          </p>
          <button className="btn-hero animate-fade-up delay-200" onClick={() => navigate('/contact')}>
            Start Your Project
          </button>
        </div>
      </section>
    </div>
  );
};

export default Projects;