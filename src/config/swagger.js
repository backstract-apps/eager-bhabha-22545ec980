const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '',
      version: '1.0.0',
      description: 'Node.js backend made by Mayson',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 7070}${process.env.API_PREFIX || '/us-west-1-backstractelb-fceb3d-coll-1a31ba76aa554403afd94c7d9c81eebb/api'}`,
        description: 'Backend application server',
      },
    ],
    components: {
      schemas: {PutNotesRequest: {
          type: 'object',
          properties: { 
            
            id: { type: 'integer' }, 
            title: { type: 'string' }, 
            content: { type: 'string' }, 
            is_archived: { type: 'integer' }, 
            created_at: { type: 'string' }},
          required: []
        }, PostNotesRequest: {
          type: 'object',
          properties: { 
            
            title: { type: 'string' }, 
            content: { type: 'string' }, 
            is_archived: { type: 'integer' }, 
            created_at: { type: 'string' }},
          required: []
        }

        
      }
    }

  },
  apis: ['./src/routes/*.js'], // Path to the API files
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = { swaggerSpec };