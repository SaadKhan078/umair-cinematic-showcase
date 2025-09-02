import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: '🎬',
      title: 'Video Editing',
      description: 'Professional video editing for commercials, documentaries, and creative projects with attention to storytelling and pacing.',
      features: ['Multi-camera editing', 'Seamless transitions', 'Pacing optimization', 'Story structure'],
      price: 'From $50/hour'
    },
    {
      icon: '🎨',
      title: 'Color Grading',
      description: 'Professional color correction and grading to enhance the visual mood and create cinematic looks.',
      features: ['Color correction', 'Cinematic grading', 'Mood enhancement', 'Consistency matching'],
      price: 'From $75/hour'
    },
    {
      icon: '✨',
      title: 'Motion Graphics',
      description: 'Custom motion graphics, titles, and visual effects to elevate your video content.',
      features: ['Custom animations', 'Title sequences', 'Logo animations', 'Visual effects'],
      price: 'From $100/hour'
    },
    {
      icon: '🔊',
      title: 'Sound Design',
      description: 'Audio editing, mixing, and sound design to create immersive audio experiences.',
      features: ['Audio cleanup', 'Music synchronization', 'Sound effects', 'Voice enhancement'],
      price: 'From $60/hour'
    },
    {
      icon: '📱',
      title: 'Social Media Content',
      description: 'Optimized video content for social media platforms with engaging formats and sizing.',
      features: ['Platform optimization', 'Vertical formats', 'Quick turnaround', 'Engaging hooks'],
      price: 'From $40/hour'
    },
    {
      icon: '🚀',
      title: 'Full Production',
      description: 'Complete video production services from concept to final delivery.',
      features: ['Concept development', 'Pre-production', 'Post-production', 'Final delivery'],
      price: 'Custom pricing'
    }
  ];

  const packages = [
    {
      name: 'Starter',
      price: '$299',
      duration: 'Per project',
      description: 'Perfect for small projects and personal videos',
      features: [
        'Up to 5 minutes final video',
        'Basic color correction',
        'Simple transitions',
        'Audio sync',
        '2 rounds of revisions',
        '48-hour turnaround'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '$599',
      duration: 'Per project',
      description: 'Ideal for business and commercial content',
      features: [
        'Up to 10 minutes final video',
        'Advanced color grading',
        'Custom transitions',
        'Basic motion graphics',
        'Audio enhancement',
        '3 rounds of revisions',
        '72-hour turnaround'
      ],
      popular: true
    },
    {
      name: 'Premium',
      price: '$999',
      duration: 'Per project',
      description: 'Complete solution for high-end productions',
      features: [
        'Up to 20 minutes final video',
        'Cinematic color grading',
        'Custom motion graphics',
        'Sound design',
        'Multiple format delivery',
        'Unlimited revisions',
        '5-day turnaround'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="animate-fade-up mb-6">Professional Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up delay-100">
            Comprehensive video editing and post-production services tailored to bring your creative vision to life.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`card-cinematic p-8 animate-fade-up delay-${index * 100}`}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-primary mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">{service.price}</span>
                  <button className="btn-ghost" onClick={() => navigate('/contact')}>
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="animate-fade-up mb-6">Project Packages</h2>
            <p className="text-xl text-muted-foreground animate-fade-up delay-100">
              Choose the perfect package for your project needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={pkg.name}
                className={`card-cinematic p-8 relative animate-fade-up delay-${index * 100} ${
                  pkg.popular ? 'ring-2 ring-primary/50' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="mb-2">{pkg.name}</h3>
                  <div className="text-4xl font-bold mb-1">{pkg.price}</div>
                  <div className="text-muted-foreground text-sm">{pkg.duration}</div>
                  <p className="text-muted-foreground mt-4">{pkg.description}</p>
                </div>
                
                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-primary mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
                
                <button className={pkg.popular ? 'btn-hero w-full' : 'btn-ghost w-full'} onClick={() => navigate('/contact')}>
                  Choose Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="animate-fade-up mb-6">My Process</h2>
            <p className="text-xl text-muted-foreground animate-fade-up delay-100">
              A streamlined workflow ensuring quality results and client satisfaction
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your vision, goals, and project requirements' },
              { step: '02', title: 'Planning', description: 'Creating a detailed timeline and workflow for your project' },
              { step: '03', title: 'Creation', description: 'Professional editing with regular updates and communication' },
              { step: '04', title: 'Delivery', description: 'Final review, revisions, and delivery in your preferred format' }
            ].map((item, index) => (
              <div key={item.step} className={`text-center animate-fade-up delay-${index * 100}`}>
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;