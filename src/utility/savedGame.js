const key = 'thirteen-moons'

const isCards = (cards) => Array.isArray(cards) && cards.every((card) => card?.id)

// Level 14 is a finished game
const isLevel = (level) => Number.isInteger(level) && level >= 1 && level <= 14

export const loadGame = () => {
	try {
		const { deck, hand, level } = JSON.parse(localStorage.getItem(key)) || {}
		if (isCards(deck) && isCards(hand) && isLevel(level)) return { deck, hand, level }
	} catch (error) {
		console.log(error)
	}
}

export const saveGame = (game) => {
	try {
		localStorage.setItem(key, JSON.stringify(game))
	} catch (error) {
		console.log(error)
	}
}
