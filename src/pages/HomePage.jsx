import { useContext } from 'react'
import { Link } from 'react-router-dom'

import { MoonMsgBar } from '../components/MoonMsgBar'
import { StartGame } from '../components/StartGame'
import { GameContext } from '../store/GameContext'

export const HomePage = () => {
	const { state: { hand, level, attempt } } = useContext(GameContext)
	const isFinished = level > 13
	const hasGame = hand.length > 0 || isFinished

	const getQuote = () => {
		if (isFinished) return 'Thirteen moons are yours, child'
		if (attempt) return 'I am still waiting, child'
		return 'Choose your destiny, child'
	}

	return (
		<main className='home-page'>
			<h1>Thirteen Moons</h1>
			<MoonMsgBar quote={getQuote()} />
			<section className='main-section'>
				{hasGame && (
					<Link className='continue-game button primary' to={`/lunares/${level}`}>
						{isFinished ? 'View finished game' : `Continue round ${level}`}
					</Link>
				)}
				<StartGame />
				<Link className='view-creation button' to='/creation'>
					Create a moon card
				</Link>
				<Link className='view-collection button' to='/collection'>
					See your collection
				</Link>
			</section>
		</main>
	)
}
