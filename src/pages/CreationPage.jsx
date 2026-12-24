import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'

import { CreationForm } from '../components/CreationForm'
import { MoonMsgBar } from '../components/MoonMsgBar'
import { GameContext } from '../store/GameContext'
import { capitalize } from '../utility/talents'

export const CreationPage = () => {
	const { dispatch } = useContext(GameContext)
	const [made, setMade] = useState(null)

	const handleCreate = (card) => {
		dispatch({ type: 'MAKE_CARD', card })
		setMade(card)
	}

	return (
		<main className='creation-page'>
			<MoonMsgBar quote={made ? 'It is yours, child' : 'Write your own destiny, child'} />
			<CreationForm key={made ? JSON.stringify(made) : 'new'} onCreate={handleCreate} />
			<p className='made-note' role='status'>
				{made && (
					<>
						{`${capitalize(made.talent)} ${made.count} is in your collection. It takes the place of the deck's ${capitalize(made.talent)} ${made.count} from your next game. `}
						<Link to='/collection'>See your collection</Link>
					</>
				)}
			</p>
		</main>
	)
}
