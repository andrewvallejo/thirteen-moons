import { useContext } from 'react'

import { GameContext } from '../store/GameContext'
import { sayCard } from '../utility/talents'
import { TalentMark } from './TalentMark'

// Thirteen moons around her edge. A kept one shows the talent of the card that lit it, and tells you which on hover or focus
export const MoonLevels = () => {
	const { state: { kept, level } } = useContext(GameContext)

	const moons = Array.from(Array(13), (_, index) => {
		const round = index + 1
		const card = kept[index]
		const place = { '--moon-index': index }

		if (round >= level) {
			return (
				<li key={round} className={`moon-level ${round === level ? 'current' : ''}`} style={place}>
					<span className='moon-mark'>{round === level && <span>{round}</span>}</span>
				</li>
			)
		}
		return (
			<li key={round} className={`moon-level kept ${card?.talent || ''}`} style={place}>
				<button className='moon-mark' type='button' aria-label={card ? `Round ${round}: ${sayCard(card)}` : `Round ${round}`}>
					{card && <TalentMark talent={card.talent} />}
				</button>
				<span className='recall' aria-hidden='true'>{card ? sayCard(card) : `Round ${round}`}</span>
			</li>
		)
	})

	return <ol className='moon-levels' aria-label={`${level - 1} of 13 moons kept`}>{moons}</ol>
}
