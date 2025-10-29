const userRepository = require('../repositories/userRepository');

class UserController {
  async getAllUsers(req, res) {
    try {
      const users = await userRepository.findAll();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: 'Error loading users' });
    }
  }

  async getUserById(req, res) {
    try {
      const user = await userRepository.findById(req.params.id);
      if (!user) return res.status(404).json({ error: 'User not found' });
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: 'Error loading user' });
    }
  }

  async createUser(req, res) {
    try {
      const { login, password, name, profilePhoto, photoMimeType } = req.body;
      
      if (!login || !password || !name) {
        return res.status(400).json({ error: 'All fields required' });
      }

      // Check if login already exists
      const existingUser = await userRepository.findByLogin(login);
      if (existingUser) {
        return res.status(400).json({ error: 'Login exists' });
      }
      
      const user = await userRepository.create({ 
        login, password, name, profilePhoto, photoMimeType 
      });
      res.json(user);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({ error: 'Login exists' });
      }
      res.status(400).json({ error: 'Error creating user' });
    }
  }

  async updateUser(req, res) {
    try {
      const user = await userRepository.update(req.params.id, req.body);
      if (!user) return res.status(404).json({ error: 'User not found' });
      
      res.json(user);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({ error: 'Login exists' });
      }
      res.status(400).json({ error: 'Error updating user' });
    }
  }

  async deleteUser(req, res) {
    try {
      console.log('DELETE request for user ID:', req.params.id);
      
      const result = await userRepository.delete(req.params.id);
      if (!result) {
        console.log('User not found');
        return res.status(404).json({ error: 'User not found' });
      }
      
      console.log('User deleted successfully');
      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      console.error('Error deleting user:', error);
      res.status(500).json({ error: 'Error deleting user: ' + error.message });
    }
  }
}

module.exports = new UserController();