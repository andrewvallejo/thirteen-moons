import {useContext, useEffect} from 'react'
import {useNavigate} from 'react-router-dom'

import divider from '../assets/images/lavender-divider.png'
import {MoonCard} from '../components/MoonCard'
import {MoonLevels} from '../components/MoonLevels'
import {MoonMsgBar} from '../components/MoonMsgBar'
import {fetchDeck} from '../api/api'
import {GameContext} from '../store/GameContext'
import {discardFour, drawHand, shuffleDeck} from '../utility/util'

export const GamePage = () => {
	const {state: {hand, level}, dispatch} = useContext(GameContext)
	const navigate = useNavigate()

	useEffect(
		() => {
			// React 18+ runs effects twice in development, so only the latest fetch deals a hand
			let ignore = false
			fetchDeck()
				.then((deck) => {
					if (ignore) return
					const shuffledDeck = shuffleDeck(deck)
					const hand = drawHand(shuffledDeck)
					dispatch({type: 'SET_HAND', hand})
					dispatch({type: 'SET_DECK', deck: discardFour(shuffledDeck, hand)})
					dispatch({type: 'SET_GAME', gameStarted: true})
				})
				.catch((error) => {
					console.log(error)
				})
			return () => {
				ignore = true
				dispatch({type: 'RESET_GAME'})
			}
		},
		[dispatch]
	)

	// The round only lives in state, so the URL follows it instead of adding history
	useEffect(
		() => {
			navigate(`/lunares/${level}`, {replace: true})
		},
		[level, navigate]
	)

	const quote = level > 13 ? 'Thirteen moons are yours, child' : 'Choose your destiny, child'

	const cards = hand.map((card) => <MoonCard key={card.id} card={card} />)

	return (
		<main className='game-page'>
			<header className='game-header'>
				<MoonMsgBar quote={quote} />
			</header>
			<section className='spread'>{cards}</section>
			<footer className='levels'>
				<img src={divider} alt='divider' className='divider' />
				<MoonLevels />
			</footer>
		</main>
	)
}
