import Header from './header/Header'
import styles from './Layout.module.css'
import Card from '../card/Card'
import useTariffs from '../../hooks/useTariffs'
import { TimerProvider } from '../../hooks/TimerContext.jsx'
import Button from '../button/Button.jsx'
import { useState } from 'react'

const Layout = () => {
	const { tariffs, loading, error } = useTariffs()
	const [isChecked, setIsChecked] = useState(false)

	// Функция для вычисления процента скидки
	const calculateDiscountPercent = tariff => {
		return Math.round((1 - tariff.price / tariff.full_price) * 100)
	}

	// Добавляем процент скидки к каждому тарифу
	const tariffsWithDiscount = tariffs.map(tariff => ({
		...tariff,
		discount: calculateDiscountPercent(tariff)
	}))

	// Сортировка тарифов по проценту скидки (по убыванию)
	const sortedTariffs = [...tariffsWithDiscount].sort((a, b) => {
		return b.discount - a.discount
	})

	return (
		<TimerProvider>
			<div>
				<Header />
				<section>
					<div className={styles.wrapper}>
						<p className='title font-bold text-white'>
							Выбери подходящий для себя <span>тариф</span>
						</p>
						<div className='content flex items-center'>
							<img src='man.png' alt='человек с голым торсом' />
							<div className={styles.content__info}>
								<div className='cards'>
									{loading && <div>Загрузка тарифов...</div>}
									{error && <div>Ошибка загрузки: {error}</div>}
									{!loading &&
										!error &&
										sortedTariffs.map((tariff, idx) => (
											<Card
												key={idx}
												tariff={tariff}
												percentDiscount={tariff.discount}
												isBest={idx === 0}
											/>
										))}
								</div>
								<div className={`${styles.recommendation} flex text-white`}>
									<svg
										width='4'
										height='18'
										viewBox='0 0 4 18'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										<path
											d='M0.877523 11.6437C0.886898 12.2578 1.38846 12.75 2.00252 12.75C2.61659 12.75 3.11815 12.2531 3.12752 11.6437L3.50252 1.5375C3.52596 1.15313 3.38534 0.778125 3.11346 0.4875C2.82284 0.178125 2.41971 0 2.00252 0C1.58534 0 1.18221 0.178125 0.891586 0.4875C0.619711 0.778125 0.479086 1.15313 0.502523 1.5375L0.877523 11.6437Z'
											fill='#FDB056'
										/>
										<path
											d='M2 18C2.82843 18 3.5 17.3284 3.5 16.5C3.5 15.6716 2.82843 15 2 15C1.17157 15 0.5 15.6716 0.5 16.5C0.5 17.3284 1.17157 18 2 18Z'
											fill='#FDB056'
										/>
									</svg>
									<div>
										Следуя плану{' '}
										<span className={styles.nobr}>на 3 месяца</span>{' '}
										<span className={styles.nobr}>и более,</span> люди получают{' '}
										<span className={styles.nobr}>в 2 раза</span> лучший
										результат, чем{' '}
										<span className={styles.nobr}>за 1 месяц</span>
									</div>
								</div>
								<div className={`${styles.checkbox}`}>
									<input
										type='checkbox'
										className={`${styles.checkbox_input}`}
										id='checkbox'
										checked={isChecked}
										onChange={e => setIsChecked(!isChecked)}
									/>
									<label className={`${styles.checkbox_label}`} for='checkbox'>
										Я согласен с <a href='#'>офертой рекуррентных платежей</a> и{' '}
										<a href='#'>Политикой конфиденциальности</a>
									</label>
								</div>
								<Button isDisabled={!isChecked}>Купить</Button>
								<p>
									Нажимая кнопку «Купить», Пользователь соглашается на разовое
									списание денежных средств для получения пожизненного доступа к
									приложению. Пользователь соглашается, что данные
									кредитной/дебетовой карты будут сохранены для осуществления
									покупок дополнительных услуг сервиса в случае желания
									пользователя.
								</p>
							</div>
						</div>
						<div className='guarantee'>
							<div>гарантия возврата 30 дней</div>
							<p>
								Мы уверены, что наш план сработает для тебя и ты увидишь видимые
								результаты уже через 4 недели! Мы даже готовы полностью вернуть
								твои деньги в течение 30 дней с момента покупки, если ты не
								получишь видимых результатов.
							</p>
						</div>
					</div>
				</section>
			</div>
		</TimerProvider>
	)
}

export default Layout
