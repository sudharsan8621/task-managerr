import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
import { FiCheckCircle, FiClock, FiAlertCircle, FiList } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useTasks } from '../../hooks/useTasks';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, stats, loading, fetchTasks, fetchStats, createTask, updateTask, deleteTask } = useTasks();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [fetchTasks, fetchStats]);

  const getStatValue = (statArray, key) => {
    if (!statArray) return 0;
    const stat = statArray.find(s => s._id === key);
    return stat ? stat.count : 0;
  };

  const recentTasks = tasks.slice(0, 5);

  const statCards = [
    {
      title: 'Total Tasks',
      value: stats?.total || 0,
      icon: <FiList size={24} />,
      bgColor: '#ede9fe',
      color: '#7c3aed'
    },
    {
      title: 'Completed',
      value: getStatValue(stats?.byStatus, 'completed'),
      icon: <FiCheckCircle size={24} />,
      bgColor: '#d1fae5',
      color: '#059669'
    },
    {
      title: 'In Progress',
      value: getStatValue(stats?.byStatus, 'in-progress'),
      icon: <FiClock size={24} />,
      bgColor: '#dbeafe',
      color: '#2563eb'
    },
    {
      title: 'Pending',
      value: getStatValue(stats?.byStatus, 'pending'),
      icon: <FiAlertCircle size={24} />,
      bgColor: '#fef3c7',
      color: '#d97706'
    }
  ];

  return (
    <div className="dashboard-wrapper">
      <Container>
        {/* Welcome Section */}
        <div className="mb-4">
          <h2 className="fw-bold mb-1">Welcome back, {user?.name?.split(' ')[0]}! 👋</h2>
          <p className="text-muted">Here's what's happening with your tasks today.</p>
        </div>

        {/* Stats Cards */}
        <Row className="mb-4">
          {statCards.map((stat, index) => (
            <Col md={3} sm={6} key={index} className="mb-3">
              <Card className="stat-card h-100" style={{ backgroundColor: stat.bgColor }}>
                <Card.Body className="d-flex flex-column align-items-center">
                  <div style={{ color: stat.color }} className="mb-2">
                    {stat.icon}
                  </div>
                  <h3 style={{ color: stat.color }}>{stat.value}</h3>
                  <p className="mb-0" style={{ color: stat.color }}>{stat.title}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row>
          {/* Recent Tasks */}
          <Col lg={8} className="mb-4">
            <Card>
              <Card.Header className="bg-white d-flex justify-content-between align-items-center py-3">
                <h5 className="mb-0 fw-bold">Recent Tasks</h5>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setShowForm(true)}
                >
                  + Add Task
                </button>
              </Card.Header>
              <Card.Body>
                {loading ? (
                  <div className="text-center py-4">
                    <Spinner animation="border" variant="primary" />
                  </div>
                ) : recentTasks.length > 0 ? (
                  recentTasks.map(task => (
                    <TaskItem
                      key={task._id}
                      task={task}
                      onUpdate={updateTask}
                      onDelete={deleteTask}
                    />
                  ))
                ) : (
                  <div className="text-center py-4 text-muted">
                    <FiList size={48} className="mb-3" />
                    <p>No tasks yet. Create your first task!</p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>

          {/* Quick Stats */}
          <Col lg={4}>
            <Card>
              <Card.Header className="bg-white py-3">
                <h5 className="mb-0 fw-bold">Priority Overview</h5>
              </Card.Header>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="d-flex align-items-center">
                    <span className="badge bg-danger me-2">High</span>
                    Priority
                  </span>
                  <strong>{getStatValue(stats?.byPriority, 'high')}</strong>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="d-flex align-items-center">
                    <span className="badge bg-warning me-2">Medium</span>
                    Priority
                  </span>
                  <strong>{getStatValue(stats?.byPriority, 'medium')}</strong>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="d-flex align-items-center">
                    <span className="badge bg-success me-2">Low</span>
                    Priority
                  </span>
                  <strong>{getStatValue(stats?.byPriority, 'low')}</strong>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Task Form Modal */}
        <TaskForm
          show={showForm}
          onHide={() => setShowForm(false)}
          onSubmit={async (data) => {
            await createTask(data);
            fetchStats();
          }}
        />
      </Container>
    </div>
  );
};

export default Dashboard;