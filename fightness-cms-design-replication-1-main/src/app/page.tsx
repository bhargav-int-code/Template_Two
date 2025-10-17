"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#Hero' },
  { name: 'About', href: '#About' },
  { name: 'Service', href: '#Service' },
  { name: 'Why Me', href: '#WhyMe' },
  { name: 'Blog', href: '#Blog' },
  { name: 'Contact', href: '#Contact' },
];

const testimonials = [
  {
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f358_anastase-maragos-iUzgePOoGko-unsplash-v0-17.jpg',
    text: 'In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa. Vivamus aliquet elit.',
    name: 'Duncan Shen',
  },
  {
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f354_anastase-maragos-7kEpUPB8vNk-unsplash-15.jpg',
    text: 'In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa. Vivamus aliquet elit.',
    name: 'Sarah',
  },
  {
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f35d_gordon-cowie-zY2P84vDOrg-unsplash-20.jpg',
    text: 'In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa. Vivamus aliquet elit.',
    name: 'Tim Robert',
  },
];

const blogPosts = [
  {
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c58c410aab1a7c50c55e56_diego-lozano-xToMyqVapoE-thumbnail-1.jpg',
    category: 'Health',
    date: 'August 17, 2024',
    title: 'The Importance of Sleep in Achieving Your Health Goals',
    href: '#',
  },
  {
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c589437d8f1d1325101e4e_anastase-maragos-FP7cfYPPUKM-thumbnail-2.jpg',
    category: 'Fitness',
    date: 'August 13, 2024',
    title: '5 Essential Workouts to Boost Your Strength and Endurance',
    href: '#',
  },
  {
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c58d6f6e5c3bd5baf5ac5f_victor-freitas-KkYWWpurqbE-thumbnail-3.jpg',
    category: 'Training',
    date: 'August 3, 2024',
    title: 'The Science Behind Effective Interval Training for Fat Loss',
    href: '#',
  },
];

const instagramImages = [
  'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f34f_aaron-brogden-9y4MaTz2Js0-unsplash-4.jpg',
  'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f35e_cagin-kargi-Qzp60FT380E-unsplash-5.jpg',
  'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f34a_victor-freitas-hOuJYX2K5DA-unsplash-6.jpg',
  'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f35f_anastase-maragos-9dzWZQWZMdE-unsplash-7.jpg',
  'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f360_meghan-holmes-buWcS7G1_28-unsplash-8.jpg',
  'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f361_andrew-valdivia-ZW_TNzH1KiA-unsplash-9.jpg',
];

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        html {
          scroll-behavior: smooth;
        }
        .outline-text {
          -webkit-text-stroke: 1px currentColor;
          color: transparent;
        }
      `}</style>

      <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${navScrolled || mobileMenuOpen ? 'bg-[#070708]/80 backdrop-blur-sm' : 'bg-transparent'}`}>
        <div className="container mx-auto flex h-[70px] items-center justify-between px-4 lg:px-10">
          <a href="#Hero" aria-label="home">
            <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/svgs/66c442c2fafe3b874e43f362_logo-1.svg" alt="FIGHTNESS Logo" width={195} height={30} className="w-auto h-auto" />
          </a>
          <nav className="hidden lg:flex items-center">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="px-5 py-2 text-sm font-bold uppercase text-white transition-colors hover:text-[#6200ff]">
                {link.name}
              </a>
            ))}
          </nav>
          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <nav className="lg:hidden bg-[#070708] py-4">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block py-3 text-center text-sm font-bold uppercase text-white transition-colors hover:text-[#6200ff]">
                {link.name}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="Hero" className="relative h-screen min-h-[600px] flex items-center justify-center text-white" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.3)), url('https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f34e_anastase-maragos-HyvE5SiKMUs-unsplash-11.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute top-0 right-10 w-0.5 h-full bg-[#6200ff]/30 transform -skew-x-12"></div>
          <div className="absolute top-0 right-20 w-0.5 h-3/4 bg-[#6200ff] transform -skew-x-12"></div>
          <div className="absolute bottom-0 right-0 w-3/4 h-0.5 bg-[#6200ff]/30 transform -skew-y-6"></div>
          <div className="relative text-center z-10 p-4">
            <h1 className="text-5xl md:text-7xl lg:text-[120px] font-black uppercase leading-none tracking-tighter">
              Elevate Your<br /><span className="text-[#6200ff]">Fitness</span> Game
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-white/90">I provide customized personal training</p>
            <a href="#Contact" className="mt-8 inline-block bg-[#6200ff] text-white font-bold py-4 px-10 rounded-md text-lg transition-transform hover:scale-105 italic">
              Start Today
            </a>
          </div>
        </section>

        <section id="About" className="relative bg-[#070708] py-24 md:py-32 overflow-hidden">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-12 h-56 bg-[#6200ff] transform -skew-y-12 z-20"></div>
              <div className="relative z-10" style={{ clipPath: 'polygon(0 0, 100% 15%, 100% 100%, 0 85%)' }}>
                <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f348_anastase-maragos-FP7cfYPPUKM-unsplash-12.jpg" alt="Trainer Klay Korver" width={700} height={720} className="w-full h-auto object-cover" />
              </div>
            </div>
            <div className="relative">
              <p className="text-lg font-bold uppercase tracking-widest text-[#666666]">Your Trainer</p>
              <h2 className="mt-2 text-5xl md:text-7xl font-black uppercase text-white">
                <span className="text-[#6200ff]">klay</span> korver
              </h2>
              <p className="mt-8 text-lg text-[#666666] leading-relaxed">
                In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa. Vivamus aliquet elit.
              </p>
              <div className="absolute -top-10 -right-10 text-[100px] md:text-[150px] font-black uppercase outline-text text-white/10 opacity-50">ABOUT</div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 z-10">
            <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/svgs/66c442c2fafe3b874e43f351_dark-bg-1920-2.svg" alt="" fill className="object-cover" />
          </div>
        </section>

        <section id="Service" className="relative bg-white text-black py-24 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <p className="text-lg font-bold uppercase tracking-widest text-gray-500">I can help you...</p>
            <h2 className="mt-2 text-5xl md:text-7xl font-black uppercase">Set and achieve<br />your goals</h2>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] md:text-[200px] font-black uppercase text-gray-200/50 -z-10">SERVICES</div>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2">
            {[
              { num: '1', title: 'Fitness Training', desc: 'In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa.', bgColor: 'bg-[#6200ff]', textColor: 'text-white', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f356_surface-tYOjcQ9NzHY-unsplash-13.jpg' },
              { num: '2', title: 'Online Training', desc: 'In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa.', bgColor: 'bg-black', textColor: 'text-[#6200ff]', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f34d_total-shape-wXBK9JrM0iU-unsplash-18.jpg' },
              { num: '3', title: 'Mind & body', desc: 'In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa.', bgColor: 'bg-[#6200ff]', textColor: 'text-white', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f35c_spencer-davis-0ShTs8iPY28-unsplash-19.jpg' },
              { num: '4', title: 'Customized workout plans', desc: 'In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa.', bgColor: 'bg-black', textColor: 'text-[#6200ff]', img: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f34b_karsten-winegeart-0Wra5YYVQJE-unsplash-10.jpg' },
            ].map((s) => (
              <div key={s.num} className={`flex flex-col md:flex-row items-center ${s.bgColor}`}>
                <div className="w-full md:w-1/2 p-8 md:p-16 order-2 md:order-1">
                  <div className={`text-9xl font-black ${s.textColor}`}>{s.num}</div>
                  <h3 className={`mt-4 text-4xl font-black uppercase ${s.textColor}`}>{s.title}</h3>
                  <p className="mt-4 text-white/80">{s.desc}</p>
                </div>
                <div className="w-full md:w-1/2 h-64 md:h-auto md:self-stretch order-1 md:order-2" style={{ backgroundImage: `url(${s.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              </div>
            ))}
          </div>
        </section>

        <section id="Location" className="relative bg-[#070708] py-24 md:py-32 overflow-hidden">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <p className="text-lg font-bold uppercase tracking-widest text-[#666666]">Where I Am</p>
              <h2 className="mt-2 text-5xl md:text-7xl font-black uppercase text-white">
                <span className="text-[#6200ff]">explore</span><br />gym space
              </h2>
              <p className="mt-8 text-lg text-[#666666] leading-relaxed">
                In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa. Vivamus aliquet elit.
              </p>
              <div className="absolute -top-10 -left-10 text-[100px] md:text-[150px] font-black uppercase outline-text text-white/10 opacity-50">LOCATION</div>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-12 h-56 bg-[#6200ff] transform -skew-y-12 z-20"></div>
              <div className="relative z-10" style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 85%, 0% 100%)' }}>
                <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f352_kike-vega-F2qh3yjz6Jk-unsplash-14.jpg" alt="Gym space" width={700} height={720} className="w-full h-auto object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section id="WhyMe" className="relative bg-white text-black py-24 md:py-32 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-32 md:h-48 z-10">
            <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/svgs/66c442c2fafe3b874e43f351_dark-bg-1920-2.svg" alt="" fill className="object-cover transform scale-y-[-1]" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-20">
            <p className="text-lg font-bold uppercase tracking-widest text-gray-500">Why choosing me...</p>
            <h2 className="mt-2 text-4xl md:text-6xl font-black uppercase">4 reasons to choose me as your trainer</h2>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] md:text-[200px] font-black uppercase text-gray-200/50 -z-10">CHOOSE</div>
          </div>
          <div className="container mx-auto px-4 mt-16 relative">
            <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-8">
              <div className="space-y-12">
                <div className="text-right">
                  <h3 className="text-3xl font-black uppercase text-[#6200ff]">1-on-1 training</h3>
                  <p className="mt-2 text-[#666666]">Lorem ipsum dolor sit amet, consectetur adipiscing elit velitolm platea libero.</p>
                </div>
                <div className="text-right">
                  <h3 className="text-3xl font-black uppercase text-[#6200ff]">Nutrition & diet</h3>
                  <p className="mt-2 text-[#666666]">Lorem ipsum dolor sit amet, consectetur adipiscing elit velitolm platea libero.</p>
                </div>
              </div>
              <div className="relative px-8 order-first lg:order-none">
                <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/images/66c442c2fafe3b874e43f355_mohamed-fareed-rbSNsoXk-3A-unsplash-16.jpg" alt="Trainer" width={400} height={600} className="w-full h-auto object-contain" />
              </div>
              <div className="space-y-12">
                <div className="text-left">
                  <h3 className="text-3xl font-black uppercase text-[#6200ff]">CERTIFIED TRAINER</h3>
                  <p className="mt-2 text-[#666666]">Lorem ipsum dolor sit amet, consectetur adipiscing elit velitolm platea libero.</p>
                </div>
                <div className="text-left">
                  <h3 className="text-3xl font-black uppercase text-[#6200ff]">SUPPORTED</h3>
                  <p className="mt-2 text-[#666666]">Lorem ipsum dolor sit amet, consectetur adipiscing elit velitolm platea libero.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="Testimonials" className="relative bg-[#6200ff] overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full">
            <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/svgs/66c442c2fafe3b874e43f359_purple-bg-1920-3.svg" alt="" fill className="object-cover transform -scale-x-100" />
          </div>
          <div className="container relative mx-auto px-4 py-24 md:py-32">
            <div className="relative text-center md:text-left max-w-2xl">
              <p className="text-lg font-bold uppercase tracking-widest text-white/80">Don't just take my word for it...</p>
              <h2 className="mt-2 text-5xl md:text-7xl font-black uppercase text-white">WHAT MY <br />CLIENTS SAYING</h2>
              <div className="absolute -bottom-12 -right-12 md:-right-24 text-[100px] md:text-[150px] font-black uppercase text-white/10" style={{ WebkitTextStroke: '2px hsla(0,0%,100%,.1)' }}>Testimonials</div>
            </div>

            <div className="relative mt-16">
              <div className="overflow-hidden">
                <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}>
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="w-full flex-shrink-0 px-4">
                      <div className="bg-white/10 rounded-lg p-8 md:flex items-center gap-8">
                        <div className="flex-shrink-0 w-full md:w-1/3 h-64 md:h-80 rounded-lg overflow-hidden relative">
                          <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" />
                        </div>
                        <div className="mt-6 md:mt-0">
                          <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/svgs/66c442c2fafe3b874e43f35b_yellow-stars-4.svg" alt="5 stars" width={120} height={20} />
                          <p className="mt-4 text-white/90 text-lg italic leading-relaxed">{testimonial.text}</p>
                          <p className="mt-6 font-bold text-white text-xl">{testimonial.name}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={prevTestimonial} className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-12 text-white bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors" aria-label="Previous testimonial">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextTestimonial} className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-12 text-white bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors" aria-label="Next testimonial">
                <ChevronRight size={24} />
              </button>
              <div className="flex justify-center gap-3 mt-8">
                {testimonials.map((_, index) => (
                  <button key={index} onClick={() => setCurrentTestimonial(index)} className={`w-3 h-3 rounded-full transition-colors ${currentTestimonial === index ? 'bg-white' : 'bg-white/40 hover:bg-white/60'}`} aria-label={`Go to slide ${index + 1}`}></button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="Blog" className="relative bg-white text-black py-24 md:py-32">
          <div className="absolute top-0 left-0 w-full h-32 md:h-48 z-10">
            <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/svgs/66c6a82ac8e37d2cfa33246e_purple-bg-1920-top-5.svg" alt="" fill className="object-cover" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-20">
            <p className="text-lg font-bold uppercase tracking-widest text-gray-500">All you want to know...</p>
            <h2 className="mt-2 text-5xl md:text-7xl font-black uppercase">NEWS & ARTICLE</h2>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] md:text-[200px] font-black uppercase text-gray-200/50 -z-10">BLOG</div>
          </div>
          <div className="container mx-auto px-4 mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <a key={index} href={post.href} className="group block overflow-hidden rounded-lg">
                <div className="relative overflow-hidden h-64">
                  <Image src={post.image} alt={post.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="p-6 bg-gray-50">
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span className="font-bold text-[#6200ff]">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{post.title}</h3>
                </div>
              </a>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="#" className="bg-[#6200ff] text-white font-bold py-4 px-10 rounded-md text-lg transition-transform hover:scale-105 italic">Read More</a>
          </div>
        </section>

        <section id="Contact" className="bg-[#2A2A2A] py-24 md:py-32">
          <div className="container mx-auto px-4">
            <div className="relative max-w-xl mx-auto lg:mx-0 lg:max-w-4xl text-center lg:text-left">
              <p className="text-lg font-bold uppercase tracking-widest text-[#666666]">Feel free to ask anything...</p>
              <h2 className="mt-2 text-5xl md:text-7xl font-black uppercase text-white">Book Free<br /><span className="text-[#6200ff]">consultant</span></h2>
              <div className="absolute top-0 -right-24 text-[100px] md:text-[150px] font-black uppercase outline-text text-white/10 opacity-30 hidden lg:block">CONTACT</div>
            </div>

            <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-16">
              <div className="lg:col-span-3">
                <form>
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">Name</label>
                      <input type="text" id="name" className="w-full bg-white text-black p-4 rounded-md border-transparent focus:ring-2 focus:ring-[#6200ff]" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">Email</label>
                      <input type="email" id="email" className="w-full bg-white text-black p-4 rounded-md border-transparent focus:ring-2 focus:ring-[#6200ff]" />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">Message</label>
                      <textarea id="message" rows={5} className="w-full bg-white text-black p-4 rounded-md border-transparent focus:ring-2 focus:ring-[#6200ff]" placeholder="What can I help you..."></textarea>
                    </div>
                    <button type="submit" className="w-full bg-[#6200ff] text-white font-bold py-4 px-10 rounded-md text-lg transition-transform hover:scale-105">Submit</button>
                  </div>
                </form>
              </div>
              <div className="lg:col-span-2">
                <p className="text-lg text-[#666666] leading-relaxed">In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Praesent congue erat at massa. Vivamus aliquet elit.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#6200ff] text-white py-8 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="text-4xl font-black uppercase mx-8">follow me on instagram</span>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {instagramImages.map((img, i) => (
              <a href="#" key={i} className="relative aspect-square block group">
                <Image src={img} alt={`Instagram post ${i + 1}`} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#FAFAFA] text-zinc-500 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <a href="#Hero">
                <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/441f4851-ae24-42e9-95ec-54e734977c41-fightness-cms-webflow-io/assets/svgs/66c442c2fafe3b874e43f363_logo-dark-6.svg" alt="FIGHTNESS Logo Dark" width={195} height={30} />
              </a>
            </div>
            <div>
              <h4 className="font-bold text-black uppercase">Quick Links</h4>
              <ul className="mt-4 space-y-2">
                {navLinks.slice(0, -1).map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-[#6200ff] transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-black uppercase">Admin</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="hover:text-[#6200ff] transition-colors">Licensing</a></li>
                <li><a href="#" className="hover:text-[#6200ff] transition-colors">Style Guide</a></li>
                <li><a href="#" className="hover:text-[#6200ff] transition-colors">Change log</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>© 2024 Company name. All rights reserved</p>
            <p className="mt-4 md:mt-0">Made by <a href="#" className="font-semibold text-zinc-700 hover:text-[#6200ff]">Oldshen</a>. Powered by <a href="#" className="font-semibold text-zinc-700 hover:text-[#6200ff]">Webflow</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}