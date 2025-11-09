import React from 'react';
import { useParams } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';

const ProjectView: React.FC = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const { tasks, loading, error } = useTasks(projectId);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error loading tasks: {error.message}</div>;
    }

    return (
        <div>
            <h1>Project Details</h1>
            <h2>Tasks for Project ID: {projectId}</h2>
            <div>
                {tasks.map(task => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>
        </div>
    );
};

export default ProjectView;