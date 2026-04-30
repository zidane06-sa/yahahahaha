const UserService = require('../services/user.service');
const { AppError } = require('../middleware/errorHandler');
const redisClient = require('../database/redis');

class UserController {
  static async register(req, res, next) {
    try {
      const { name, username, email, phone, password } = req.body;
      const user = await UserService.register({ name, username, email, phone, password });
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        payload: user,
      });
    } catch (error) {
      next(error);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const { token, user } = await UserService.login(email, password);
      // Return only user data (no token) for /user/login
      res.status(200).json({
        success: true,
        message: 'Login successful',
        payload: user,
        token: token,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateProfile(req, res, next) {
    try {
      const { id, name, username, email, phone, password, balance } = req.body;
      const updatedUser = await UserService.updateProfile(id, { name, username, email, phone, password, balance });
      
      if (!updatedUser) {
        throw new AppError('User not found', 404);
      }

      const cacheKey = `user:${updatedUser.email}`;
      await redisClient.del(cacheKey);

      return res.status(200).json({
        success: true,
        message: 'User updated successfully & cache cleared',
        payload: updatedUser,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getTransactionHistory(req, res, next) {
    try {
      const userId = req.user.userId;
      const history = await UserService.getTransactionHistory(userId);
      res.status(200).json({
        success: true,
        message: 'Transaction history retrieved',
        payload: history,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getTotalSpent(req, res, next) {
    try {
      const userId = req.user.userId;
      const totalSpent = await UserService.getTotalSpent(userId);
      res.status(200).json({
        success: true,
        message: 'Total spent retrieved',
        payload: { total_spent: totalSpent },
      });
    } catch (error) {
      next(error);
    }
  }

  static async getUserbyEmail(req, res, next) {
    try {
      const { email } = req.params;
      const cacheKey = `user:${email}`;

      const cachedData = await redisClient.get(cacheKey);

      if (cachedData) {
        return res.status(200).json({
          success: true,
          message: 'Get user success (cache hit - Redis)',
          source: 'redis',
          payload: JSON.parse(cachedData),
        });
      }

      const user = await UserService.getUserByEmail(email);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      await redisClient.setEx(
        cacheKey,
        60,
        JSON.stringify(user)
      );

      return res.status(200).json({
        success: true,
        message: 'Get user success (cache miss - PostgreSQL)',
        source: 'postgres',
        payload: user,
      });

    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;