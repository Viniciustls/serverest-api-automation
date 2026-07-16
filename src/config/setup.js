require('dotenv').config({
  quiet: true,
});

jest.setTimeout(30000);

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});