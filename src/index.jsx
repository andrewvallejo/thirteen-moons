import './styles/styles.scss'

import React, { useEffect, useReducer } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

import { CollectionPage } from './pages/CollectionsPage'
import { CreationPage } from './pages/CreationPage'
import { GamePage } from './pages/GamePage'
import { HomePage } from './pages/HomePage'
import { GameContext } from './store/GameContext'
import { reducer } from './store/reducer'
import { loadGame, saveGame } from './utility/savedGame'

const initialState = {
	creationCard: [],
	deck: [],
	hand: [],
	quote: '',
	level: 1
}

const App = () => {
	const [state, dispatch] = useReducer(reducer, initialState, (state) => ({ ...state, ...loadGame() }))
	const { deck, hand, level } = state

	useEffect(
		() => {
			saveGame({ deck, hand, level })
		},
		[deck, hand, level]
	)

	return (
		<Router>
			<React.StrictMode>
				<GameContext.Provider value={{ state, dispatch }}>
					<Routes>
						<Route path='/lunares/' element={<GamePage />}>
							<Route path=':level' element={<GamePage />} />
						</Route>
						<Route path='/creation/' element={<CreationPage />} />
						<Route exact path='/' element={<HomePage />} />
						<Route exact path='/collection/' element={<CollectionPage />} />
					</Routes>
				</GameContext.Provider>{' '}
			</React.StrictMode>
		</Router>
	)
}

createRoot(document.getElementById('root')).render(<App />)
