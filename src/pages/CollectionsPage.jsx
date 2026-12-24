import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'

import { MoonCard } from '../components/MoonCard'
import { MoonMsgBar } from '../components/MoonMsgBar'
import { GameContext } from '../store/GameContext'
import { countPoints, sayCard, sayMoons } from '../utility/talents'

const Cards = ({ cards, onRemove }) => {
	const [flipped, setFlipped] = useState('')

	return (
		<ul className='cards'>
			{cards.map((card) => (
				<li key={card.id}>
					<button aria-label={sayCard(card)} aria-pressed={flipped === card.id} onClick={() => setFlipped(flipped === card.id ? '' : card.id)}>
						<MoonCard card={card} isFlipped={flipped === card.id} />
					</button>
					{onRemove && <button className='remove' aria-label={`Remove ${sayCard(card)}`} onClick={() => onRemove(card.id)}>Remove</button>}
				</li>
			))}
		</ul>
	)
}

export const CollectionPage = () => {
	const { state: { kept, level, madeCards }, dispatch } = useContext(GameContext)
	const cards = kept.filter(Boolean)
	const isEmpty = !cards.length && !madeCards.length

	return (
		<main className='collection-page'>
			<MoonMsgBar quote={isEmpty ? 'Your hands are empty, child' : 'See what you have done, child'} />
			<section>
				<h2>This game</h2>
				{cards.length > 0 ? (
					<>
						<p>{sayMoons(level - 1)}, {countPoints(cards)} points. Turn a card over to read it.</p>
						<Cards cards={cards} />
					</>
				) : (
					<p>
						Each card you finish is kept here. <Link to={`/lunares/${level}`}>Go to your cards</Link>
					</p>
				)}
			</section>
			<section>
				<h2>Cards you made</h2>
				{madeCards.length > 0 ? (
					<>
						<p>Each one takes the place of the deck's card with the same talent and number, from your next game.</p>
						<Cards cards={madeCards} onRemove={(id) => dispatch({ type: 'REMOVE_MADE_CARD', id })} />
					</>
				) : (
					<p>
						You haven't made any yet. <Link to='/creation'>Create a moon card</Link>
					</p>
				)}
			</section>
		</main>
	)
}
