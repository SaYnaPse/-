const User = require('../models/User');

class UserRepository {
  async findAll() {
    return await User.findAll({ order: [['id', 'ASC']] });
  }

  async findById(id) {
    return await User.findByPk(id);
  }

  async create(userData) {
    return await User.create(userData);
  }

  async update(id, updateData) {
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.update(updateData);
  }

  async delete(id) {
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.destroy();
  }

  async findByLogin(login) {
    return await User.findOne({ where: { login } });
  }
}

module.exports = new UserRepository();