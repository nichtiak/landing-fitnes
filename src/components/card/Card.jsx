import styles from './Card.module.css'
import { useTimer } from '../../hooks/TimerContext.jsx'
import CountUp from './CountUp'

const Card = ({ tariff, percentDiscount, isBest }) => {
	const { timerStop } = useTimer()

	return (
		<div className={`${styles.card} ${isBest ? styles.best : ''}`}>
			{/* {!timerStop && ( */}
			<div
				className={`${styles.sale} ${
					timerStop && styles.sale__off
				} flex justify-center items-center font-medium text-white`}
			>
				-{percentDiscount}%
			</div>
			{/* )} */}
			{/* {isBest ? ( */}
			<div className={styles.mobile_wrapper}>
				<div className={styles.wrapper_card}>
					<div className={`${styles.period} text-white font-medium`}>
						{tariff.period}
					</div>
					<div className={styles.prices}>
						<div className={`${styles.price}  font-semibold text-white`}>
							<CountUp
								from={tariff.price}
								to={tariff.full_price}
								startWhen={timerStop}
							></CountUp>{' '}
							₽
							<div
								className={`${styles.full_price} ${
									timerStop && styles.full_price_off
								} font-normal line-through`}
							>
								{tariff.full_price}₽
							</div>
						</div>
					</div>
				</div>
				{/* // ) : (
			// 	<>
			// 		<div className={`${styles.period} text-white font-medium`}>
			// 			{tariff.period}
			// 		</div>
			// 		<div className={`${styles.prices}`}>
			// 			<div className={`${styles.price}  font-semibold text-white`}>
			// 				{tariff.price} ₽
			// 				<div className={`${styles.full_price} font-normal line-through`}>
			// 					{tariff.full_price} ₽
			// 				</div>
			// 			</div>
			// 		</div>
			// 	</>
			// )} */}

				<div className={`${styles.text} font-normal text-white`}>
					{tariff.period === 'Навсегда' && !isBest
						? 'Всегда быть в форме'
						: tariff.text}
				</div>
			</div>
		</div>
	)
}

export default Card
