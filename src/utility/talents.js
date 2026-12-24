import celticGem from '../assets/covers/celtic-gem.webp'
import diamondGrasp from '../assets/covers/diamond-grasp.webp'
import emeraldGrasp from '../assets/covers/emerald-grasp.webp'
import eyeClasp from '../assets/covers/eye-clasp.webp'
import eyeFlower from '../assets/covers/eye-flower.webp'
import handGem from '../assets/covers/hand-gem-pandelum.webp'
import lunarFlower from '../assets/covers/lunar-flower.webp'
import moonPandelum from '../assets/covers/moon-pandelum.webp'
import saturnPandelum from '../assets/covers/saturn-pandelum.webp'
import shinyGem from '../assets/covers/shiny-gem.webp'
import sunLunarFlower from '../assets/covers/sun-lunar-flower.webp'

// Each talent has its own covers, so a card looks the same every time it is drawn
const covers = {
	mind: [eyeClasp, eyeFlower],
	spirit: [moonPandelum, lunarFlower, sunLunarFlower],
	wisdom: [celticGem, emeraldGrasp, shinyGem, diamondGrasp],
	vitality: [saturnPandelum, handGem]
}

export const talents = Object.keys(covers)

export const getCover = ({talent, count}) => {
	const talentCovers = covers[talent] || covers.spirit
	return talentCovers[(count || 0) % talentCovers.length]
}

export const capitalize = (text = '') => text.charAt(0).toUpperCase() + text.slice(1)

// "10 minutes", or "1 chapter" when there is only one
export const sayInterval = ({count, intervals = ''}) => (Number(count) === 1 ? intervals.replace(/s$/, '') : intervals)

export const sayCard = (card) => `${capitalize(card.terms)} ${card.count} ${sayInterval(card)}`

export const countPoints = (cards) => cards.reduce((points, card) => points + Number(card?.count || 0), 0)

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen']

export const sayMoons = (count) => `${words[count]} ${count === 1 ? 'moon' : 'moons'}`
