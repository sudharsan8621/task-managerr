import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Form, InputGroup, Spinner, Button } from 'react-bootstrap';
import { FiSearch, FiPlus, FiFilter, FiList } from 'react-icons/fi';
import { useTasks } from '../../hooks/useTasks';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';

const TaskList = () => {
  const { tasks, loading, fetchTasks, createTask, updateTask, deleteTask } = useTasks();
  
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    priority: 'all',
    sortBy: 'createdAt',
    order: 'desc'
  });

  // Debounced search
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters(prev => ({ ...prev, search: searchTerm }));
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const filterParams = { ...filters };
    if (filterParams.status === 'all') delete filterParams.status;
    if (filterParams.priority === 'all') delete filterParams.priority;
    if (!filterParams.search) delete filterParams.search;
    
    fetchTasks(filterParams);
  }, [filters, fetchTasks]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleFormSubmit = async (data) => {
    if (editingTask) {
      await updateTask(editingTask._id, data);
    } else {
      await createTask(data);
    }
    setEditingTask(null);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="dashboard-wrapper">
      <Container>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0">My Tasks</h2>
          <Button variant="primary" onClick={() => setShowForm(true)}>
            <FiPlus className="me-2" /> Add Task
          </Button>
        </div>

        {/* Filters Card */}
        <Card className="mb-4">
          <Card.Body>
            <Row className="g-3">
              {/* Search */}
              <Col md={4}>
                <InputGroup>
                  <InputGroup.Text>
                    <FiSearch />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search tasks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Col>

              {/* Status Filter */}
              <Col md={2}>
                <Form.Select
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </Form.Select>
              </Col>

              {/* Priority Filter */}
              <Col md={2}>
                <Form.Select
                  value={filters.priority}
                  onChange={(e) => handleFilterChange('priority', e.target.value)}
                >
                  <option value="all">All Priority</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </Form.Select>
              </Col>

              {/* Sort By */}
              <Col md={2}>
                <Form.Select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                >
                  <option value="createdAt">Date Created</option>
                  <option value="dueDate">Due Date</option>
                  <option value="priority">Priority</option>
                  <option value="title">Title</option>
                </Form.Select>
              </Col>

              {/* Order */}
              <Col md={2}>
                <Form.Select
                  value={filters.order}
                  onChange={(e) => handleFilterChange('order', e.target.value)}
                >
                  <option value="desc">Newest First</option>
                  <option value="asc">Oldest First</option>
                </Form.Select>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Task List Card */}
        <Card>
          <Card.Body>
            {loading ? (
              // Loading State
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3 text-muted">Loading tasks...</p>
              </div>
            ) : tasks.length > 0 ? (
              // Tasks List
              <div className="task-list">
                {tasks.map(task => (
                  <TaskItem
                    key={task._id}
                    task={task}
                    onUpdate={updateTask}
                    onDelete={deleteTask}
                    onEdit={handleEdit}
                  />
                ))}
              </div>
            ) : (
              // Empty State
              <div className="text-center py-5">
                <div className="mb-3">
                  {filters.search || filters.status !== 'all' || filters.priority !== 'all' ? (
                    <FiFilter size={48} className="text-muted" />
                  ) : (
                    <FiList size={48} className="text-muted" />
                  )}
                </div>
                <h5 className="text-muted">No tasks found</h5>
                <p className="text-muted mb-3">
                  {filters.search || filters.status !== 'all' || filters.priority !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Create your first task to get started'}
                </p>
                {!filters.search && filters.status === 'all' && filters.priority === 'all' && (
                  <Button variant="primary" onClick={() => setShowForm(true)}>
                    <FiPlus className="me-2" /> Create Task
                  </Button>
                )}
              </div>
            )}
          </Card.Body>
        </Card>

        {/* Task Count */}
        {tasks.length > 0 && (
          <div className="text-muted text-center mt-3">
            Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          </div>
        )}

        {/* Task Form Modal */}
        <TaskForm
          show={showForm}
          onHide={handleFormClose}
          onSubmit={handleFormSubmit}
          task={editingTask}
        />
      </Container>
    </div>
  );
};

export default TaskList;