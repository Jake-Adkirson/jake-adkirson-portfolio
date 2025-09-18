import ProjectImage from '../assets/floating-most-woo.png'

const ProjectWork = () => {
    return(
        <div className="Project">
            <h1>Project Work</h1>
            <a href="https://github.com/Jake-Adkirson" target="_blank">Github</a>
            <a href="https://unit-1-final.netlify.app/welcome" target="_blank">Float With the Most</a>
            <p>Float With the Most is a single page React front-end application. I built this app with campers and floaters in mind. The goal is to create something that allows people to organize their camping events with significantly less headache. I will be creating the backend for this project later this year.</p>
            <br/>
            <img src={ProjectImage} alt="Image of Float With the Most" style={{ height: '600px', width: '800px' }}/>
        </div>
    );
}

export default ProjectWork;