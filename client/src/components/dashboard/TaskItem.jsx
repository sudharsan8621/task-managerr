import React, { useState } from 'react';
import { Card, Badge, Dropdown, Form } from 'react-bootstrap';
import { FiMoreVertical, FiEdit2, FiTrash2, FiCalendar } from 'react-icons/fi';

const TaskItem = ({ task, onUpdate, onDelete, onEdit }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return '';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'completed': return 'badge-completed';
      case 'in-progress': return 'badge-in-progress';
      case 'pending': return 'badge-pending';
      default: return 'bg-secondary';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleStatusChange = async (newStatus) => {
    setIsUpdating(true);
    try {
      await onUpdate(task._id, { ...task, status: newStatus });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await onDelete(task._id);
    }
  };

  const formatStatus = (status) => {
    return status.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <Card className={`task-card ${getPriorityClass(task.priority)}`}>
      <Card.Body className="d-flex justify-content-between align-items-start">
        <div className="flex-grow-1">
          {/* Title with Checkbox */}
          <div className="d-flex align-items-center mb-2">
            <Form.Check
              type="checkbox"
              checked={task.status === 'completed'}
              onChange={() => handleStatusChange(
                task.status === 'completed' ? 'pending' : 'completed'
              )}
              disabled={isUpdating}
              className="me-3"
            />
            <h6 className={`mb-0 ${task.status === 'completed' ? 'text-decoration-line-through text-muted' : ''}`}>
              {task.title}
            </h6>
          </div>
          
          {/* Description */}
          {task.description && (
            <p className="text-muted small mb-2 ms-4">
              {task.description.length > 100 
                ? `${task.description.substring(0, 100)}...` 
                : task.description}
            </p>
          )}
          
          {/* Badges and Due Date */}
          <div className="d-flex align-items-center gap-2 ms-4 flex-wrap">
            <Badge className={getStatusBadgeClass(task.status)}>
              {formatStatus(task.status)}
            </Badge>
            <Badge bg={
              task.priority === 'high' ? 'danger' : 
              task.priority === 'medium' ? 'warning' : 'success'
            }>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </Badge>
            {task.dueDate && (
              <span className="text-muted small d-flex align-items-center">
                <FiCalendar className="me-1" size={12} />
                {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
        
        {/* Actions Dropdown */}
        <Dropdown align="end">
          <Dropdown.Toggle
            variant="light"
            size="sm"
            className="border-0 bg-transparent"
            id={`dropdown-${task._id}`}
          >
            <FiMoreVertical />
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item onClick={() => onEdit && onEdit(task)}>
              <FiEdit2 className="me-2" /> Edit
            </Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item onClick={handleDelete} className="text-danger">
              <FiTrash2 className="me-2" /> Delete
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Card.Body>
    </Card>
  );
};

export default TaskItem;