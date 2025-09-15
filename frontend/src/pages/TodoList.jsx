import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'MEDIUM',
    dueDate: '',
    tag: 'WORK'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { token } = useAuth();

  // 获取任务列表
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/tasks');
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks. Please try again later.');
      console.error('Fetch tasks error:', err);
    } finally {
      setLoading(false);
    }
  };

  // 组件挂载时获取任务列表
  useEffect(() => {
    fetchTasks();
  }, [token]);

  // 处理表单输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // 重置表单
  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'MEDIUM',
      dueDate: '',
      tag: 'WORK'
    });
    setEditingTask(null);
    setShowAddForm(false);
  };

  // 处理添加/编辑任务提交
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      if (editingTask) {
        // 编辑任务
        await axios.put(`/api/tasks/${editingTask.id}`, formData);
      } else {
        // 添加新任务
        await axios.post('/api/tasks', formData);
      }
      
      // 重新获取任务列表
      await fetchTasks();
      // 重置表单
      resetForm();
    } catch (err) {
      setError(`Failed to ${editingTask ? 'update' : 'create'} task. Please try again later.`);
      console.error(`${editingTask ? 'Update' : 'Create'} task error:`, err);
    }
  };

  // 处理编辑任务
  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
      tag: task.tag
    });
    setShowAddForm(true);
  };

  // 处理删除任务
  const handleDelete = async (taskId) => {
    // 使用更明确的中文确认对话框
    const isConfirmed = window.confirm('确定要删除这个任务吗？此操作无法撤销。');
    if (isConfirmed) {
      try {
        await axios.delete(`/api/tasks/${taskId}`);
        // 重新获取任务列表
        await fetchTasks();
      } catch (err) {
        setError('删除任务失败，请稍后重试。');
        console.error('Delete task error:', err);
      }
    }
  };

  // 处理完成任务状态切换
  const handleToggleComplete = async (taskId, completed) => {
    try {
      // 将布尔值包装在对象中以确保正确的JSON序列化
      await axios.put(`/api/tasks/${taskId}/toggle`, { completed });
      // 重新获取任务列表
      await fetchTasks();
    } catch (err) {
      setError('更新任务状态失败，请稍后重试。');
      console.error('Update task status error:', err);
    }
  };

  // 格式化日期显示
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // 获取优先级样式类名
  const getPriorityClassName = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'priority-high';
      case 'MEDIUM':
        return 'priority-medium';
      case 'LOW':
        return 'priority-low';
      default:
        return '';
    }
  };

  // 获取标签显示名称
  const getTagDisplayName = (tag) => {
    switch (tag) {
      case 'WORK':
        return 'Work';
      case 'LIFE':
        return 'Life';
      case 'STUDY':
        return 'Study';
      default:
        return tag;
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h2 className="todo-title">My Tasks</h2>
        <button 
          className="add-button" 
          onClick={() => setShowAddForm(true)}
        >
          Add Task
        </button>
      </div>

      {error && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>
      )}

      {/* 任务表单模态框 */}
      {showAddForm && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <form className="task-form" onSubmit={handleSubmit}>
          <h3>{editingTask ? 'Edit Task' : 'Add New Task'}</h3>
          
          <div className="form-group">
            <label className="form-label" htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-input"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Task title"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              className="form-input"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Task description"
              rows="3"
            />
          </div>

          <div className="form-row">
            <div className="form-group-half">
              <label className="form-label" htmlFor="priority">Priority</label>
              <select
                id="priority"
                name="priority"
                className="form-select"
                value={formData.priority}
                onChange={handleInputChange}
              >
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>
            
            <div className="form-group-half">
              <label className="form-label" htmlFor="dueDate">Due Date</label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                className="form-input"
                value={formData.dueDate}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tag">Tag</label>
            <select
              id="tag"
              name="tag"
              className="form-select"
              value={formData.tag}
              onChange={handleInputChange}
            >
              <option value="WORK">Work</option>
              <option value="LIFE">Life</option>
              <option value="STUDY">Study</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit" className="auth-button" style={{ flex: 1 }}>
              {editingTask ? 'Update Task' : 'Add Task'}
            </button>
            <button type="button" className="action-button" onClick={resetForm} style={{ flex: 0.5, backgroundColor: '#9e9e9e' }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
          No tasks found. Add your first task!
        </div>
      ) : (
        <div className="task-list">
          {tasks.map(task => (
            <div key={task.id} className="task-card">
              <div className="task-header">
                <h3 className="task-title">{task.title}</h3>
                <div className="task-actions">
                  <button className="action-button edit-button" onClick={() => handleEdit(task)}>
                    Edit
                  </button>
                  <button className="action-button delete-button" onClick={() => handleDelete(task.id)}>
                    Delete
                  </button>
                </div>
              </div>
              
              {task.description && (
                <p style={{ marginBottom: '0.75rem', color: '#666' }}>{task.description}</p>
              )}
              
              <div className="task-meta">
                <span className={`task-priority ${getPriorityClassName(task.priority)}`}>
                  {task.priority}
                </span>
                <span className="task-tag">
                  {getTagDisplayName(task.tag)}
                </span>
                {task.dueDate && (
                  <span className="task-due-date">
                    Due: {formatDate(task.dueDate)}
                  </span>
                )}
              </div>
              
              <div className="task-completed">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={(e) => handleToggleComplete(task.id, e.target.checked)}
                />
                <label>
                  {task.completed ? 'Completed' : 'Mark as completed'}
                </label>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TodoList;