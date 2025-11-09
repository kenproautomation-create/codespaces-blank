import React from 'react';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';

const Dashboard: React.FC = () => {
    const { tasks, loading, error } = useTasks();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error loading tasks: {error.message}</div>;
    }

    return (
        <div>
            <h1>Dashboard</h1>
            <div>
                {tasks.map(task => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
        </div>
    );
};

export default Dashboard;