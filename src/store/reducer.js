import { discardFour, drawHand } from '../utility/util'

export const reducer = (state, action) => {
	switch (action.type) {
		case 'DEAL': {
			const hand = drawHand(action.deck)
			return { ...state, hand, deck: discardFour(action.deck, hand) }
		}
		case 'OPEN_CARD':
			return { ...state, opened: action.id, attempt: '' }
		case 'ATTEMPT_CARD':
			return { ...state, attempt: state.opened }
		case 'KEEP_CARD': {
			const hand = drawHand(state.deck)
			return {
				...state,
				kept: [...state.kept, state.hand.find(({ id }) => id === state.attempt)],
				level: state.level + 1,
				hand,
				deck: discardFour(state.deck, hand),
				opened: '',
				attempt: ''
			}
		}
		case 'MAKE_CARD':
			return { ...state, madeCards: [...state.madeCards.filter(({ id }) => id !== action.card.id), action.card] }
		case 'REMOVE_MADE_CARD':
			return { ...state, madeCards: state.madeCards.filter(({ id }) => id !== action.id) }
		case 'RESET_GAME':
			return { ...state, deck: [], hand: [], kept: [], opened: '', attempt: '', level: 1 }
		default:
			return state
	}
}
