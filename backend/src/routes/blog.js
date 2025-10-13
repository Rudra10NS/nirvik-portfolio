import { Router } from 'express';
import { getAllBlogs, getBlogBySlug, createBlog, updateBlog, deleteBlog } from '../controllers/blogController.js';

const router = Router();

// Get all blogs
router.get('/', getAllBlogs);

// Get single blog by slug
router.get('/:slug', getBlogBySlug);

// Create new blog
router.post('/', createBlog);

// Update blog
router.put('/:slug', updateBlog);

// Delete blog
router.delete('/:slug', deleteBlog);

export default router;


