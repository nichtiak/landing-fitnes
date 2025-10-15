import { useState, useEffect } from 'react'
import styles from './Countdown-timer.module.css'
import { useTimer } from '../../hooks/TimerContext.jsx'

const CountdownTimer = ({ minutes = 0, seconds = 0 }) => {
	const { timerStopChange } = useTimer()
	const [over, setOver] = useState(false)
	const [time, setTime] = useState({ m: minutes, s: seconds })

	const totalSeconds = time.m * 60 + time.s

	const tick = () => {
		if (over) return

		if (time.m === 0 && time.s === 0) {
			setOver(true)
			timerStopChange() // Уведомляем о завершении таймера
		} else if (time.s === 0) {
			setTime({ m: time.m - 1, s: 59 })
		} else {
			setTime({ m: time.m, s: time.s - 1 })
		}
	}

	useEffect(() => {
		const timerID = setInterval(tick, 1000)
		return () => clearInterval(timerID)
	}, [time, over, timerStopChange])

	// Определяем состояние таймера для применения соответствующих стилей
	const getTimerState = () => {
		if (over) return styles.timer_expired // Таймер истек - белый цвет
		if (totalSeconds <= 30) return styles.timer_warning // Осталось 30 секунд или меньше - красный цвет с миганием
		return styles.timer_normal // Обычное состояние - желтый цвет
	}

	// Определяем цвет иконки в зависимости от состояния
	const getIconColor = () => {
		if (over) return '#FFFFFF' // Белый цвет когда таймер истек
		if (totalSeconds <= 30) return '#FF4E4E' // Красный цвет когда осталось 30 секунд или меньше
		return '#FFBB00' // Желтый цвет в обычном состоянии
	}

	const renderStarIcon = () => {
		const fillColor = getIconColor()

		return (
			<div className='flex items-center'>
				<svg
					width='13'
					height='12'
					viewBox='0 0 13 12'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
				>
					<path
						d='M5.83399 0.799865C6.06277 0.1816 6.93723 0.181601 7.16601 0.799866L8.27732 3.80312C8.34924 3.9975 8.5025 4.15076 8.69688 4.22268L11.7001 5.33399C12.3184 5.56277 12.3184 6.43723 11.7001 6.66601L8.69688 7.77732C8.5025 7.84924 8.34924 8.0025 8.27732 8.19688L7.16601 11.2001C6.93723 11.8184 6.06277 11.8184 5.83399 11.2001L4.72268 8.19688C4.65076 8.0025 4.4975 7.84924 4.30312 7.77732L1.29986 6.66601C0.6816 6.43723 0.681601 5.56277 1.29987 5.33399L4.30312 4.22268C4.4975 4.15076 4.65076 3.9975 4.72268 3.80312L5.83399 0.799865Z'
						fill={fillColor}
					/>
				</svg>
			</div>
		)
	}

	const timerState = getTimerState()

	return (
		<div className={`font-bold flex ${styles.timer} ${timerState}`}>
			{renderStarIcon()}
			<div>
				{`${time.m.toString().padStart(2, '0')}`} <span>:</span>{' '}
				{`${time.s.toString().padStart(2, '0')}`}
			</div>
			{renderStarIcon()}
		</div>
	)
}

export default CountdownTimer
