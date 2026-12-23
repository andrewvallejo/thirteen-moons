import React, { useContext } from 'react'

import moon from '../assets/images/moon.png'
import { GameContext } from '../store/GameContext'

export const Moon = ({ id }) => {
	const { state } = useContext(GameContext)
	const isActive = state.level > id

	return <img alt='moon' src={moon} key={'moon'} className={`moon ${!isActive && 'disabled'}`} />
}
