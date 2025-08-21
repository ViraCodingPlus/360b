import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef(null);
  const serviceRefs = useRef([]);
  const aboutRef = useRef(null);
  const portfolioRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);
    
    const timer = setTimeout(() => {
      // Advanced Hero Section Animation
      const heroTl = gsap.timeline();
      
      // Background parallax setup
      gsap.set(".hero-bg", { scale: 1.2 });
      
      heroTl
        .from(".hero-bg", {
          scale: 1.5,
          opacity: 0,
          duration: 2.5,
          ease: "power3.out"
        })
        .from(".hero-pattern", {
          scale: 0,
          rotation: 180,
          opacity: 0,
          duration: 2,
          ease: "back.out(2.5)"
        }, "-=1.5")
        .from(".hero-title", {
          y: 150,
          opacity: 0,
          duration: 1.8,
          ease: "power4.out"
        }, "-=1")
        .from(".hero-subtitle", {
          y: 80,
          opacity: 0,
          duration: 1.4,
          ease: "power3.out"
        }, "-=1.2")
        .from(".hero-title", {
          textShadow: "0 0 0px rgba(255,255,255,0)",
          duration: 2,
          ease: "power2.out"
        }, "-=1");

      // Advanced Core Services Animation
      serviceRefs.current.forEach((el, index) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        });
        
        tl.from(el, {
          y: 120,
          opacity: 0,
          rotationY: 15,
          duration: 1.5,
          ease: "power3.out"
        })
        .from(el.querySelector('.w-24'), {
          scale: 0,
          rotation: 180,
          duration: 1.2,
          ease: "back.out(2.5)"
        }, "-=1")
        .from(el.querySelector('h3'), {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.8")
        .from(el.querySelector('p'), {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.6");
      });

      // Stats animation
      gsap.from(".stat-item", {
        scrollTrigger: {
          trigger: ".stat-item",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
      });

      // Advanced About Section Animation
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      });
      
      aboutTl
        .from(".about-text", {
          x: -150,
          opacity: 0,
          duration: 1.5,
          ease: "power3.out"
        })
        .from(".about-image", {
          x: 150,
          opacity: 0,
          duration: 1.5,
          ease: "power3.out"
        }, "-=1.2")
        .from(".about-image img", {
          scale: 1.2,
          rotation: 5,
          duration: 1.2,
          ease: "power2.out"
        }, "-=1")
        .from(".about-image .text-right", {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.8");

      // Advanced Portfolio Section Animation
      const portfolioTl = gsap.timeline({
        scrollTrigger: {
          trigger: portfolioRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      });
      
      portfolioTl
        .from(".portfolio-image", {
          scale: 1.3,
          opacity: 0,
          duration: 2,
          ease: "power2.out"
        })
        .from(".portfolio-image img", {
          scale: 1.1,
          duration: 1.5,
          ease: "power2.out"
        }, "-=1.5")
        .from(".portfolio-text", {
          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out"
        }, "-=1")
        .from(".portfolio-text h3", {
          x: -50,
          opacity: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.8")
        .from(".portfolio-text .text-right", {
          x: 50,
          opacity: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.8");

      // Advanced Services Section Animation
      const servicesTl = gsap.timeline({
        scrollTrigger: {
          trigger: servicesRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      });
      
      servicesTl
        .from(".services-title", {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power2.out"
        })
        .from(".service-column", {
          y: 100,
          opacity: 0,
          duration: 1.2,
          stagger: 0.3,
          ease: "power3.out"
        }, "-=0.5")
        .from(".service-column img", {
          scale: 1.2,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power2.out"
        }, "-=1");

      // Advanced Contact Section Animation
      const contactTl = gsap.timeline({
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      });
      
      contactTl
        .from(".contact-text", {
          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out"
        })
        .from(".contact-form", {
          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out"
        }, "-=0.8")
        .from(".contact-info", {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.6")
        .from(".contact-form input, .contact-form textarea", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out"
        }, "-=0.8")
        .from(".contact-form button", {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.7)"
        }, "-=0.6");

      // Advanced Parallax Effects
      gsap.to(".hero-bg", {
        yPercent: -40,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5
        }
      });

      // Floating animation for service highlights
      serviceRefs.current.forEach((el, index) => {
        gsap.to(el, {
          y: -20,
          duration: 3 + index * 0.5,
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1
        });
      });

      // Text reveal animation for hero title
      gsap.from(".hero-title", {
        duration: 2,
        ease: "power2.out",
        onUpdate: function() {
          const progress = this.progress();
          const chars = document.querySelectorAll('.hero-title span');
          chars.forEach((char, i) => {
            if (i / chars.length <= progress) {
              char.style.opacity = 1;
              char.style.transform = 'translateY(0)';
            }
          });
        }
      });

      // Smooth scroll animations
      gsap.utils.toArray("section").forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power2.out",
        });
      });

    }, 200);

    return () => clearTimeout(timer);
  }, []);

  // Add refs to elements
  const addServiceRef = (el) => {
    if (el && !serviceRefs.current.includes(el)) {
      serviceRefs.current.push(el);
    }
  };

  return (
    <div className={`bg-black text-white font-sans transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Hero Section with Abstract Pattern */}
      <section ref={heroRef} className="hero-section h-screen relative overflow-hidden">
        <div className="hero-bg absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="" 
            className="w-full h-full object-cover opacity-20" 
          />
        </div>
        
        <div className="hero-pattern absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="hero-title text-8xl md:text-9xl font-bold tracking-tight">
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>W</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>E</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>&nbsp;</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>B</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>U</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>I</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>L</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>D</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>&nbsp;</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>T</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>R</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>U</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>S</span>
              <span style={{opacity: 0, transform: 'translateY(20px)'}}>T</span>
            </h1>
            <p className="hero-subtitle text-xl md:text-2xl text-gray-300 mt-6">
              Design. Build. Fit-Out. We manage all under one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="px-8 py-24 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-300 to-white bg-clip-text text-transparent">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We provide comprehensive construction and design services with unmatched quality and transparency
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div ref={addServiceRef} className="service-highlight text-center group">
              <div className="mb-8 relative">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-blue-400 group-hover:text-blue-300 transition-colors duration-300">
                  Design & Planning
                </h3>
                <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  Comprehensive architectural design and project planning with 3D visualization and detailed blueprints
                </p>
              </div>
            </div>
            
            <div ref={addServiceRef} className="service-highlight text-center group">
              <div className="mb-8 relative">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-green-400 group-hover:text-green-300 transition-colors duration-300">
                  Construction
                </h3>
                <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  Full-service construction with expert teams, quality materials, and on-time project delivery
                </p>
              </div>
            </div>
            
            <div ref={addServiceRef} className="service-highlight text-center group">
              <div className="mb-8 relative">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-purple-400 group-hover:text-purple-300 transition-colors duration-300">
                  Interior Fit-Out
                </h3>
                <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  Complete interior design and fit-out services for residential and commercial spaces
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-16">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="stat-item">
                <div className="text-4xl font-bold text-blue-400 mb-2">100%</div>
                <div className="text-gray-300">Transparent Pricing</div>
              </div>
              <div className="stat-item">
                <div className="text-4xl font-bold text-green-400 mb-2">98%</div>
                <div className="text-gray-300">On-time Delivery</div>
              </div>
              <div className="stat-item">
                <div className="text-4xl font-bold text-purple-400 mb-2">30+</div>
                <div className="text-gray-300">Completed Projects</div>
              </div>
            </div>
            
            <button className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-green-600 transition-all duration-300 hover:scale-105 hover:shadow-2xl transform">
              GET A FREE CONSULTATION
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="about-section px-8 py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="about-text">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              A New Standard for Contracting in the UAE
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Precision planning. Transparent costs. Trusted delivery. Every detail, thought through.
            </p>
          </div>
          
          <div className="about-image">
            <div className="relative overflow-hidden rounded-lg">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Modern concrete structure" 
                className="w-full h-96 object-cover transition-all duration-700 hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="mt-6 text-right">
              <h3 className="text-2xl font-bold text-blue-400">WHY US</h3>
              <div className="text-4xl font-bold text-gray-400 mt-2">B360</div>
              <p className="text-gray-300 mt-2">Tailored Delivery</p>
              <p className="text-sm text-gray-400">From design to handover, every detail is guided...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section ref={portfolioRef} className="portfolio-section px-8 py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="portfolio-image mb-8 relative overflow-hidden rounded-lg">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
              alt="Hatta Villa" 
              className="w-full h-96 object-cover transition-all duration-700 hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          
          <div className="portfolio-text grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-2 text-blue-400">Hatta Villa</h3>
              <p className="text-gray-300">Design & build</p>
            </div>
            <div className="text-right">
              <p className="text-gray-300">Project details</p>
              <h4 className="text-2xl font-bold text-green-400">PORTFOLIO</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-right mb-16">
            <h2 className="services-title text-4xl font-bold bg-gradient-to-r from-gray-300 to-white bg-clip-text text-transparent">
              SERVICES
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="service-column group">
              <h3 className="text-2xl font-bold mb-4 text-blue-400 group-hover:text-blue-300 transition-colors duration-300">
                We Build Trust
              </h3>
              <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                We don't just build buildings. We build relationships. Transparency, quality and time is everything. We understand that. And with every brick we lay, we aim to build trust.
              </p>
            </div>
            
            <div className="service-column group">
              <h3 className="text-2xl font-bold mb-4 text-green-400 group-hover:text-green-300 transition-colors duration-300">
                GENERAL CONTRACTING
              </h3>
              <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                Comprehensive contracting services for residential, commercial, and industrial projects. Our experienced team and established supply chain ensure quality delivery.
              </p>
            </div>
            
            <div className="service-column group">
              <div className="relative overflow-hidden rounded-lg">
                <img 
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Construction site" 
                  className="w-full h-64 object-cover transition-all duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center group-hover:bg-opacity-40 transition-all duration-300">
                  <div className="text-center">
                    <h4 className="text-3xl font-bold mb-2 text-white">DESIGN & BUILD</h4>
                    <h5 className="text-xl font-semibold text-blue-400">FIT-OUT</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="contact-section px-8 py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="contact-text">
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
                Let's Build It Right From Day One
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                We're ready when you are. Let's start with a conversation – no pressure, no hidden fees.
              </p>
              
              <div className="contact-info space-y-3">
                <p className="text-gray-300 flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Prism Tower, Business Bay, Dubai
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                  Phone: +971 4 123 4567
                </p>
                <p className="text-gray-300 flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  Email: info@b360.global
                </p>
              </div>
            </div>
            
            <div className="contact-form">
              <form className="space-y-4">
                <input 
                  type="text" 
                  placeholder="NAME" 
                  className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-400 focus:outline-none transition-all duration-300 focus:scale-105 focus:shadow-lg" 
                />
                <input 
                  type="email" 
                  placeholder="EMAIL" 
                  className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-green-400 focus:outline-none transition-all duration-300 focus:scale-105 focus:shadow-lg" 
                />
                <input 
                  type="tel" 
                  placeholder="PHONE" 
                  className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-purple-400 focus:outline-none transition-all duration-300 focus:scale-105 focus:shadow-lg" 
                />
                <input 
                  type="text" 
                  placeholder="PROJECT TYPE" 
                  className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-400 focus:outline-none transition-all duration-300 focus:scale-105 focus:shadow-lg" 
                />
                <textarea 
                  placeholder="MESSAGE" 
                  rows="4" 
                  className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-green-400 focus:outline-none transition-all duration-300 focus:scale-105 focus:shadow-lg resize-none"
                ></textarea>
                <button className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-green-600 transition-all duration-300 hover:scale-105 hover:shadow-2xl transform">
                  REQUEST A CONSULTATION
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            Copyright B360 2025. Designed by Fugu Chefs.
          </div>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-blue-400 transition-colors duration-300">Home</a>
            <a href="#" className="hover:text-green-400 transition-colors duration-300">Why B360</a>
            <a href="#" className="hover:text-purple-400 transition-colors duration-300">Portfolio</a>
            <a href="#" className="hover:text-blue-400 transition-colors duration-300">Services</a>
            <a href="#" className="hover:text-green-400 transition-colors duration-300">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
