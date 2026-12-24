// Sends a copy of the finished card to the moon it lit. The game has already moved on, so nothing waits for it
export const flyToMoon = (card, moon) => {
	if (!card?.animate || !moon || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
	const from = card.getBoundingClientRect()
	const to = moon.getBoundingClientRect()
	const ghost = document.createElement('div')
	ghost.className = 'ghost'
	ghost.style.cssText = `left: ${from.left}px; top: ${from.top}px; width: ${from.width}px;`
	ghost.append(card.cloneNode(true))
	document.body.append(ghost)

	const x = to.left + to.width / 2 - (from.left + from.width / 2)
	const y = to.top + to.height / 2 - (from.top + from.height / 2)
	const flight = { duration: 620, easing: 'cubic-bezier(0.5, 0, 0.2, 1)', fill: 'forwards' }
	const back = ghost.querySelector('.back')

	// The words fade as it shrinks, and the card rounds into a moon as it lands
	Array.from(back.children, (child) => child.animate({ opacity: 0 }, { ...flight, duration: 380 }))
	back.animate([{ borderRadius: '5cqw' }, { borderRadius: '8cqw', offset: 0.6 }, { borderRadius: '50%' }], flight)
	ghost
		.animate(
			[
				{ transform: 'none' },
				{ transform: `translate(${x * 0.35}px, ${y * 0.35 - 40}px) rotate(-8deg) scale(0.62)`, offset: 0.6 },
				{ transform: `translate(${x}px, ${y}px) scale(${to.width / from.width}, ${to.height / from.height})` }
			],
			flight
		)
		.finished.finally(() => ghost.remove())
}
