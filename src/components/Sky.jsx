import { useContext } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

import { GameContext } from '../store/GameContext'
import { Moon } from './Moon'
import { MoonLevels } from './MoonLevels'
import { Stars } from './Stars'

const getView = (pathname, opened) => {
	if (pathname === '/') return 'home'
	if (pathname.startsWith('/lunares')) return opened ? 'opened' : 'game'
	return 'aside'
}

// The sky stays put between pages, so the moon moves to her next place instead of loading again
export const Sky = ({ children }) => {
	const { state: { hand, level, opened } } = useContext(GameContext)
	const { pathname } = useLocation()
	const view = getView(pathname, opened)
	const hasGame = hand.length > 0 || level > 13 || view === 'game'

	return (
		<div className={`sky ${view}`}>
			<Stars />
			<div className='earth' />
			<div className='moon-place'>
				{/* She is full until a game begins, then each kept card lights a thirteenth of her */}
				<Moon light={hasGame ? (level - 1) / 13 : 1} />
				{hasGame && <MoonLevels />}
			</div>
			{view !== 'home' && (
				<nav className='sky-nav'>
					<NavLink to='/'>Home</NavLink>
					<NavLink to='/collection'>Collection</NavLink>
				</nav>
			)}
			{children}
		</div>
	)
}
