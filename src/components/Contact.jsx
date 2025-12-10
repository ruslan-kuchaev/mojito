import { openingHours, socials } from '../../constants/index.js'
import { useGSAP } from '@gsap/react'
import { SplitText, ScrollTrigger } from 'gsap/all';
import gsap from 'gsap';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
 	useGSAP(() => {
		const titleSplit = SplitText.create('#contact h2', { type: 'words' });
		
		const timeline = gsap.timeline({
		 scrollTrigger: {
			trigger: '#contact',
			start: 'top center',
		 },
		 ease: "power1.inOut"
		})
	 
	 timeline
		.from(titleSplit.words, {
		 opacity: 0, 
		 yPercent: 100, 
		 rotationX: -90,
		 stagger: 0.03,
		 ease: 'back.out(1.2)'
	 })
		.from('#contact h3', {
			opacity: 0, 
			yPercent: 50,
			x: -20,
			stagger: 0.1,
			ease: 'power2.out'
	 }, '-=0.3')
		.from('#contact p', {
			opacity: 0, 
			yPercent: 30,
			stagger: 0.05,
			ease: 'power2.out'
	 }, '-=0.5')
		.from('#contact .flex-center a', {
			opacity: 0,
			scale: 0,
			rotation: -180,
			stagger: 0.1,
			ease: 'back.out(1.7)'
	 }, '-=0.3')
		.to('#f-right-leaf', {
		 y: '-50', 
		 rotation: 5,
		 duration: 1.2, 
		 ease: 'power2.inOut'
	 }, '-=0.8')
		.to('#f-left-leaf', {
		 y: '-50', 
		 rotation: -5,
		 duration: 1.2, 
		 ease: 'power2.inOut'
	 }, '<')

	// Hover animation for social links
	gsap.utils.toArray('#contact .flex-center a').forEach((link) => {
	 link.addEventListener('mouseenter', () => {
		gsap.to(link, {
		 scale: 1.2,
		 rotation: 5,
		 duration: 0.3,
		 ease: 'back.out(1.7)'
		});
	 });
	 
	 link.addEventListener('mouseleave', () => {
		gsap.to(link, {
		 scale: 1,
		 rotation: 0,
		 duration: 0.3,
		 ease: 'power2.out'
		});
	 });
	});
	})
 
 return (
	<footer id="contact">
	 <img src="/images/footer-right-leaf.png" alt="leaf-right" id="f-right-leaf" />
	 <img src="/images/footer-left-leaf.png" alt="leaf-left" id="f-left-leaf" />
	 
	 <div className="content">
		<h2>Где нас найти</h2>
		
		<div>
		 <h3>Посетите наш бар</h3>
		 <p>456, Raq Blvd. #404, Los Angeles, CA 90210</p>
		</div>
		
		<div>
		 <h3>Свяжитесь с нами</h3>
		 <p>(555) 987-6543</p>
		 <p>hello@jsmcocktail.com</p>
		</div>
		
		<div>
		 <h3>Открыто каждый день</h3>
		 {openingHours.map((time) => (
			<p key={time.day}>
			 {time.day} : {time.time}
			</p>
		 ))}
		</div>
		
		<div>
		 <h3>Социальные сети</h3>
		 
		 <div className="flex-center gap-5">
			{socials.map((social) => (
			 <a
			 	key={social.name}
				href={social.url}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={social.name}
			 >
				<img src={social.icon} />
			 </a>
			))}
		 </div>
		</div>
	 </div>
	</footer>
 )
}

export default Contact
