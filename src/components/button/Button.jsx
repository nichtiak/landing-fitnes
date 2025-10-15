import styles from './Button.module.css'

const Button = ({ children, isDisabled }) => {
	return (
		<button
			disabled={isDisabled ? true : false}
			className={`${styles.button} flex justify-center items-center`}
		>
			{children}
		</button>
	)
}

export default Button
