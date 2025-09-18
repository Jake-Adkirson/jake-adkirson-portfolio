import ReusableButton from './ReusableButton';
import ReusableLink from './ReusableLink';

const NavBar = () => {
    return( 
    <div className="NavBar">
        <ReusableButton style={{backgroundColor:"white"}}>
        <ReusableLink to={"/home_page"}>Home</ReusableLink>
        </ReusableButton>
        <ReusableButton style={{backgroundColor:"white"}}>
            <ReusableLink to={"/resume_achievements"}>Resume and Achievements</ReusableLink>
        </ReusableButton>
        <ReusableButton style={{backgroundColor:"white"}}>
            <ReusableLink to={"/project_work"}>Project Work</ReusableLink>
        </ReusableButton>
    </div>
    );
}

export default NavBar;