import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    { name: 'LinkedIn', href: '#', icon: '💼' },
    { name: 'YouTube', href: '#', icon: '📺' },
    { name: 'Instagram', href: '#', icon: '📷' },
    { name: 'Twitter', href: '#', icon: '🐦' },
    { name: 'Behance', href: '#', icon: '🎨' },
    { name: 'Vimeo', href: '#', icon: '🎬' }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="animate-fade-up mb-6">Let's Create Together</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up delay-100">
            Ready to bring your vision to life? Get in touch and let's discuss your next video project.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="animate-slide-right">
              <div className="card-cinematic p-8">
                <h2 className="mb-8">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Project Type
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    >
                      <option value="">Select a project type</option>
                      <option value="commercial">Commercial Video</option>
                      <option value="wedding">Wedding/Event</option>
                      <option value="documentary">Documentary</option>
                      <option value="social">Social Media Content</option>
                      <option value="corporate">Corporate Video</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                      placeholder="Tell me about your project, timeline, and any specific requirements..."
                    />
                  </div>
                  
                  <button type="submit" className="btn-hero w-full">
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="animate-fade-up delay-200">
              <div className="space-y-8">
                <div>
                  <h2 className="mb-6">Get in Touch</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    I'm always excited to discuss new projects and creative opportunities. 
                    Whether you have a clear vision or just an idea, let's explore how we can 
                    bring your story to life through compelling video content.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                      <span className="text-xl">📧</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Email</h3>
                      <p className="text-muted-foreground">umair.tanoli@email.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                      <span className="text-xl">📱</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Phone</h3>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                      <span className="text-xl">📍</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Location</h3>
                      <p className="text-muted-foreground">Available Worldwide (Remote)</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                      <span className="text-xl">⏰</span>
                    </div>
                    <div>
                      <h3 className="font-medium">Response Time</h3>
                      <p className="text-muted-foreground">Within 24 hours</p>
                    </div>
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="pt-8 border-t border-border/50">
                  <h3 className="mb-6">Follow My Work</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        className="flex flex-col items-center p-4 card-cinematic hover:scale-105 transition-all"
                      >
                        <span className="text-2xl mb-2">{social.icon}</span>
                        <span className="text-sm font-medium">{social.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 border-t border-border/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="animate-fade-up mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground animate-fade-up delay-100">
              Quick answers to common questions about my services
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: 'What is your typical turnaround time?',
                answer: 'Turnaround time varies by project complexity, but most projects are completed within 3-7 business days. Rush orders can be accommodated for an additional fee.'
              },
              {
                question: 'Do you provide raw footage and project files?',
                answer: 'Yes, upon request and for an additional fee, I can provide project files and raw footage. This is especially useful for future edits or archival purposes.'
              },
              {
                question: 'How many revisions are included?',
                answer: 'The number of revisions depends on your chosen package. Basic packages include 2 rounds, Professional includes 3, and Premium offers unlimited revisions.'
              },
              {
                question: 'What file formats do you deliver?',
                answer: 'I deliver in all standard formats including MP4, MOV, AVI, and more. I can also provide multiple formats optimized for different platforms (social media, web, broadcast).'
              }
            ].map((faq, index) => (
              <div key={index} className={`card-cinematic p-6 animate-fade-up delay-${index * 100}`}>
                <h3 className="mb-3">{faq.question}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2">Umair Tanoli</h3>
            <p className="text-muted-foreground">Creative Video Editor & Storyteller</p>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2024 Umair Tanoli. All rights reserved. | Crafting visual stories that inspire and captivate.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;