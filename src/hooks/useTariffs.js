import { useState, useEffect } from 'react'

const useTariffs = () => {
	const [tariffs, setTariffs] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState(null)

	useEffect(() => {
		const fetchTariffs = async () => {
			try {
				setLoading(true)
				const response = await fetch(
					'https://t-core.fit-hub.pro/Test/GetTariffs'
				)
				if (!response.ok) {
					throw new Error(`Ошибка HTTP: ${response.status}`)
				}
				const data = await response.json()
				setTariffs(data)
			} catch (err) {
				setError(err.message)
			} finally {
				setLoading(false)
			}
		}

		fetchTariffs()
	}, [])

	return { tariffs, loading, error }
}

export default useTariffs
