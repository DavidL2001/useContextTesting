import ThemeButton from './ThemeButton'
import { useTheme } from './ThemeContext'

function Navbar() {
    const { themeName, theme, toggleTheme } = useTheme();

    return (
        <nav
            style={{
                backgroundColor: theme.background,
                color: theme.color,
                padding: '1rem',
            }}
        >


        <p>current theme: {themeName}</p>
        <button onClick={toggleTheme}>
            next theme
        </button>
        </nav>
    );
}

export default Navbar;
