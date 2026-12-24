import { useEffect, useRef, useState } from 'react'

import moonInk from '../assets/images/moon-ink.svg'
import { getLitPath } from '../utility/moonlight'

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Moves the light to its new place over a second and a half, or at once if motion is reduced
const useLight = (light) => {
	const [shown, setShown] = useState(light)
	const shownRef = useRef(light)

	useEffect(
		() => {
			const from = shownRef.current
			if (from === light) return
			let frame
			let start
			const duration = prefersStill() ? 0 : 1500
			const step = (now) => {
				start = start ?? now
				const time = duration ? Math.min(1, (now - start) / duration) : 1
				const eased = time < 0.5 ? 4 * time ** 3 : 1 - (-2 * time + 2) ** 3 / 2
				shownRef.current = from + (light - from) * eased
				setShown(shownRef.current)
				if (time < 1) frame = requestAnimationFrame(step)
			}
			frame = requestAnimationFrame(step)
			return () => cancelAnimationFrame(frame)
		},
		[light]
	)

	return shown
}

export const Moon = ({ light }) => {
	const shown = useLight(light)
	const face = (
		<svg x='-100' y='-100' width='200' height='200' viewBox='0 0 1464 1528' preserveAspectRatio='none'>
			<use href={`${moonInk}#ink`} />
		</svg>
	)

	return (
		<svg className='moon' viewBox='-101 -101 202 202' role='img' aria-label='The face of the moon'>
			<defs>
				<clipPath id='moon-disc'>
					<circle r='99.5' />
				</clipPath>
				<clipPath id='moon-light'>
					<path d={getLitPath(shown)} />
				</clipPath>
			</defs>
			<g className='night' clipPath='url(#moon-disc)'>
				<circle r='100' />
				{face}
			</g>
			<g clipPath='url(#moon-disc)'>
				<g className='day' clipPath='url(#moon-light)'>
					<circle r='100' />
					{face}
				</g>
			</g>
			<circle className='limb' r='99.5' />
		</svg>
	)
}
