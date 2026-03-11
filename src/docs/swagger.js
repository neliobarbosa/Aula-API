import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Gov Data API (BrasilAPI Proxy)',
      version: '1.0.0',
      description:
        'API pública criada em aula consumindo dados do governo/serviços públicos via BrasilAPI.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor Local',
      },
    ],
  },
  apis: ['./src/routes/*.js'],
};

export const swaggerSpec = swaggerJSDoc(options);
