module.exports = {
  // Production environment settings
  production: {
    buildCommand: 'npm run build',
    outputDirectory: '.next',
    installCommand: 'npm ci --only=production',
    environment: {
      NODE_ENV: 'production',
      SKIP_MONGODB_CONNECTION: 'true'
    }
  },
  
  // Development environment settings
  development: {
    buildCommand: 'npm run build:next',
    outputDirectory: '.next',
    installCommand: 'npm install',
    environment: {
      NODE_ENV: 'development'
    }
  },
  
  // Common settings
  common: {
    framework: 'nextjs',
    regions: ['iad1'],
    functions: {
      'app/api/**/*.js': {
        maxDuration: 30
      }
    }
  }
};
