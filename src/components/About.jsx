import gsap from 'gsap';
import { SplitText, ScrollTrigger } from 'gsap/all'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger);

const About = () => {
 useGSAP(() => {
	const titleSplit = SplitText.create('#about h2', {
	 type: 'words'
	})
	
	const scrollTimeline = gsap.timeline({
	 scrollTrigger: {
		trigger: '#about',
		start: 'top center'
	 }
	})
	
	// Enhanced title animation
	scrollTimeline
	 .from(titleSplit.words, {
		opacity: 0, 
		duration: 0.8, 
		yPercent: 100, 
		rotationX: -90,
		ease: 'back.out(1.2)', 
		stagger: 0.03
	})
	 .from('#about .badge', {
		opacity: 0,
		scale: 0.5,
		rotation: -180,
		duration: 0.6,
		ease: 'back.out(1.7)'
	 }, '-=0.3')
	 .from('#about .sub-content p', {
		opacity: 0,
		x: -30,
		duration: 0.8,
		ease: 'power2.out',
		stagger: 0.1
	 }, '-=0.4')
	 .from('#about .sub-content div', {
		opacity: 0,
		scale: 0.8,
		duration: 0.6,
		ease: 'back.out(1.5)'
	 }, '-=0.3')
	 .from('.top-grid div, .bottom-grid div', {
		opacity: 0, 
		scale: 0.9,
		y: 50,
		duration: 0.8, 
		ease: 'power2.out', 
		stagger: {
		 amount: 0.3,
		 from: 'start'
		}
	}, '-=0.5');

	// Hover effect for grid items
	gsap.utils.toArray('#about .top-grid div, #about .bottom-grid div').forEach((item) => {
	 item.addEventListener('mouseenter', () => {
		gsap.to(item, {
		 scale: 1.05,
		 duration: 0.4,
		 ease: 'power2.out'
		});
		gsap.to(item.querySelector('img'), {
		 scale: 1.1,
		 duration: 0.4,
		 ease: 'power2.out'
		});
	 });
	 
	 item.addEventListener('mouseleave', () => {
		gsap.to(item, {
		 scale: 1,
		 duration: 0.4,
		 ease: 'power2.out'
		});
		gsap.to(item.querySelector('img'), {
		 scale: 1,
		 duration: 0.4,
		 ease: 'power2.out'
		});
	 });
	});
 })
 
 return (
	<div id="about">
	 <div className="mb-16 md:px-0 px-5">
		<div className="content">
		 <div className="md:col-span-8">
			<p className="badge">Лучшие коктейли</p>
			<h2>
			 Где важна каждая деталь <span className="text-white">-</span>
				от размешивания до гарнира
			</h2>
		 </div>
		 
		 <div className="sub-content">
			<p>
			 Каждый коктейль, который мы подаем, отражает нашу одержимость деталями — от первого размешивания до финального гарнира. Эта забота превращает простой напиток во что-то поистине незабываемое.
			</p>
			
			<div>
			 <p className="md:text-3xl text-xl font-bold">
				<span>4.5</span>/5
			 </p>
			 <p className="text-sm text-white-100">
				Более +12000 клиентов
			 </p>
			</div>
		 </div>
		</div>
	 </div>
	 
	 <div className="top-grid">
		<div className="md:col-span-3">
		 <div  className="noisy" />
		 <img src="/images/abt1.png" alt="grid-img-1" />
		</div>
		
		<div className="md:col-span-6">
		 <div  className="noisy" />
		 <img src="/images/abt2.png" alt="grid-img-2" />
		</div>
		
		<div className="md:col-span-3">
		 <div  className="noisy" />
		 <img src="/images/abt5.png" alt="grid-img-5" />
		</div>
	 </div>
	 
	 <div className="bottom-grid">
		<div className="md:col-span-8">
		 <div  className="noisy" />
		 <img src="/images/abt3.png" alt="grid-img-3" />
		</div>
		
		<div className="md:col-span-4">
		 <div  className="noisy" />
		 <img src="/images/abt4.png" alt="grid-img-4" />
		</div>
	 </div>
	 
	</div>
 )
}
export default About
