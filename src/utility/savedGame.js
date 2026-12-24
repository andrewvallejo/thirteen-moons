import { tidyCard } from './util'

const key = 'thirteen-moons'
const madeCardsKey = 'thirteen-moons-cards'

const read = (key) => {
	try {
		return JSON.parse(localStorage.getItem(key))
	} catch (error) {
		console.log(error)
	}
}

const write = (key, value) => {
	try {
		localStorage.setItem(key, JSON.stringify(value))
	} catch (error) {
		console.log(error)
	}
}

// Every round uses four cards, so the level decides how many are left. A finished game is level 14 with none
const isValid = ({ deck, hand, level }) => {
	if (!Array.isArray(deck) || !Array.isArray(hand)) return false
	if (!Number.isInteger(level) || level < 1 || level > 14) return false
	const cardsLeft = (14 - level) * 4
	const ids = [...hand, ...deck].map((card) => card?.id)
	const isUnique = ids.every(Boolean) && new Set(ids).size === ids.length
	return isUnique && ids.length === cardsLeft && hand.length === Math.min(4, cardsLeft)
}

const isCard = (card) => Boolean(card?.id && card.talent && card.terms && card.count)

export const loadGame = () => {
	const { deck, hand, level, kept, attempt } = read(key) || {}
	if (!isValid({ deck, hand, level }) || ![...hand, ...deck].every(isCard)) return
	const moons = level - 1
	return {
		deck: deck.map(tidyCard),
		hand: hand.map(tidyCard),
		level,
		// Games saved before cards were kept still have their moons, just not the cards behind them
		kept: Array.isArray(kept) && kept.length === moons ? kept.map((card) => (isCard(card) ? tidyCard(card) : null)) : Array(moons).fill(null),
		attempt: hand.some(({ id }) => id === attempt) ? attempt : ''
	}
}

export const saveGame = (game) => write(key, game)

export const loadMadeCards = () => {
	const cards = read(madeCardsKey)
	return Array.isArray(cards) ? cards.filter(isCard) : []
}

export const saveMadeCards = (cards) => write(madeCardsKey, cards)
