import { capitalize, getCover, sayInterval } from '../utility/talents'
import { TalentMark } from './TalentMark'

const CardIndex = ({ card }) => (
	<span className='card-index'>
		<span className='count'>{card.count}</span>
		<TalentMark talent={card.talent} />
	</span>
)

// The cover shows the talent and number, the back shows the challenge. Children replace the challenge while a card is being made
export const MoonCard = ({ card, isFlipped, children }) => {
	const cover = { '--cover': `url(${getCover(card)})` }

	return (
		<span className={`card ${card.talent} ${isFlipped ? 'flipped' : ''}`} style={cover}>
			<span className='card-container'>
				<span className='front' aria-hidden={isFlipped}>
					<span className='card-image' />
					<CardIndex card={card} />
					<span className='talent'>{capitalize(card.talent)}</span>
					<CardIndex card={card} />
				</span>
				<span className='back' aria-hidden={!isFlipped}>
					<span className='card-image' />
					{children || (
						<>
							<span className='terms'>{capitalize(card.terms)}</span>
							<span className='amount'>
								<span className='count'>{card.count}</span>
								<span className='intervals'>{sayInterval(card)}</span>
							</span>
						</>
					)}
				</span>
			</span>
		</span>
	)
}
