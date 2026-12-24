import { useContext, useState } from 'react'

import { GameContext } from '../store/GameContext'
import { capitalize, sayInterval } from '../utility/talents'
import { talents } from '../utility/util'
import { MoonCard } from './MoonCard'
import { TalentMark } from './TalentMark'

const intervals = ['minutes', 'repetitions', 'counts', 'pages', 'chapters', 'articles', 'miles', 'reps of 10', 'ounces']

const initialCard = { talent: 'spirit', count: 7, terms: '', intervals: 'minutes' }

// The card is the form: you write on it, and the controls beside it change its ink, number and interval
export const CreationForm = ({ onCreate }) => {
	const { state: { madeCards } } = useContext(GameContext)
	const [card, setCard] = useState(initialCard)
	const id = card.talent[0] + card.count
	const replaced = madeCards.find((made) => made.id === id)

	const handleChange = (event) => {
		const { name, value } = event.target
		// "required" lets a line of spaces through
		if (name === 'terms') event.target.setCustomValidity(value && !value.trim() ? 'Write your terms first' : '')
		setCard({ ...card, [name]: name === 'count' ? Number(value) : value })
	}

	const handleSubmit = (event) => {
		event.preventDefault()
		onCreate({ ...card, id, terms: card.terms.trim() })
	}

	return (
		<form className='creation-form' onSubmit={handleSubmit}>
			<div className='card-section'>
				<MoonCard card={card} isFlipped>
					<textarea
						className='terms'
						name='terms'
						aria-label='Write your terms'
						placeholder='Write your terms here'
						maxLength='70'
						required
						value={card.terms}
						onChange={handleChange}
					/>
					<span className='amount'>
						<span className='count'>{card.count}</span>
						<span className='intervals'>{sayInterval(card)}</span>
					</span>
				</MoonCard>
			</div>
			<div className='controls'>
				<fieldset className='talents'>
					<legend>Talent</legend>
					{talents.map((talent) => (
						<label key={talent} className={talent}>
							<input type='radio' name='talent' value={talent} checked={card.talent === talent} onChange={handleChange} />
							<TalentMark talent={talent} />
							{capitalize(talent)}
						</label>
					))}
				</fieldset>
				<label className='choice'>
					<span>Number, 1 to 13</span>
					<input className='slider' name='count' type='range' min='1' max='13' value={card.count} onChange={handleChange} />
				</label>
				<label className='choice'>
					<span>Interval</span>
					<select name='intervals' value={card.intervals} onChange={handleChange}>
						{intervals.map((interval) => <option key={interval}>{interval}</option>)}
					</select>
				</label>
				<button className='button primary' type='submit'>Create this card</button>
				{replaced && <p className='replaces'>You already made a {capitalize(card.talent)} {card.count}. This one replaces it.</p>}
			</div>
		</form>
	)
}
