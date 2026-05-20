const swaggerUi = require('swagger-ui-express');

const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Task Management REST API',
    version: '1.0.0',
    description: 'A professional, production-style Express.js REST API with JWT authentication, role-based access control (RBAC), and express-validator checking.',
  },
  servers: [
    {
      url: 'http://localhost:5000',
      description: 'Development Server',
    },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: "Enter your JWT token in the format: Bearer <token>",
      },
    },
    schemas: {
      UserRegister: {
        type: 'object',
        required: ['name', 'email', 'password'],
        properties: {
          name: { type: 'string', example: 'John Doe' },
          email: { type: 'string', format: 'email', example: 'john@example.com' },
          password: { type: 'string', format: 'password', example: 'password123', minLength: 6 },
          role: { type: 'string', enum: ['user', 'admin'], example: 'user' },
        },
      },
      UserLogin: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'john@example.com' },
          password: { type: 'string', format: 'password', example: 'password123' },
        },
      },
      Task: {
        type: 'object',
        required: ['title', 'description'],
        properties: {
          title: { type: 'string', example: 'Complete Assignment' },
          description: { type: 'string', example: 'Build and deploy backend API' },
          status: { type: 'string', enum: ['pending', 'in-progress', 'completed'], example: 'pending' },
        },
      },
      AuthResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
          user: {
            type: 'object',
            properties: {
              id: { type: 'string', example: '664b3ef8b9c43d2c18d8e5a6' },
              name: { type: 'string', example: 'John Doe' },
              email: { type: 'string', example: 'john@example.com' },
              role: { type: 'string', example: 'user' },
            },
          },
        },
      },
      TaskResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          task: {
            type: 'object',
            properties: {
              id: { type: 'string', example: '664b3f8db9c43d2c18d8e5b4' },
              title: { type: 'string', example: 'Complete Assignment' },
              description: { type: 'string', example: 'Build and deploy backend API' },
              status: { type: 'string', example: 'pending' },
              createdBy: { type: 'string', example: '664b3ef8b9c43d2c18d8e5a6' },
              createdAt: { type: 'string', format: 'date-time', example: '2026-05-20T14:10:00.000Z' },
              updatedAt: { type: 'string', format: 'date-time', example: '2026-05-20T14:10:00.000Z' },
            },
          },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          error: { type: 'string', example: 'Invalid credentials or resource not found' },
        },
      },
    },
  },
  paths: {
    '/api/auth/register': {
      post: {
        summary: 'Register a new user',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserRegister' },
            },
          },
        },
        responses: {
          201: {
            description: 'User registered successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthResponse' },
              },
            },
          },
          400: {
            description: 'Validation failed or duplicate email',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
    '/api/auth/login': {
      post: {
        summary: 'Log in an existing user',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserLogin' },
            },
          },
        },
        responses: {
          200: {
            description: 'Logged in successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthResponse' },
              },
            },
          },
          401: {
            description: 'Invalid credentials',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
    '/api/auth/me': {
      get: {
        summary: 'Get current user profile',
        tags: ['Authentication'],
        security: [{ BearerAuth: [] }],
        responses: {
          200: {
            description: 'Profile loaded successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    user: {
                      type: 'object',
                      properties: {
                        id: { type: 'string', example: '664b3ef8b9c43d2c18d8e5a6' },
                        name: { type: 'string', example: 'John Doe' },
                        email: { type: 'string', example: 'john@example.com' },
                        role: { type: 'string', example: 'user' },
                      },
                    },
                  },
                },
              },
            },
          },
          401: {
            description: 'Not authorized',
          },
        },
      },
    },
    '/api/tasks': {
      get: {
        summary: 'Get all tasks',
        description: 'Standard users get their own tasks. Admins get all tasks in the system (with author details populated).',
        tags: ['Tasks'],
        security: [{ BearerAuth: [] }],
        responses: {
          200: {
            description: 'List of tasks loaded successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    count: { type: 'integer', example: 1 },
                    tasks: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/TaskResponse' },
                    },
                  },
                },
              },
            },
          },
          401: {
            description: 'Not authorized',
          },
        },
      },
      post: {
        summary: 'Create a new task',
        tags: ['Tasks'],
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Task' },
            },
          },
        },
        responses: {
          201: {
            description: 'Task created successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/TaskResponse' },
              },
            },
          },
          400: {
            description: 'Validation error',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          401: {
            description: 'Not authorized',
          },
        },
      },
    },
    '/api/tasks/{id}': {
      get: {
        summary: 'Get a single task by ID',
        tags: ['Tasks'],
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Task MongoDB ID',
          },
        ],
        responses: {
          200: {
            description: 'Task details loaded successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/TaskResponse' },
              },
            },
          },
          403: {
            description: 'Unauthorized to view this task',
          },
          404: {
            description: 'Task not found',
          },
        },
      },
      put: {
        summary: 'Update an existing task',
        tags: ['Tasks'],
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Task MongoDB ID',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  title: { type: 'string', example: 'Updated Title' },
                  description: { type: 'string', example: 'Updated description' },
                  status: { type: 'string', enum: ['pending', 'in-progress', 'completed'], example: 'completed' },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: 'Task updated successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/TaskResponse' },
              },
            },
          },
          403: {
            description: 'Unauthorized to update this task',
          },
          404: {
            description: 'Task not found',
          },
        },
      },
      delete: {
        summary: 'Delete a task by ID',
        description: 'Standard users can only delete their own tasks. Admins can delete any user\'s task.',
        tags: ['Tasks'],
        security: [{ BearerAuth: [] }],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Task MongoDB ID',
          },
        ],
        responses: {
          200: {
            description: 'Task deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    message: { type: 'string', example: 'Task successfully removed' },
                  },
                },
              },
            },
          },
          403: {
            description: 'Unauthorized to delete this task',
          },
          404: {
            description: 'Task not found',
          },
        },
      },
    },
  },
};

const serveSwagger = swaggerUi.serve;
const setupSwagger = swaggerUi.setup(swaggerSpec);

module.exports = {
  serveSwagger,
  setupSwagger,
};
