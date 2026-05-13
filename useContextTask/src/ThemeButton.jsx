import { useTheme } from './ThemeContext'

function ThemeButton() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'} theme
        </button>
    );
}
export default ThemeButton;
