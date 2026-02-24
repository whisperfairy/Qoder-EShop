import type { User, CreateUserDto, UpdateUserDto } from '../types';

// Mock database
let users: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

let nextId = 3;

export class UserService {
  /**
   * Get all users with pagination
   */
  static async getUsers(page = 1, pageSize = 10): Promise<{ users: User[]; total: number }> {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedUsers = users.slice(start, end);
    
    return {
      users: paginatedUsers,
      total: users.length,
    };
  }

  /**
   * Get user by ID
   */
  static async getUserById(id: string): Promise<User | null> {
    return users.find(user => user.id === id) || null;
  }

  /**
   * Create new user
   */
  static async createUser(data: CreateUserDto): Promise<User> {
    const newUser: User = {
      id: String(nextId++),
      name: data.name,
      email: data.email,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    return newUser;
  }

  /**
   * Update user
   */
  static async updateUser(id: string, data: UpdateUserDto): Promise<User | null> {
    const userIndex = users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      return null;
    }
    
    const updatedUser: User = {
      ...users[userIndex],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    
    users[userIndex] = updatedUser;
    return updatedUser;
  }

  /**
   * Delete user
   */
  static async deleteUser(id: string): Promise<boolean> {
    const initialLength = users.length;
    users = users.filter(user => user.id !== id);
    return users.length < initialLength;
  }
}
