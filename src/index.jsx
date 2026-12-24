import '@fontsource-variable/texturina/opsz.css'
import './styles/styles.scss'

import React, { useEffect, useReducer } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

import { Sky } from './components/Sky'
import { CollectionPage } from './pages/CollectionsPage'
import { CreationPage } from './pages/CreationPage'
import { ErrorPage } from './pages/ErrorPage'
import { GamePage } from './pages/GamePage'
import { HomePage } from './pages/HomePage'
import { GameContext } from './store/GameContext'
import { reducer } from './store/reducer'
import { loadGame, loadMadeCards, saveGame, saveMadeCards } from './utility/savedGame'

const initialState = {
	deck: [],
	hand: [],
	kept: [],
	madeCards: [],
	opened: '',
	attempt: '',
	level: 1
}

const loadState = (state) => {
	const game = loadGame()
	return { ...state, ...game, opened: game?.attempt || '', madeCards: loadMadeCards() }
}

const App = () => {
	const [state, dispatch] = useReducer(reducer, initialState, loadState)
	const { deck, hand, kept, attempt, level, madeCards } = state

	useEffect(
		() => {
			saveGame({ deck, hand, kept, attempt, level })
		},
		[deck, hand, kept, attempt, level]
	)

	useEffect(
		() => {
			saveMadeCards(madeCards)
		},
		[madeCards]
	)

	return (
		<Router>
			<React.StrictMode>
				<GameContext.Provider value={{ state, dispatch }}>
					<Sky>
						<Routes>
							<Route path='/lunares/' element={<GamePage />}>
								<Route path=':level' element={<GamePage />} />
							</Route>
							<Route path='/creation/' element={<CreationPage />} />
							<Route path='/' element={<HomePage />} />
							<Route path='/collection/' element={<CollectionPage />} />
							<Route path='*' element={<ErrorPage />} />
						</Routes>
					</Sky>
				</GameContext.Provider>
			</React.StrictMode>
		</Router>
	)
}

createRoot(document.getElementById('root')).render(<App />)
