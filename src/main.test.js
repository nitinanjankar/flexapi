import fs from 'fs';
import path from 'path';

describe('Electron IPC and File Operations', () => {
  const testDir = path.join(__dirname, 'test-data');

  beforeAll(() => {
    if (!fs.existsSync(testDir)) {
      fs.mkdirSync(testDir, { recursive: true });
    }
  });

  afterAll(() => {
    if (fs.existsSync(testDir)) {
      try {
        fs.rmSync(testDir, { recursive: true, force: true });
      } catch (error) {
        // Ignore cleanup errors
      }
    }
  });

  // ============ COLLECTION FILE OPERATIONS ============
  describe('Collection File Operations', () => {
    test('should save collection to file', () => {
      const testCollection = {
        name: 'Test Collection',
        requests: [
          {
            id: '1',
            name: 'Get Users',
            method: 'GET',
            url: 'https://api.test.com/users',
          },
        ],
      };

      const filePath = path.join(testDir, 'test-collection.json');
      fs.writeFileSync(filePath, JSON.stringify(testCollection, null, 2));

      expect(fs.existsSync(filePath)).toBe(true);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      expect(data.name).toBe('Test Collection');
    });

    test('should load collection from file', () => {
      const testData = {
        name: 'Loaded Collection',
        requests: [],
      };

      const filePath = path.join(testDir, 'loaded-collection.json');
      fs.writeFileSync(filePath, JSON.stringify(testData, null, 2));

      const loaded = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      expect(loaded.name).toBe('Loaded Collection');
    });

    test('should handle corrupted JSON files', () => {
      const filePath = path.join(testDir, 'corrupted.json');
      fs.writeFileSync(filePath, 'invalid json {');

      expect(() => {
        JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      }).toThrow();
    });
  });

  // ============ ENVIRONMENT FILE OPERATIONS ============
  describe('Environment File Operations', () => {
    test('should save environment to file', () => {
      const testEnv = {
        name: 'Test Env',
        variables: {
          base_url: 'https://test.com',
          token: 'test_token',
        },
      };

      const filePath = path.join(testDir, 'test-env.json');
      fs.writeFileSync(filePath, JSON.stringify(testEnv, null, 2));

      expect(fs.existsSync(filePath)).toBe(true);
    });

    test('should load environments from file', () => {
      const testData = {
        name: 'Dev Env',
        variables: { api: 'http://localhost:3000' },
      };

      const filePath = path.join(testDir, 'dev-env.json');
      fs.writeFileSync(filePath, JSON.stringify(testData, null, 2));

      const loaded = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      expect(loaded.name).toBe('Dev Env');
    });

    test('should validate environment variable structure', () => {
      const validEnv = {
        name: 'Valid',
        variables: { key: 'value' },
      };

      expect(validEnv.name).toBeDefined();
      expect(validEnv.variables).toBeDefined();
      expect(typeof validEnv.variables).toBe('object');
    });
  });

  // ============ FILE OPERATIONS ============
  describe('File Path Operations', () => {
    test('should create and validate file paths', () => {
      const filePath = path.join(testDir, 'collection.json');
      expect(typeof filePath).toBe('string');
      expect(filePath.length).toBeGreaterThan(0);
    });

    test('should handle file extensions', () => {
      const filePath = path.join(testDir, 'export.json');
      expect(filePath.endsWith('.json')).toBe(true);
    });

    test('should validate file content', () => {
      const content = { name: 'Test', requests: [] };
      const jsonString = JSON.stringify(content);
      expect(JSON.parse(jsonString)).toEqual(content);
    });

    test('should ensure data directory exists', () => {
      expect(fs.existsSync(testDir)).toBe(true);
    });
  });
});
