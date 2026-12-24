import axios from 'axios'
import { isDeck, tidyCard } from '../utility/util'

const url = 'https://moon-cards-api.vercel.app/cards'

export const fetchDeck = async () => {
	const response = await axios.get(url, { timeout: 10000 })
	// Thirteen rounds of four need all 52, so anything else counts as a failed load
	if (!isDeck(response.data)) throw new Error('The deck is not 52 different cards')
	return response.data.map(tidyCard)
}
