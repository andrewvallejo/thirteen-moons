const key = 'thirteen-moons'

// Every round uses four cards, so the level decides how many are left. A finished game is level 14 with none
const isValid = ({ deck, hand, level }) => {
	if (!Array.isArray(deck) || !Array.isArray(hand)) return false
	if (!Number.isInteger(level) || level < 1 || level > 14) return false
	const cardsLeft = (14 - level) * 4
	const ids = [...hand, ...deck].map((card) => card?.id)
	const isUnique = ids.every(Boolean) && new Set(ids).size === ids.length
	return isUnique && ids.length === cardsLeft && hand.length === Math.min(4, cardsLeft)
}

export const loadGame = () => {
	try {
		const { deck, hand, level } = JSON.parse(localStorage.getItem(key)) || {}
		if (isValid({ deck, hand, level })) return { deck, hand, level }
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
