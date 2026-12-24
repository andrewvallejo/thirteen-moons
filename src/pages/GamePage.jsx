import {useContext, useEffect, useRef, useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'

import {fetchDeck} from '../api/api'
import {MoonCard} from '../components/MoonCard'
import {MoonMsgBar} from '../components/MoonMsgBar'
import {StartGame} from '../components/StartGame'
import {GameContext} from '../store/GameContext'
import {flyToMoon} from '../utility/flyToMoon'
import {countPoints, sayCard, sayMoons} from '../utility/talents'
import {shuffleDeck, swapMadeCards} from '../utility/util'

const getQuote = ({level, opened, attempt}) => {
	if (level > 13) return 'Thirteen moons are yours, child'
	if (attempt) return 'Go, child. I will wait'
	if (opened) return 'Will you attempt it?'
	if (level === 1) return 'Choose your destiny, child'
	return `${sayMoons(level - 1)} ${level === 2 ? 'is' : 'are'} yours, child`
}

// The buttons beside a card go away with it, so keyboard focus goes back to the card first
const focusOpenedCard = () => document.querySelector('.seat.opened')?.focus()

export const GamePage = () => {
	const {state, dispatch} = useContext(GameContext)
	const {hand, kept, level, opened, attempt, madeCards} = state
	const [hasError, setError] = useState(false)
	const [tries, setTries] = useState(1)
	const attemptedAt = useRef(0)
	const madeCardsRef = useRef(madeCards)
	const spreadRef = useRef(null)
	const navigate = useNavigate()
	const isFinished = level > 13
	const needsDeal = !hand.length && !isFinished
	const openedCard = hand.find(({id}) => id === opened)

	useEffect(
		() => {
			if (!needsDeal) return
			// React 18+ runs effects twice in development, so only the latest fetch deals a hand
			let ignore = false
			fetchDeck()
				.then((deck) => {
					if (!ignore) dispatch({type: 'DEAL', deck: shuffleDeck(swapMadeCards(deck, madeCardsRef.current))})
				})
				.catch((error) => {
					console.log(error)
					if (!ignore) setError(true)
				})
			return () => {
				ignore = true
			}
		},
		[needsDeal, dispatch, tries]
	)

	// The saved game decides the round, so the URL follows it instead of adding history
	useEffect(
		() => {
			navigate(`/lunares/${level}`, {replace: true})
		},
		[level, navigate]
	)

	useEffect(
		() => {
			const handleKey = (event) => {
				if (event.key !== 'Escape' || !opened || attempt) return
				focusOpenedCard()
				dispatch({type: 'OPEN_CARD', id: ''})
			}
			window.addEventListener('keydown', handleKey)
			return () => window.removeEventListener('keydown', handleKey)
		},
		[opened, attempt, dispatch]
	)

	// The challenge is in the tab's title while you're away doing it
	useEffect(
		() => {
			document.title = attempt && openedCard ? sayCard(openedCard) : 'Thirteen Moons'
			return () => {
				document.title = 'Thirteen Moons'
			}
		},
		[attempt, openedCard]
	)

	const handleRetry = () => {
		setError(false)
		setTries(tries + 1)
	}

	const handleOpen = (id) => {
		if (attempt) return
		dispatch({type: 'OPEN_CARD', id: id === opened ? '' : id})
	}

	const handleClose = () => {
		focusOpenedCard()
		dispatch({type: 'OPEN_CARD', id: ''})
	}

	const handleAttempt = (event) => {
		attemptedAt.current = event.timeStamp
		dispatch({type: 'ATTEMPT_CARD'})
	}

	const handleDone = (event) => {
		// A double click on "Attempt this" can't also finish it
		if (event.timeStamp - attemptedAt.current < 500) return
		flyToMoon(document.querySelector('.seat.opened .card'), document.querySelector('.moon-level.current'))
		spreadRef.current.focus()
		dispatch({type: 'KEEP_CARD'})
	}

	const others = hand.filter(({id}) => id !== opened)
	const getPlace = (id) => {
		if (!opened) return ''
		return id === opened ? 'opened' : 'tucked'
	}

	return (
		<main className={`game-page ${attempt ? 'attempting' : ''}`}>
			<header className='game-header'>
				<MoonMsgBar quote={hasError ? 'The stars are not aligned, child' : getQuote(state)} />
			</header>
			<section className='spread' ref={spreadRef} tabIndex='-1' aria-busy={needsDeal && !hasError}>
				{hand.map((card, seat) => (
					<button
						key={card.id}
						className={`seat ${getPlace(card.id)}`}
						style={{'--seat': seat - 1.5, '--tuck': others.indexOf(card)}}
						aria-expanded={card.id === opened}
						aria-label={card.id === opened ? sayCard(card) : `${card.talent} ${card.count}`}
						disabled={Boolean(attempt) && card.id !== opened}
						onClick={() => handleOpen(card.id)}
					>
						<MoonCard card={card} isFlipped={card.id === opened} />
					</button>
				))}
				{openedCard && (
					<div className='choices'>
						{attempt ? (
							<>
								<button className='button primary' onClick={handleDone}>It is done</button>
								<button className='button' onClick={handleClose}>Choose another card</button>
							</>
						) : (
							<>
								<button className='button primary' onClick={handleAttempt}>Attempt this</button>
								<button className='button' onClick={handleClose}>Put it back</button>
							</>
						)}
					</div>
				)}
				{hasError && <button className='button primary retry' onClick={handleRetry}>Reload the cards</button>}
				{isFinished && (
					<>
						<ol className='kept-hand'>
							{kept.map((card, index) => card && (
								<li key={card.id} className='kept-seat' style={{'--seat': index - 6}}>
									<MoonCard card={card} />
								</li>
							))}
						</ol>
						<div className='tally'>
							{kept.some(Boolean) && <p>{countPoints(kept)} points. <Link to='/collection'>See what you did</Link></p>}
							<StartGame />
						</div>
					</>
				)}
			</section>
		</main>
	)
}
