export const talents = ['mind', 'spirit', 'wisdom', 'vitality']

const isText = (text) => typeof text === 'string' && text.trim() !== ''

// Checks a card from outside the game: the API, or a save that may have been changed
export const isCard = (card) => {
	if (![card?.id, card?.terms, card?.talent].every(isText)) return false
	const intervals = card.intervals || card.Intervals || ''
	return talents.includes(card.talent.toLowerCase()) && Number.isInteger(card.count) && typeof intervals === 'string'
}

export const isDeck = (cards) => {
	return Array.isArray(cards) && cards.length === 52 && cards.every(isCard) && new Set(cards.map(({ id }) => id)).size === 52
}

// The API mixes "Mind" with "wisdom", and one card spells its key "Intervals"
export const tidyCard = ({ Intervals, ...card }) => ({
	...card,
	talent: card.talent.toLowerCase(),
	terms: card.terms.trim(),
	intervals: (card.intervals || Intervals || '').replace(/^[A-Z]/, (letter) => letter.toLowerCase())
})

export const shuffleDeck = (deck) => {
	const shuffledDeck = [...deck]
	for (let i = shuffledDeck.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		const temp = shuffledDeck[i]
		shuffledDeck[i] = shuffledDeck[j]
		shuffledDeck[j] = temp
	}
	return shuffledDeck
}

export const discardFour = (deck, cards) => {
	return deck.filter((card) => !cards.includes(card))
}

export const drawHand = (deck) => {
	const handCount = 4
	const hand = deck.slice(0, handCount)
	return hand
}

// A card you made takes the place of the deck's card with the same talent and number, so a deck is always 52
export const swapMadeCards = (deck, madeCards) => {
	return deck.map((card) => madeCards.find(({ id }) => id === card.id) || card)
}
