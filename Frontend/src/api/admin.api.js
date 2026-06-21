import axios from './axios';

export const adminAPI = {
  // Dashboard stats
  getDashboardStats: async () => {
    const response = await axios.get('/admin/dashboard');
    return response.data;
  },

  // User management
  getAllUsers: async (params) => {
    const response = await axios.get('/admin/users', { params });
    return response.data;
  },

  getUserById: async (userId) => {
    const response = await axios.get(`/admin/users/${userId}`);
    return response.data;
  },

  updateUser: async (userId, userData) => {
    const response = await axios.put(`/admin/users/${userId}`, userData);
    return response.data;
  },

  deleteUser: async (userId) => {
    const response = await axios.delete(`/admin/users/${userId}`);
    return response.data;
  },

  toggleUserStatus: async (userId) => {
    const response = await axios.patch(`/admin/users/${userId}/toggle-status`);
    return response.data;
  },

  // Content management
  createGrammarTopic: async (topicData) => {
    const response = await axios.post('/admin/grammar/topics', topicData);
    return response.data;
  },

  updateGrammarTopic: async (topicId, topicData) => {
    const response = await axios.put(`/admin/grammar/topics/${topicId}`, topicData);
    return response.data;
  },

  deleteGrammarTopic: async (topicId) => {
    const response = await axios.delete(`/admin/grammar/topics/${topicId}`);
    return response.data;
  },

  // Vocabulary management
  createVocabularyWord: async (wordData) => {
    const response = await axios.post('/admin/vocabulary/words', wordData);
    return response.data;
  },

  bulkImportVocabulary: async (words) => {
    const response = await axios.post('/admin/vocabulary/bulk-import', { words });
    return response.data;
  },

  // Interview questions
  createInterviewQuestion: async (questionData) => {
    const response = await axios.post('/admin/interview/questions', questionData);
    return response.data;
  },

  bulkImportQuestions: async (questions) => {
    const response = await axios.post('/admin/interview/bulk-import', { questions });
    return response.data;
  },

  // Analytics
  getContentAnalytics: async () => {
    const response = await axios.get('/admin/analytics');
    return response.data;
  },
};