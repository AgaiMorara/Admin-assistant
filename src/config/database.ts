// Stage 2: Database Configuration
// File: src/config/database.ts
// Purpose: Learn how to connect to Supabase database

import { createClient } from '@supabase/supabase-js';

// Database configuration interface
// This defines what our database connection needs
interface DatabaseConfig {
  url: string;
  anonKey: string;
  connected: boolean;
  connectionTime?: string;
}

// Environment variables (these will come from .env file)
// In production, never hardcode these values!
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';

// Validate environment variables
// This ensures we have the required configuration before proceeding
function validateEnvironment(): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!supabaseUrl) {
    errors.push('SUPABASE_URL environment variable is required');
  }
  
  if (!supabaseAnonKey) {
    errors.push('SUPABASE_ANON_KEY environment variable is required');
  }
  
  if (supabaseUrl && !supabaseUrl.includes('supabase.co')) {
    errors.push('SUPABASE_URL must be a valid Supabase URL');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Create Supabase client
// This is our connection to the database
let supabase: any = null;
let config: DatabaseConfig = {
  url: supabaseUrl,
  anonKey: supabaseAnonKey ? '***' + supabaseAnonKey.slice(-4) : '', // Hide key for security
  connected: false
};

// Initialize database connection
export async function initializeDatabase(): Promise<DatabaseConfig> {
  console.log('🔌 Stage 2: Initializing database connection...');
  
  try {
    // Validate environment first
    const validation = validateEnvironment();
    if (!validation.isValid) {
      console.error('❌ Environment validation failed:');
      validation.errors.forEach(error => console.error(`   - ${error}`));
      
      config.connected = false;
      return config;
    }
    
    // Create Supabase client
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    
    // Test the connection by trying to query a system table
    console.log('🧪 Testing database connection...');
    const { data, error } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .limit(1);
    
    if (error) {
      console.error('❌ Database connection test failed:', error.message);
      config.connected = false;
    } else {
      console.log('✅ Database connection successful!');
      config.connected = true;
      config.connectionTime = new Date().toISOString();
    }
    
  } catch (error) {
    console.error('💥 Error initializing database:', error);
    config.connected = false;
  }
  
  return config;
}

// Get database client
// This function returns the Supabase client for use in other modules
export function getDatabase() {
  if (!supabase) {
    throw new Error('Database not initialized. Call initializeDatabase() first.');
  }
  
  if (!config.connected) {
    throw new Error('Database connection failed. Check your configuration.');
  }
  
  return supabase;
}

// Test database functionality
// This function helps verify our database is working correctly
export async function testDatabaseFunctionality(): Promise<{
  isWorking: boolean;
  tests: Array<{ name: string; passed: boolean; error?: string }>;
}> {
  const tests = [];
  let isWorking = true;
  
  try {
    const db = getDatabase();
    
    // Test 1: Check if we can query system information
    console.log('🧪 Test 1: Querying system information...');
    try {
      const { data, error } = await db
        .from('information_schema.tables')
        .select('table_name')
        .limit(5);
      
      tests.push({
        name: 'System Information Query',
        passed: !error && Array.isArray(data)
      });
      
      if (error) {
        tests[tests.length - 1].error = error.message;
      }
    } catch (error) {
      tests.push({
        name: 'System Information Query',
        passed: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
    
    // Test 2: Check if our custom tables exist (will fail in Stage 2, pass in later stages)
    console.log('🧪 Test 2: Checking for custom tables...');
    try {
      const { data, error } = await db
        .from('members')
        .select('count')
        .limit(1);
      
      tests.push({
        name: 'Custom Tables Check',
        passed: !error,
        error: error ? 'Tables not created yet (expected in Stage 2)' : undefined
      });
    } catch (error) {
      tests.push({
        name: 'Custom Tables Check',
        passed: false,
        error: 'Tables not created yet (expected in Stage 2)'
      });
    }
    
    // Test 3: Check database permissions
    console.log('🧪 Test 3: Checking database permissions...');
    try {
      // This will tell us if we have basic read permissions
      const { data, error } = await db
        .from('information_schema.schemata')
        .select('schema_name')
        .limit(1);
      
      tests.push({
        name: 'Database Permissions',
        passed: !error
      });
      
      if (error) {
        tests[tests.length - 1].error = error.message;
      }
    } catch (error) {
      tests.push({
        name: 'Database Permissions',
        passed: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
    
  } catch (error) {
    isWorking = false;
    tests.push({
      name: 'Database Initialization',
      passed: false,
      error: error instanceof Error ? error.message : 'Database not initialized'
    });
  }
  
  // Determine overall status
  const failedTests = tests.filter(test => !test.passed);
  if (failedTests.length > 0) {
    isWorking = false;
  }
  
  return { isWorking, tests };
}

// Get database configuration info (for debugging/monitoring)
export function getDatabaseConfig(): DatabaseConfig {
  return { ...config }; // Return a copy to prevent mutation
}

// Close database connection (cleanup)
export function closeDatabase(): void {
  console.log('🔌 Closing database connection...');
  supabase = null;
  config.connected = false;
  console.log('✅ Database connection closed');
}

// Helper function to check if database is ready
export function isDatabaseReady(): boolean {
  return supabase !== null && config.connected;
}

export default {
  initializeDatabase,
  getDatabase,
  testDatabaseFunctionality,
  getDatabaseConfig,
  closeDatabase,
  isDatabaseReady
};
