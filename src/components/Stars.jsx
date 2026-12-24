// The same stars every time: a small seeded generator instead of Math.random
const scatter = (count, seed) => {
	const next = () => {
		seed = (seed * 16807) % 2147483647
		return seed / 2147483647
	}
	return Array.from(Array(count), () => ({ x: next() * 1600, y: next() * 1000, size: next() }))
}

const dots = scatter(150, 13)
// No bright stars behind the words on the right
const sparks = scatter(30, 52).filter(({ x, y }) => x < 760 || y > 760)

// The four-point star from the card covers
const getSpark = ({ x, y, size }) => {
	const tall = 5 + size * 8
	const wide = tall * 0.55
	return `M${x} ${y - tall}Q${x} ${y} ${x + wide} ${y}Q${x} ${y} ${x} ${y + tall}Q${x} ${y} ${x - wide} ${y}Q${x} ${y} ${x} ${y - tall}`
}

export const Stars = () => (
	<svg className='stars' viewBox='0 0 1600 1000' preserveAspectRatio='xMidYMid slice' aria-hidden='true'>
		{dots.map(({ x, y, size }) => <circle key={x} cx={x} cy={y} r={0.5 + size * size * 1.3} />)}
		{sparks.map((spark) => <path key={spark.x} d={getSpark(spark)} />)}
	</svg>
)
