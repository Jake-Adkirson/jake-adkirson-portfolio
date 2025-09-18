import { Link } from 'react-router-dom';

const ReusableLink = ({ children, to, className }) => {
    return(
        <Link to={to} className={className}>
            {children}
        </Link>
    )
}

export default ReusableLink;