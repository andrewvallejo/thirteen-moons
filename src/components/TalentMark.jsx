const marks = {
	mind: (
		<>
			<path d='M2 12C6 5.5 18 5.5 22 12C18 18.5 6 18.5 2 12Z' />
			<circle className='solid' cx='12' cy='12' r='3' />
		</>
	),
	spirit: (
		<>
			<circle className='solid' cx='12' cy='12' r='4' />
			<path d='M12 1.5V5M12 19V22.5M1.5 12H5M19 12H22.5M4.6 4.6L7 7M17 17L19.4 19.4M19.4 4.6L17 7M7 17L4.6 19.4' />
		</>
	),
	wisdom: (
		<>
			<path d='M7 3.5H17L21.5 9L12 21.5L2.5 9Z' />
			<path d='M2.5 9H21.5M8.5 9L12 21.5L15.5 9L12 3.5Z' />
		</>
	),
	vitality: (
		<>
			<path d='M12 2C19 8 19 16 12 22C5 16 5 8 12 2Z' />
			<path d='M12 7V22M12 13L15.6 9.6M12 17L8.4 13.6' />
		</>
	)
}

export const TalentMark = ({ talent }) => (
	<svg className='talent-mark' viewBox='0 0 24 24' aria-hidden='true'>
		{marks[talent]}
	</svg>
)
