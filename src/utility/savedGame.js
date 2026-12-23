const key = 'thirteen-moons'

export const loadGame = () => {
	try {
		return JSON.parse(localStorage.getItem(key))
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
