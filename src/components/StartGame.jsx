import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { GameContext } from '../store/GameContext'
import { sayMoons } from '../utility/talents'

// Starting over lets go of every moon you've kept, so it asks first
export const StartGame = () => {
	const { state: { hand, level }, dispatch } = useContext(GameContext)
	const [isAsking, setAsking] = useState(false)
	const navigate = useNavigate()
	const moons = level - 1
	const hasGame = hand.length > 0 || moons > 0

	const handleStart = () => {
		dispatch({ type: 'RESET_GAME' })
		navigate('/lunares/1')
	}

	if (isAsking) {
		return (
			<div className='start-game asking' role='group' aria-label='Start over'>
				<p>Let go of {sayMoons(moons).toLowerCase()} and begin again?</p>
				<button className='button' onClick={handleStart}>Let go</button>
				<button className='button' autoFocus onClick={() => setAsking(false)}>Keep {moons === 1 ? 'it' : 'them'}</button>
			</div>
		)
	}
	return (
		<div className='start-game'>
			<button className={`button ${hasGame ? '' : 'primary'}`} onClick={moons ? () => setAsking(true) : handleStart}>
				{hasGame ? 'Begin a new game' : 'Begin a game'}
			</button>
		</div>
	)
}
