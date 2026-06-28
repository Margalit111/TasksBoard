import { useSelector } from "react-redux";

export const TasksAsDictionary = () => {
    const tasklist = useSelector(x => x.t.tasks);
    const currentUser = useSelector(x => x.u.cur);

    const myTasks = tasklist.filter(t => t.id == currentUser?.id);

    const tasksByDate = myTasks.reduce((acc, x) => {
        if (!acc[x.date]) {
            acc[x.date] = [];
        }
        acc[x.date].push(x);
        return acc;
    }, {});

    const sortedDates = Object.keys(tasksByDate).sort((a, b) => new Date(a) - new Date(b));

    return (
        <div className="page-container">
            <h2 style={{ 
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '42px',
                marginBottom: '40px',
                fontFamily: 'Arial, sans-serif',
                textAlign: 'center',
                fontWeight: '600'
            }}>📚 Tasks As Dictionary - {typeof currentUser === 'object' ? currentUser.name : currentUser}</h2>
            {sortedDates.length === 0 ? <p style={{ color: 'white', textAlign: 'center', fontSize: '20px' }}>No tasks found for you.</p> : 
                sortedDates.map(date => (
                    <div key={date} style={{ marginBottom: '30px', background: 'rgba(255,255,255,0.95)', padding: '25px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
                        <h3 style={{ 
                            background: 'linear-gradient(90deg, #61dafb, #4fc3f7)',
                            color: '#282c34',
                            padding: '18px',
                            borderRadius: '12px',
                            marginBottom: '20px',
                            fontSize: '24px',
                            fontWeight: '600'
                        }}>📅 {date}</h3>
                        {tasksByDate[date].map(task => (
                            <div key={task.code} style={{ 
                                padding: '18px 20px',
                                backgroundColor: task.color,
                                marginBottom: '12px',
                                borderRadius: '10px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                            }}>
                                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '20px', textShadow: '1px 1px 3px rgba(0,0,0,0.3)' }}>• {task.adj}</span>
                                <span style={{ color: 'rgba(255,255,255,0.9)', marginLeft: '15px', fontSize: '16px' }}>(kind: {task.kindCode})</span>
                            </div>
                        ))}
                        <p style={{ 
                            marginTop: '20px',
                            padding: '15px',
                            background: '#282c34',
                            color: '#61dafb',
                            borderRadius: '10px',
                            fontWeight: 'bold',
                            fontSize: '18px'
                        }}>Total tasks: {tasksByDate[date].length}</p>
                    </div>
                ))
            }
        </div>
    );
};