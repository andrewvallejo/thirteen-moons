import axios from 'axios'
import { tidyCard } from '../utility/util'

const url = 'https://moon-cards-api.vercel.app/cards'

export const fetchDeck = async () => {
	const response = await axios.get(url, { timeout: 10000 })
	return response.data.map(tidyCard)
}
