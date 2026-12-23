import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import React from 'react'

import { GameContext } from '../store/GameContext'
import { discardFour, drawHand, randomCover } from '../utility/util'

export const MoonCard = ({ card }) => {
	const { state: { creationCard, deck, gameStarted, level }, dispatch } = useContext(GameContext)
	const [isFlipped, setFlipped] = useState(!gameStarted)
	const [clicks, setClicks] = useState(0)

	const [nextClass, setNextClass] = useState('next hidden')
	const mooncard = card || creationCard

	const { id, talent, terms, count, intervals } = mooncard

	const navigate = useNavigate()

	const handleFlip = () => {
		// The creation preview can flip, but it never counts as a turn
		if (!card && isFlipped) return
		setClicks(clicks + 1)
		if (gameStarted && !isFlipped && clicks === 1) {
			setFlipped(true)
		}
		if (clicks === 2) {
			setNextClass('next')
			setClicks(clicks + 1)
		}
		if (clicks === 3) {
			setClicks(clicks + 1)
			const nextLevel = level + 1
			const nextHand = drawHand(deck)
			dispatch({ type: 'SET_LEVEL', level: nextLevel })
			dispatch({ type: 'SET_HAND', hand: nextHand })
			dispatch({ type: 'SET_DECK', deck: discardFour(deck, nextHand) })
			navigate(`/lunares/${nextLevel}`)
		}
	}

	return (
		<article className='card' key={id} id={id} onClick={handleFlip}>
			<div className={`card-container ${isFlipped && 'flipped'}`}>
				<div>
					<ul className='card-contents'>
						<li className='talent'>{talent}</li>
						<li className='count'>{count}</li>
						<li className='talent mirrored'>{talent}</li>
					</ul>
					<img className='card-image' alt='card' src={randomCover} />
				</div>
				<div className='back'>
					<ul className='card-contents'>
						<li className='talent'>{talent}</li>
						<li className='terms'>{terms} </li>
						<li className='count'>{count}</li>
						<li className={nextClass}>Attempt?</li>
						<li className='intervals'>{intervals}</li>
						<li className={`talent mirrored ${isFlipped && 'flipped'}`}>{talent}</li>
					</ul>
					<img className='card-image' alt='card' src={randomCover} />
				</div>
			</div>
		</article>
	)
}
