export default function Layout(props) {

    const { children } = props

    const header = (
        <header>
            <h1 className="text-gradient">FitJourney30</h1>
            <p><strong>The 30 Days Simple Workouts Program</strong></p>
        </header>
    )
 const footer = (
        <footer>
            <p>Built by Sneha</p>
        </footer>
    )
   

    //https://www,YOUR_USERNAME.netlify.app

    return (
        <>
            {header}
            {children}
            {footer}
        </>
    )
}