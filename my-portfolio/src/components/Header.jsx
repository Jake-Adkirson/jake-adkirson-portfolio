import me from '../assets/mememsdfe.jpg';
import NavBar from './NavBar';


const Header = () => {
    return(
            <header>
                <img src={me} alt="Picture of myself" style={{ height: '125px' }}/>
                <h1>Jake Adkirson's Portfolio</h1>
                <NavBar />
            </header>
        );
}
export default Header;