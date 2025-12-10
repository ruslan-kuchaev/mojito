import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useMediaQuery } from 'react-responsive'
import { useGSAP } from '@gsap/react'
import { featureLists, goodLists } from '../../constants/index.js'

gsap.registerPlugin(ScrollTrigger);

const Art = () => {
 const isMobile = useMediaQuery({ maxWidth: 767 });
 
 useGSAP(() => {
	const start = isMobile ? 'top 20%' : 'top top';
	
	const maskTimeline = gsap.timeline({
	 scrollTrigger: {
		trigger: '#art',
		start,
		end: 'bottom center',
		scrub: 1.5,
		pin: true
	 }
	})
	
	maskTimeline
	 .to('.will-fade', { 
		opacity: 0, 
		y: -30,
		scale: 0.95,
		stagger: 0.15, 
		ease: 'power2.inOut'
	 })
	 .to('.masked-img', { 
		scale: 1.3, 
		maskPosition: 'center', 
		maskSize: '400%', 
		duration: 1.2, 
		ease: 'power2.inOut'
	 })
	 .from('#masked-content h3', {
		opacity: 0,
		y: 50,
		duration: 0.8,
		ease: 'power2.out'
	 }, '-=0.6')
	 .from('#masked-content p', {
		opacity: 0,
		y: 30,
		duration: 0.8,
		ease: 'power2.out'
	 }, '-=0.4')
	 .to('#masked-content', { 
		opacity: 1, 
		duration: 0.6, 
		ease: 'power2.out'
	 }, '-=0.8')
 })
 
 return (
	<div id="art">
	 <div className="container mx-auto h-full pt-20">
		<h2 className="will-fade">ИСКУССТВО</h2>
		
		<div className="content">
		 <ul className="space-y-4 will-fade">
			{goodLists.map((feature, index) => (
			 <li key={index} className="flex items-center gap-2">
				<img src="/images/check.png" alt="check" />
				<p>{feature}</p>
			 </li>
			))}
		 </ul>
		 
		 <div className="cocktail-img">
			<img
				src="/images/under-img.jpg"
				alt="cocktail"
				className="abs-center masked-img size-full object-contain"
			/>
		 </div>
		 
		 <ul className="space-y-4 will-fade">
			{featureLists.map((feature, index) => (
			 <li key={index} className="flex items-center justify-start gap-2">
				<img src="/images/check.png" alt="check" />
				<p className="md:w-fit w-60">{feature}</p>
			 </li>
			))}
		 </ul>
		</div>
		
		<div className="masked-container">
		 <h2 className="will-fade">Достойное совершенство</h2>
		 <div id="masked-content">
			<h3>Создано с мастерством, налито со страстью</h3>
			<p>Это не просто напиток. Это тщательно созданный момент, созданный специально для вас.</p>
		 </div>
		</div>
	 </div>
	</div>
 )
}
export default Art
