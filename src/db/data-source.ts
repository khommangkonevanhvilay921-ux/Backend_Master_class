import { Post } from './../modules/post/entities/post.entities';
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../modules/user/entities/users.entity';
import { Comment } from '../modules/comment/entities/comment.entitis';
require('dotenv').config()
//import { User } from './entities/User';
//import { Post } from './entities/Post';
 
export const AppDataSource = new DataSource({
  type:     'mysql',
  host:     process.env.DB_HOST || 'localhost',
  port:     Number(process.env.DB_PORT || 3306),
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || 'password',
  database: process.env.DB_NAME || 'masterbackend_db',
  entities: [User, Post, Comment],
  synchronize: true,   // ⚠ dev only — ໃຊ້ migrations ໃນ production
  logging:     true,
});

 