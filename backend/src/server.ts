import app from './app';
import { ENV } from './config/env';
import prisma from './config/database';

const PORT = ENV.PORT;

const server = app.listen(PORT, async () => {
  console.log(`===============================================`);
  console.log(`🚀 KroRent Backend Server running on port ${PORT}`);
  console.log(`📍 Environment: ${ENV.NODE_ENV}`);
  console.log(`🌐 Base URL: http://localhost:${PORT}/api/v1`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
  console.log(`📖 Swagger API Docs: http://localhost:${PORT}/api-docs`);
  console.log(`📄 Swagger JSON Spec: http://localhost:${PORT}/api-docs.json`);
  console.log(`===============================================`);

  try {
    await prisma.$connect();
    console.log(`✅ PostgreSQL database connected successfully`);
  } catch (err) {
    console.error(`❌ Database connection failed:`, err);
  }
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Gracefully shutting down KroRent server...');
  server.close(async () => {
    await prisma.$disconnect();
    console.log('✅ PostgreSQL disconnected. Process exited.');
    process.exit(0);
  });
});
