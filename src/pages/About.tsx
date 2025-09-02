const About = () => {
  const skills = [
    { name: 'Video Editing', level: 95 },
    { name: 'Color Grading', level: 90 },
    { name: 'Motion Graphics', level: 85 },
    { name: 'Sound Design', level: 80 },
    { name: 'Storytelling', level: 95 },
    { name: 'After Effects', level: 88 }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="animate-fade-up mb-6">About Umair</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up delay-100">
              A passionate video editor with over 5 years of experience crafting compelling visual stories 
              that captivate audiences and bring creative visions to life.
            </p>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-right">
              <h2 className="mb-8">Creative Journey</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  My journey in video editing began during college when I discovered the power of 
                  storytelling through moving images. What started as a hobby quickly evolved into 
                  a passion that would define my career path.
                </p>
                <p>
                  Over the years, I've had the privilege of working with diverse clients ranging 
                  from indie filmmakers to corporate brands, each project teaching me something new 
                  about the art of visual communication.
                </p>
                <p>
                  I believe every frame tells a story, and my mission is to help bring those stories 
                  to life in the most compelling way possible. Whether it's a commercial, documentary, 
                  or creative short film, I approach each project with fresh eyes and unlimited creativity.
                </p>
              </div>
            </div>

            <div className="animate-fade-up delay-200">
              <div className="card-cinematic p-8">
                <h3 className="mb-6 text-center">Expertise & Skills</h3>
                <div className="space-y-6">
                  {skills.map((skill, index) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '150+', label: 'Projects Completed' },
              { number: '5+', label: 'Years Experience' },
              { number: '50+', label: 'Happy Clients' },
              { number: '24/7', label: 'Creative Support' }
            ].map((stat, index) => (
              <div key={stat.label} className={`text-center animate-fade-up delay-${(index + 1) * 100}`}>
                <div className="card-cinematic p-6">
                  <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;