import { createContext, useContext, useState } from 'react'

export const TimerContext = createContext(null)

export const useTimer = () => {
	const context = useContext(TimerContext)

	if (!context) {
		throw new Error('useTimer должен использоваться в пределах TimerProvider')
	}
	return context
}

export const TimerProvider = ({ children }) => {
	const [timerStop, setTimerStop] = useState(false)

	const timerStopChange = () => {
		setTimerStop(true)
	}

	return (
		<TimerContext.Provider value={{ timerStop, timerStopChange }}>
			{children}
		</TimerContext.Provider>
	)
}
