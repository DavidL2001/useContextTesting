import { useTheme } from './ThemeContext'

function Content() {
    const { theme } = useTheme();

    return (
        <div
            style={{
                margin: '2rem',
                padding: '3rem',
                borderRadius: '10px',
                backgroundColor: theme.background,
                color: theme.color,
                padding: '20px',
                border: "1px solid #ff0606"
            }}
        >

            <p>content box test.</p>
        </div>
    );
}

export default Content;
