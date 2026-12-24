// What the moon says. Each new line fades in, and screen readers hear it too
export const MoonMsgBar = ({ quote }) => (
	<blockquote className='message-bar' aria-live='polite'>
		<p className='dialog' key={quote}>{quote}</p>
	</blockquote>
)
