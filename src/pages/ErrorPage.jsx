import { Link } from 'react-router-dom'

import { MoonMsgBar } from '../components/MoonMsgBar'

export const ErrorPage = () => (
	<main className='error-page'>
		<MoonMsgBar quote='You have found yourself going the wrong way' />
		<Link className='button primary' to='/'>Return</Link>
	</main>
)
