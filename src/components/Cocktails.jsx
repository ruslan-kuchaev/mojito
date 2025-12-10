import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { cocktailLists, mockTailLists } from '../../constants/index.js'

gsap.registerPlugin(ScrollTrigger);

const Cocktails = () => {
 useGSAP(() => {
	// Enhanced parallax animation for leaves
	const parallaxTimeline = gsap.timeline({
	 scrollTrigger: {
		trigger: '#cocktails',
		start: 'top 30%',
		end: 'bottom 80%',
		scrub: 1.5,
	 }
	})
	
	parallaxTimeline
	 .from('#c-left-leaf', {
		x: -100, 
		y: 100,
		rotation: -15,
		opacity: 0
	}, 0)
	 .from('#c-right-leaf', {
		x: 100, 
		y: 100,
		rotation: 15,
		opacity: 0
	}, 0);

	// Animate cocktail list items on scroll
	const listTimeline = gsap.timeline({
	 scrollTrigger: {
		trigger: '#cocktails .list',
		start: 'top 60%',
	 }
	});

	listTimeline
	 .from('#cocktails .popular h2, #cocktails .loved h2', {
		opacity: 0,
		y: 30,
		duration: 0.8,
		ease: 'power2.out'
	 })
	 .from('#cocktails .popular li', {
		opacity: 0,
		x: -50,
		duration: 0.6,
		stagger: 0.1,
		ease: 'power2.out'
	 }, '-=0.4')
	 .from('#cocktails .loved li', {
		opacity: 0,
		x: 50,
		duration: 0.6,
		stagger: 0.1,
		ease: 'power2.out'
	 }, '-=0.8');

	// Hover animation for list items
	gsap.utils.toArray('#cocktails li').forEach((item) => {
	 item.addEventListener('mouseenter', () => {
		gsap.to(item, {
		 scale: 1.02,
		 x: 10,
		 duration: 0.3,
		 ease: 'power2.out'
		});
	 });
	 
	 item.addEventListener('mouseleave', () => {
		gsap.to(item, {
		 scale: 1,
		 x: 0,
		 duration: 0.3,
		 ease: 'power2.out'
		});
	 });
	});
 })
 
 return (
	<section id="cocktails" className="noisy">
	 <img src="/images/cocktail-left-leaf.png" alt="l-leaf" id="c-left-leaf" />
	 <img src="/images/cocktail-right-leaf.png" alt="r-leaf" id="c-right-leaf" />
	 
	 <div className="list">
		<div className="popular">
		 <h2>Самые популярные коктейли:</h2>
		 
		 <ul>
			{cocktailLists.map(({ name, country, detail, price }) => (
			 <li key={name}>
				<div className="md:me-28">
				 <h3>{name}</h3>
				 <p>{country} | {detail}</p>
				</div>
				<span>- {price}</span>
			 </li>
			))}
		 </ul>
		</div>
		
		<div className="loved">
		 <h2>Самые любимые безалкогольные коктейли:</h2>
		 
		 <ul>
			{mockTailLists.map(({ name, country, detail, price }) => (
			 <li key={name}>
				<div className="me-28">
				 <h3>{name}</h3>
				 <p>{country} | {detail}</p>
				</div>
				<span>- {price}</span>
			 </li>
			))}
		 </ul>
		</div>
	 </div>
	</section>
 )
}

export default Cocktails
