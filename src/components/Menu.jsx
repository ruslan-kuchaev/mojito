'use client';

import { allCocktails } from '../../constants/index.js'
import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';

const Menu = () => {
 const contentRef = useRef();
 const [currentIndex, setCurrentIndex] = useState(0);
 
 useGSAP(() => {
	const tl = gsap.timeline();
	
	// Enhanced cocktail image animation with rotation and scale
	tl.fromTo('.cocktail img', 
		{ 
			opacity: 0, 
			xPercent: -100, 
			scale: 0.8,
			rotation: -10
		}, 
		{
			xPercent: 0, 
			opacity: 1, 
			scale: 1,
			rotation: 0,
			duration: 1.2, 
			ease: 'power3.out'
		}
	);
	
	// Title animation with character split effect
	tl.fromTo('#title', 
		{ 
			opacity: 0, 
			y: 30,
			scale: 0.9
		}, 
		{ 
			opacity: 1, 
			y: 0,
			scale: 1,
			duration: 0.8, 
			ease: 'back.out(1.7)'
		}, 
		'-=0.6'
	);
	
	// Details animation with stagger
	tl.fromTo('.details h2', 
		{ 
			yPercent: 100, 
			opacity: 0,
			clipPath: 'inset(0 0 100% 0)'
		}, 
		{
			yPercent: 0, 
			opacity: 1,
			clipPath: 'inset(0 0 0% 0)',
			duration: 0.8, 
			ease: 'power2.out'
		}, 
		'-=0.4'
	);
	
	tl.fromTo('.details p', 
		{ 
			yPercent: 50, 
			opacity: 0 
		}, 
		{
			yPercent: 0, 
			opacity: 1, 
			duration: 0.8, 
			ease: 'power2.out',
			stagger: 0.1
		}, 
		'-=0.6'
	);

	// Tab buttons animation
	gsap.fromTo('.cocktail-tabs button', 
		{ 
			opacity: 0, 
			y: -20 
		}, 
		{
			opacity: 1, 
			y: 0, 
			duration: 0.6, 
			stagger: 0.1, 
			ease: 'power2.out',
			delay: 0.2
		}
	);
 }, [currentIndex]);
 
 const totalCocktails = allCocktails.length;
 
 const goToSlide = (index) => {
	const newIndex = (index + totalCocktails) % totalCocktails;
	
	setCurrentIndex(newIndex);
 }
 
 const getCocktailAt = (indexOffset) => {
	return allCocktails[(currentIndex + indexOffset + totalCocktails) % totalCocktails]
 }
 
 const currentCocktail = getCocktailAt(0);
 const prevCocktail = getCocktailAt(-1);
 const nextCocktail = getCocktailAt(1);
 
 return (
	<section id="menu" aria-labelledby="menu-heading">
	 <img src="/images/slider-left-leaf.png" alt="left-leaf" id="m-left-leaf" />
	 <img src="/images/slider-right-leaf.png" alt="right-leaf" id="m-right-leaf" />
	 
	 <h2 id="menu-heading" className="sr-only">
		Cocktail Menu
	 </h2>
	 
	 <nav className="cocktail-tabs" aria-label="Cocktail Navigation">
		{allCocktails.map((cocktail, index) => {
		 const isActive = index === currentIndex;
		 
		 return (
			<button 
				key={cocktail.id} 
				className={`
					${isActive
					 ? 'text-white border-white'
					 : 'text-white/50 border-white/50'}
					transition-all duration-300 hover:scale-105
				`}	
				onClick={() => goToSlide(index)}
			>
			 {cocktail.name}
			</button>
		 )
		})}
	 </nav>
	 
	 <div className="content">
		<div className="arrows">
		 <button 
			className="text-left arrow-btn group" 
			onClick={() => goToSlide(currentIndex - 1)}
			aria-label="Previous cocktail"
		 >
			<span className="group-hover:text-yellow transition-colors duration-300">{prevCocktail.name}</span>
			<img 
				src="/images/right-arrow.png" 
				alt="right-arrow" 
				aria-hidden="true"
				className="group-hover:translate-x-[-5px] transition-transform duration-300"
			/>
		 </button>
		 
		 <button 
			className="text-left arrow-btn group" 
			onClick={() => goToSlide(currentIndex + 1)}
			aria-label="Next cocktail"
		 >
			<span className="group-hover:text-yellow transition-colors duration-300">{nextCocktail.name}</span>
			<img 
				src="/images/left-arrow.png" 
				alt="left-arrow" 
				aria-hidden="true"
				className="group-hover:translate-x-[5px] transition-transform duration-300"
			/>
		 </button>
		</div>
		
		<div className="cocktail">
		 <img src={currentCocktail.image} className="object-contain"/>
		</div>
		
		<div className="recipe">
		 <div ref={contentRef} className="info">
			<p>Рецепт для:</p>
			<p id="title">{currentCocktail.name}</p>
		 </div>
		 
		 <div className="details">
			<h2>{currentCocktail.title}</h2>
			<p>{currentCocktail.description}</p>
		 </div>
		</div>
	 </div>
	</section>
 )
}
export default Menu
