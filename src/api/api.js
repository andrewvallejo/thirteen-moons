const axios = require('axios')

export const fetchDeck = async () => {
	let config = {
		method: 'get',
		url: 'https://moon-cards-api.vercel.app/cards',
		headers: {
			'Content-Type': 'application/json'
		}
	}
	const response = await axios(config)
	return response.data
}
