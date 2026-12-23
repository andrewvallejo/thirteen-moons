import axios from 'axios'

export const fetchDeck = async () => {
	let config = {
		method: 'get',
		url: 'https://moon-cards-api.vercel.app/cards',
		timeout: 10000,
		headers: {
			'Content-Type': 'application/json'
		}
	}
	const response = await axios(config)
	return response.data
}
