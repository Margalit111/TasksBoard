import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

export const MainBar = () => {
    let currentUser = useSelector(x => x.u.cur);
    const location = useLocation();

    const getLinkStyle = (path) => {
        const isActive = location.pathname === `/${path}`;
        return {
            color: isActive ? 'white' : '#61dafb',
            textDecoration: 'none',
            padding: '10px 20px',
            background: isActive ? '#61dafb' : 'transparent',
            border: isActive ? 'none' : '2px solid #61dafb',
            borderRadius: '8px',
            fontWeight: 'bold',
            transition: 'all 0.3s'
        };
    };

    return (
        <nav style={{ 
            background: '#282c34',
            padding: '20px 40px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap'
        }}>
            {currentUser === "not connect" ? (
                <div style={{ display: 'flex', gap: '15px' }}>
                    <Link style={getLinkStyle('LogIn')} to={'LogIn'}>Log In</Link>
                    <Link style={getLinkStyle('SignIn')} to={'SignIn'}>Sign In</Link>
                </div>
            ) : (
                <>
                    <h1 style={{ 
                        color: '#61dafb',
                        margin: '0',
                        fontSize: '24px'
                    }}> 
                      Hello {typeof currentUser === 'object' ? currentUser.name : currentUser}
                    </h1>
                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <Link style={getLinkStyle('AddTask')} to={'AddTask'}>Add Task</Link> 
                        <Link style={getLinkStyle('TaskList')} to={'TaskList'}>Task List</Link>
                        <Link style={getLinkStyle('TasksAsDictionary')} to={'TasksAsDictionary'}>Tasks As Dictionary</Link> 
                    </div>
                </>
            )}
        </nav>
    );
}; 