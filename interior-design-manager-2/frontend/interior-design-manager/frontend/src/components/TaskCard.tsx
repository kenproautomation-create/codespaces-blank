import React from 'react';

interface TaskCardProps {
    title: string;
    description: string;
    dueDate: string;
    status: 'pending' | 'in-progress' | 'completed';
}

const TaskCard: React.FC<TaskCardProps> = ({ title, description, dueDate, status }) => {
    return (
        <div className="task-card">
            <h3>{title}</h3>
            <p>{description}</p>
            <p>Due Date: {dueDate}</p>
            <p>Status: {status}</p>
        </div>
    );
};

export default TaskCard;