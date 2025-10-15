import CountdownTimer from '../../countdown-timer/Countdown-timer'
import './header.css'

const Header = () => {
	return (
		<div className='header flex flex-col justify-around items-center'>
			<div className='title font-semibold lg:text-2xl text-white text-center'>
				Успейте открыть пробную неделю
			</div>
			<div>
				<CountdownTimer minutes={0} seconds={35} />
			</div>
		</div>
	)
}

export default Header
