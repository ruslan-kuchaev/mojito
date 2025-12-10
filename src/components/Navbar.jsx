import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useGSAP } from '@gsap/react'
import { useState, useEffect, useRef } from 'react'

import { navLinks } from '../../constants/index.js'

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
 const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
 const [activeSection, setActiveSection] = useState('');
 const navRef = useRef(null);
 const mobileMenuRef = useRef(null);

 // Smooth scroll function
 const handleSmoothScroll = (e, targetId) => {
	e.preventDefault();
	const element = document.getElementById(targetId);
	if (element) {
	 const offset = 80;
	 const elementPosition = element.getBoundingClientRect().top;
	 const offsetPosition = elementPosition + window.pageYOffset - offset;

	 window.scrollTo({
		top: offsetPosition,
		behavior: 'smooth'
	 });
	 
	 setIsMobileMenuOpen(false);
	}
 };

 // Track active section on scroll
 useEffect(() => {
	const handleScroll = () => {
	 const sections = navLinks.map(link => document.getElementById(link.id)).filter(Boolean);
	 const scrollPosition = window.scrollY + 150;

	 for (let i = sections.length - 1; i >= 0; i--) {
		if (sections[i].offsetTop <= scrollPosition) {
		 setActiveSection(sections[i].id);
		 break;
		}
	 }
	};

	window.addEventListener('scroll', handleScroll);
	handleScroll(); // Initial check

	return () => window.removeEventListener('scroll', handleScroll);
 }, []);

 useGSAP(() => {
	// Navbar background animation on scroll
	const navTween = gsap.timeline({
	 scrollTrigger: {
		trigger: 'body',
		start: 'top top',
		end: '100px top',
		scrub: true
	 }
	});
	
	navTween.fromTo(navRef.current, 
	 { 
		backgroundColor: 'transparent',
		backdropFilter: 'blur(0px)',
		paddingTop: '1.25rem',
		paddingBottom: '1.25rem'
	 }, 
	 {
		backgroundColor: 'rgba(0, 0, 0, 0.8)',
		backdropFilter: 'blur(10px)',
		paddingTop: '0.75rem',
		paddingBottom: '0.75rem',
		duration: 0.3,
		ease: 'power1.inOut'
	});

	// Logo animation
	gsap.from('.nav-logo', {
	 opacity: 0,
	 y: -20,
	 duration: 0.8,
	 ease: 'power2.out',
	 delay: 0.2
	});

	// Nav links animation
	gsap.from('.nav-link', {
	 opacity: 0,
	 y: -10,
	 duration: 0.6,
	 stagger: 0.1,
	 ease: 'power2.out',
	 delay: 0.4
	});
 }, []);

 // Mobile menu animation
 useGSAP(() => {
	if (isMobileMenuOpen) {
	 gsap.fromTo(mobileMenuRef.current,
		{ opacity: 0, y: -20, display: 'none' },
		{ opacity: 1, y: 0, display: 'block', duration: 0.3, ease: 'power2.out' }
	 );
	 gsap.fromTo('.mobile-nav-link',
		{ opacity: 0, x: -20 },
		{ opacity: 1, x: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out', delay: 0.1 }
	 );
	} else {
	 gsap.to(mobileMenuRef.current, {
		opacity: 0,
		y: -20,
		duration: 0.2,
		ease: 'power2.in',
		onComplete: () => {
		 if (mobileMenuRef.current) {
			mobileMenuRef.current.style.display = 'none';
		 }
		}
	 });
	}
 }, [isMobileMenuOpen]);
 
 return (
	<nav ref={navRef} className="nav-container">
	 <div>
		<a href="#hero" className="flex items-center gap-2 nav-logo" onClick={(e) => handleSmoothScroll(e, 'hero')}>
		 <img src="/images/logo.png" alt="logo" />
		 <p>Velvet Pour</p>
		</a>
		
		<ul className="hidden md:flex">
		 {navLinks.map((link) => (
			<li key={link.id}>
			 <a 
				href={`#${link.id}`}
				className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
				onClick={(e) => handleSmoothScroll(e, link.id)}
			 >
				{link.title}
			 </a>
			</li>
		 ))}
		</ul>

		{/* Mobile menu button */}
		<button 
			className="md:hidden nav-link hamburger"
			onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
			aria-label="Toggle menu"
		>
			<span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
			<span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
			<span className={`hamburger-line ${isMobileMenuOpen ? 'open' : ''}`}></span>
		</button>
	 </div>

	 {/* Mobile menu */}
	 <div ref={mobileMenuRef} className="mobile-menu md:hidden">
		<ul>
		 {navLinks.map((link) => (
			<li key={link.id}>
			 <a 
				href={`#${link.id}`}
				className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
				onClick={(e) => handleSmoothScroll(e, link.id)}
			 >
				{link.title}
			 </a>
			</li>
		 ))}
		</ul>
	 </div>
	</nav>
 )
}
export default Navbar
