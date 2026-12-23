import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { MoonMsgBar } from '../components/MoonMsgBar'
import { GameContext } from '../store/GameContext'

export const HomePage = () => {
	const { state: { hand, level }, dispatch } = useContext(GameContext)
	const isFinished = level > 13
	const hasGame = hand.length > 0 || isFinished
	const quote = 'Choose your destiny, child'
	return (
		<main className='home-page'>
			<header className='home-header'>
				<MoonMsgBar quote={quote} />
			</header>
			<section className='main-section'>
				{hasGame && (
					<Link className='continue-game button' to={`/lunares/${level}`}>
						{isFinished ? 'View finished game' : 'Continue game'}
					</Link>
				)}
				<Link className='view-game button' to='/lunares/1' onClick={() => dispatch({ type: 'RESET_GAME' })}>
					{hasGame ? 'Begin a new game' : 'Begin Game'}
				</Link>
				<Link className='view-home button' to='/creation'>
					Create a moon card
				</Link>
				<Link className='view-collection button' to='/collection'>
					See your collection
				</Link>`
			</section>
		</main>
	)
}
