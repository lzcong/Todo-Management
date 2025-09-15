import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

// 创建认证上下文
const AuthContext = createContext();

// 认证提供者组件
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // 从localStorage加载用户信息和token
  useEffect(() => {
    const loadUserFromStorage = () => {
      try {
        const storedUser = localStorage.getItem('todoUser');
        const storedToken = localStorage.getItem('todoToken');
        
        if (storedUser && storedToken) {
          setUser(JSON.parse(storedUser));
          setToken(storedToken);
          setIsAuthenticated(true);
          
          // 设置axios默认请求头
          axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
        }
      } catch (error) {
        console.error('Failed to load user from storage:', error);
        // 如果加载失败，清除存储的信息
        logout();
      } finally {
        setLoading(false);
      }
    };

    loadUserFromStorage();
  }, []);

  // 登录方法
  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/signin', { email, password });
      const { token, id, username, email: userEmail } = response.data;
      
      // 保存到状态和localStorage
      const userData = {
        id,
        username,
        email: userEmail
      };
      setUser(userData);
      setToken(token);
      setIsAuthenticated(true);
      
      localStorage.setItem('todoUser', JSON.stringify(userData));
      localStorage.setItem('todoToken', token);
      
      // 设置axios默认请求头
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      return { success: true };
    } catch (error) {
      console.error('Login failed:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  // 注册方法
  const register = async (username, email, password) => {
    try {
      const response = await axios.post('/api/auth/signup', { username, email, password });
      
      return { success: true };
    } catch (error) {
      console.error('Registration failed:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  // 注销方法
  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    
    // 清除localStorage
    localStorage.removeItem('todoUser');
    localStorage.removeItem('todoToken');
    
    // 移除axios默认请求头
    delete axios.defaults.headers.common['Authorization'];
  };

  // 检查token是否过期，实现自动刷新token的逻辑（模拟）
  const refreshToken = async () => {
    try {
      // 在实际应用中，这里会调用后端API刷新token
      // 由于是模拟环境，这里简单返回当前token
      return token;
    } catch (error) {
      console.error('Token refresh failed:', error);
      logout();
      return null;
    }
  };

  // 提供的上下文值
  const contextValue = {
    user,
    token,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    refreshToken
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// 自定义钩子，方便组件使用认证上下文
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};