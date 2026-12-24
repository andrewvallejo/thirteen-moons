const radius = 100
const gap = 4.6
const reach = 40

// The lit part of the moon as an SVG path: a phase from 0 (new) to 1 (full), lit from the right like a waxing moon.
// Its edge breaks into dots that shrink into the dark, the way the moon's own face is drawn
export const getLitPath = (light) => {
	if (light <= 0) return 'M0 0'
	if (light >= 1) return `M-${radius} -${radius}H${radius}V${radius}H-${radius}Z`

	const edge = Math.cos(Math.PI * light)
	const bulge = Math.abs(edge) * radius
	let path = `M0 -${radius}A${radius} ${radius} 0 0 1 0 ${radius}A${bulge} ${radius} 0 0 ${edge > 0 ? 0 : 1} 0 -${radius}Z`

	let row = 0
	for (let y = -radius; y <= radius; y += gap * 0.87) {
		row++
		const edgeX = edge * Math.sqrt(Math.max(0, radius ** 2 - y ** 2))
		const offset = row % 2 ? gap / 2 : 0
		for (let x = Math.floor((edgeX - reach) / gap) * gap + offset; x < edgeX + gap; x += gap) {
			const size = 2.9 * (1 - (edgeX - x) / reach) ** 1.5
			if (size > 0.35) {
				path += `M${(x - size).toFixed(1)} ${y.toFixed(1)}a${size.toFixed(2)} ${size.toFixed(2)} 0 1 1 ${(2 * size).toFixed(2)} 0a${size.toFixed(2)} ${size.toFixed(2)} 0 1 1 ${(-2 * size).toFixed(2)} 0`
			}
		}
	}
	return path
}
