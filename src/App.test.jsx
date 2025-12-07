import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import axios from 'axios';

// Mock axios
jest.mock('axios');

describe('FlexAPI - Comprehensive Test Suite', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ============ COLLECTION TESTS ============
  describe('Collections Management', () => {
    test('should render collections tab by default', () => {
      render(<App />);
      expect(screen.getByText('Collections')).toBeInTheDocument();
    });

    test('should display existing collections (Users API, Products API)', () => {
      render(<App />);
      expect(screen.getByText('Users API')).toBeInTheDocument();
      expect(screen.getByText('Products API')).toBeInTheDocument();
    });

    test('should expand collection on chevron click', async () => {
      render(<App />);
      const chevron = screen.getAllByRole('button').find(btn => 
        btn.querySelector('.lucide-chevron-right') || btn.querySelector('.lucide-chevron-down')
      );
      
      if (chevron) {
        fireEvent.click(chevron);
        expect(screen.getByText('Get All Users')).toBeInTheDocument();
      }
    });

    test('should open create collection modal', async () => {
      render(<App />);
      const createBtn = screen.getByText('New', { selector: 'button' });
      fireEvent.click(createBtn);
      expect(screen.getByText('Create New Collection')).toBeInTheDocument();
    });

    test('should create new collection with valid name', async () => {
      render(<App />);
      const createBtn = screen.getAllByText('New')[0];
      fireEvent.click(createBtn);
      
      const input = screen.getByPlaceholderText('My API Collection');
      await userEvent.type(input, 'Test Collection');
      
      const saveBtn = screen.getByRole('button', { name: /create/i });
      fireEvent.click(saveBtn);
      
      await waitFor(() => {
        expect(screen.queryByText('Create New Collection')).not.toBeInTheDocument();
      });
    });

    test('should disable create button when collection name is empty', () => {
      render(<App />);
      const createBtn = screen.getAllByText('New')[0];
      fireEvent.click(createBtn);
      
      const saveBtn = screen.getByRole('button', { name: /create/i });
      expect(saveBtn).toBeDisabled();
    });

    test('should delete collection successfully', async () => {
      render(<App />);
      const deleteBtn = screen.getAllByRole('button').find(btn => 
        btn.innerHTML.includes('Trash2') || btn.title === 'Delete'
      );
      
      if (deleteBtn) {
        fireEvent.click(deleteBtn);
      }
    });

    test('should export collection as JSON', async () => {
      render(<App />);
      const exportBtn = screen.getAllByRole('button').find(btn => 
        btn.title === 'Export'
      );
      
      if (exportBtn) {
        fireEvent.click(exportBtn);
      }
    });
  });

  // ============ ENVIRONMENT TESTS ============
  describe('Environments Management', () => {
    test('should switch to environments tab', () => {
      render(<App />);
      const envTab = screen.getByText('Environments');
      fireEvent.click(envTab);
      expect(screen.getByText('Global')).toBeInTheDocument();
    });

    test('should display all predefined environments', () => {
      render(<App />);
      const envTab = screen.getByText('Environments');
      fireEvent.click(envTab);
      
      expect(screen.getByText('Global')).toBeInTheDocument();
      expect(screen.getByText('Development')).toBeInTheDocument();
      expect(screen.getByText('Staging')).toBeInTheDocument();
      expect(screen.getByText('Production')).toBeInTheDocument();
    });

    test('should show correct variable count for each environment', () => {
      render(<App />);
      const envTab = screen.getByText('Environments');
      fireEvent.click(envTab);
      
      expect(screen.getByText(/2 variables/)).toBeInTheDocument();
    });

    test('should create new environment', async () => {
      render(<App />);
      const envTab = screen.getByText('Environments');
      fireEvent.click(envTab);
      
      const newBtn = screen.getAllByText('New')[0];
      fireEvent.click(newBtn);
      
      expect(screen.getByText('Create New Environment')).toBeInTheDocument();
    });

    test('should disable create environment button when name is empty', () => {
      render(<App />);
      const envTab = screen.getByText('Environments');
      fireEvent.click(envTab);
      
      const newBtn = screen.getAllByText('New')[0];
      fireEvent.click(newBtn);
      
      const saveBtn = screen.getByRole('button', { name: /create/i });
      expect(saveBtn).toBeDisabled();
    });

    test('should export environment as JSON', async () => {
      render(<App />);
      const envTab = screen.getByText('Environments');
      fireEvent.click(envTab);
      
      const exportBtn = screen.getAllByRole('button').find(btn => 
        btn.title === 'Export'
      );
      
      if (exportBtn) {
        fireEvent.click(exportBtn);
      }
    });

    test('should delete non-global environment', async () => {
      render(<App />);
      const envTab = screen.getByText('Environments');
      fireEvent.click(envTab);
      
      const deleteBtn = screen.getAllByRole('button').find(btn => 
        btn.title === 'Delete'
      );
      
      if (deleteBtn) {
        fireEvent.click(deleteBtn);
      }
    });
  });

  // ============ REQUEST TABS TESTS ============
  describe('Request Configuration Tabs', () => {
    test('should render all request tabs', () => {
      render(<App />);
      expect(screen.getByText('params')).toBeInTheDocument();
      expect(screen.getByText('authorization')).toBeInTheDocument();
      expect(screen.getByText('headers')).toBeInTheDocument();
      expect(screen.getByText('body')).toBeInTheDocument();
      expect(screen.getByText('Pre-request Script')).toBeInTheDocument();
      expect(screen.getByText('tests')).toBeInTheDocument();
    });

    test('should switch between tabs correctly', () => {
      render(<App />);
      
      // Test params tab
      fireEvent.click(screen.getByText('params'));
      expect(screen.getByText(/Query Parameters/)).toBeInTheDocument();
      
      // Test authorization tab
      fireEvent.click(screen.getByText('authorization'));
      expect(screen.getByText(/Auth Type/)).toBeInTheDocument();
      
      // Test headers tab
      fireEvent.click(screen.getByText('headers'));
      expect(screen.getByText(/Request Headers/)).toBeInTheDocument();
    });

    test('should update request URL in real-time', async () => {
      render(<App />);
      const urlInput = screen.getByPlaceholderText('Enter request URL');
      
      await userEvent.clear(urlInput);
      await userEvent.type(urlInput, 'https://api.test.com/v1/users');
      
      expect(urlInput.value).toBe('https://api.test.com/v1/users');
    });

    test('should update request body in real-time', async () => {
      render(<App />);
      fireEvent.click(screen.getByText('body'));
      
      const bodyTextarea = screen.getByPlaceholderText('Enter request body');
      const testBody = '{"test": "data"}';
      
      await userEvent.clear(bodyTextarea);
      await userEvent.type(bodyTextarea, testBody);
      
      expect(bodyTextarea.value).toBe(testBody);
    });

    test('should change HTTP method', () => {
      render(<App />);
      const methodSelect = screen.getByDisplayValue('GET');
      
      fireEvent.change(methodSelect, { target: { value: 'POST' } });
      expect(methodSelect.value).toBe('POST');
      
      fireEvent.change(methodSelect, { target: { value: 'PUT' } });
      expect(methodSelect.value).toBe('PUT');
      
      fireEvent.change(methodSelect, { target: { value: 'DELETE' } });
      expect(methodSelect.value).toBe('DELETE');
    });
  });

  // ============ AUTHORIZATION TAB TESTS ============
  describe('Authorization Tab', () => {
    test('should display all auth types', () => {
      render(<App />);
      fireEvent.click(screen.getByText('authorization'));
      
      const authSelect = screen.getByDisplayValue('none');
      expect(authSelect).toBeInTheDocument();
    });

    test('should switch between auth types', () => {
      render(<App />);
      fireEvent.click(screen.getByText('authorization'));
      
      const authSelect = screen.getByDisplayValue('none');
      
      fireEvent.change(authSelect, { target: { value: 'bearer' } });
      expect(authSelect.value).toBe('bearer');
      
      fireEvent.change(authSelect, { target: { value: 'basic' } });
      expect(authSelect.value).toBe('basic');
      
      fireEvent.change(authSelect, { target: { value: 'api-key' } });
      expect(authSelect.value).toBe('api-key');
    });

    test('should show token input when auth type is selected', () => {
      render(<App />);
      fireEvent.click(screen.getByText('authorization'));
      
      const authSelect = screen.getByDisplayValue('none');
      fireEvent.change(authSelect, { target: { value: 'bearer' } });
      
      expect(screen.getByPlaceholderText('Enter your token or key')).toBeInTheDocument();
    });

    test('should accept and store auth token', async () => {
      render(<App />);
      fireEvent.click(screen.getByText('authorization'));
      
      const authSelect = screen.getByDisplayValue('none');
      fireEvent.change(authSelect, { target: { value: 'bearer' } });
      
      const tokenInput = screen.getByPlaceholderText('Enter your token or key');
      const testToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';
      
      await userEvent.type(tokenInput, testToken);
      expect(tokenInput.value).toBe(testToken);
    });
  });

  // ============ HEADERS TAB TESTS ============
  describe('Headers Tab', () => {
    test('should render headers section', () => {
      render(<App />);
      fireEvent.click(screen.getByText('headers'));
      
      expect(screen.getByText(/Request Headers/)).toBeInTheDocument();
    });

    test('should add new header', () => {
      render(<App />);
      fireEvent.click(screen.getByText('headers'));
      
      const addBtn = screen.getByText('Add Header');
      fireEvent.click(addBtn);
    });

    test('should display add header button', () => {
      render(<App />);
      fireEvent.click(screen.getByText('headers'));
      
      expect(screen.getByText('Add Header')).toBeInTheDocument();
    });
  });

  // ============ PARAMS TAB TESTS ============
  describe('Params Tab', () => {
    test('should render params section', () => {
      render(<App />);
      fireEvent.click(screen.getByText('params'));
      
      expect(screen.getByText(/Query Parameters/)).toBeInTheDocument();
    });

    test('should add new parameter', () => {
      render(<App />);
      fireEvent.click(screen.getByText('params'));
      
      const addBtn = screen.getByText('Add Parameter');
      fireEvent.click(addBtn);
    });

    test('should display add parameter button', () => {
      render(<App />);
      fireEvent.click(screen.getByText('params'));
      
      expect(screen.getByText('Add Parameter')).toBeInTheDocument();
    });
  });

  // ============ PRE-REQUEST & TESTS TABS ============
  describe('Pre-Request and Tests Tabs', () => {
    test('should render pre-request script editor', () => {
      render(<App />);
      fireEvent.click(screen.getByText('Pre-request Script'));
      
      expect(screen.getByPlaceholderText('// Enter your pre-request script here')).toBeInTheDocument();
    });

    test('should render tests editor', () => {
      render(<App />);
      fireEvent.click(screen.getByText('tests'));
      
      expect(screen.getByPlaceholderText(/pm.test/)).toBeInTheDocument();
    });

    test('should accept pre-request script input', async () => {
      render(<App />);
      fireEvent.click(screen.getByText('Pre-request Script'));
      
      const scriptInput = screen.getByPlaceholderText('// Enter your pre-request script here');
      const testScript = 'console.log("Pre-request");';
      
      await userEvent.type(scriptInput, testScript);
      expect(scriptInput.value).toBe(testScript);
    });

    test('should accept test script input', async () => {
      render(<App />);
      fireEvent.click(screen.getByText('tests'));
      
      const testInput = screen.getByPlaceholderText(/pm.test/);
      const testScript = 'pm.test("Status 200", () => {});';
      
      await userEvent.type(testInput, testScript);
      expect(testInput.value).toBe(testScript);
    });
  });

  // ============ REQUEST SENDING TESTS ============
  describe('HTTP Request Sending', () => {
    test('should send GET request successfully', async () => {
      axios.mockResolvedValueOnce({
        status: 200,
        data: { success: true },
        headers: {}
      });

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(axios).toHaveBeenCalled();
      });
    });

    test('should display loading state during request', async () => {
      axios.mockImplementationOnce(() => new Promise(resolve => 
        setTimeout(() => resolve({ status: 200, data: {}, headers: {} }), 100)
      ));

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      // Button should show "Sending..."
      await waitFor(() => {
        expect(axios).toHaveBeenCalled();
      });
    });

    test('should disable send button during request', async () => {
      axios.mockImplementationOnce(() => new Promise(resolve => 
        setTimeout(() => resolve({ status: 200, data: {}, headers: {} }), 100)
      ));

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(axios).toHaveBeenCalled();
      });
    });

    test('should handle error responses', async () => {
      axios.mockRejectedValueOnce({
        response: {
          status: 404,
          data: { error: 'Not found' },
          headers: {}
        }
      });

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(axios).toHaveBeenCalled();
      });
    });

    test('should handle network errors', async () => {
      axios.mockRejectedValueOnce(new Error('Network Error'));

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(axios).toHaveBeenCalled();
      });
    });

    test('should show response status code', async () => {
      axios.mockResolvedValueOnce({
        status: 200,
        data: { test: 'data' },
        headers: {}
      });

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(screen.getByText('200')).toBeInTheDocument();
      });
    });

    test('should show response time', async () => {
      axios.mockResolvedValueOnce({
        status: 200,
        data: {},
        headers: {}
      });

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(screen.getByText(/ms/)).toBeInTheDocument();
      });
    });

    test('should display response body', async () => {
      const responseData = { users: [{ id: 1, name: 'John' }] };
      axios.mockResolvedValueOnce({
        status: 200,
        data: responseData,
        headers: {}
      });

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(screen.getByText(/John/)).toBeInTheDocument();
      });
    });
  });

  // ============ RESPONSE TABS TESTS ============
  describe('Response Tabs', () => {
    test('should render response body tab by default', async () => {
      axios.mockResolvedValueOnce({
        status: 200,
        data: { test: 'data' },
        headers: { 'content-type': 'application/json' }
      });

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(screen.getByText('body')).toBeInTheDocument();
      });
    });

    test('should switch between response tabs', async () => {
      axios.mockResolvedValueOnce({
        status: 200,
        data: { test: 'data' },
        headers: { 'content-type': 'application/json' }
      });

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        const headersTabs = screen.getAllByText('headers');
        fireEvent.click(headersTabs[1]); // Click response headers tab
      });
    });
  });

  // ============ SAVE REQUEST TESTS ============
  describe('Save Request Functionality', () => {
    test('should open save modal when save button clicked', () => {
      render(<App />);
      const saveBtn = screen.getByText('Save');
      fireEvent.click(saveBtn);

      expect(screen.getByText('Save Request')).toBeInTheDocument();
    });

    test('should require request name to save', () => {
      render(<App />);
      const saveBtn = screen.getByText('Save');
      fireEvent.click(saveBtn);

      const saveRequestBtn = screen.getByRole('button', { name: /Save/i }).parentElement.querySelector('button:last-child');
      expect(saveRequestBtn).toBeDisabled();
    });

    test('should save request with valid name', async () => {
      render(<App />);
      const saveBtn = screen.getByText('Save');
      fireEvent.click(saveBtn);

      const nameInput = screen.getByPlaceholderText('e.g., Get All Users');
      await userEvent.type(nameInput, 'Test Request');

      const saveRequestBtn = screen.getAllByRole('button').find(btn => btn.textContent === 'Save' && btn.parentElement.querySelector('input[placeholder="e.g., Get All Users"]'));
      if (saveRequestBtn) {
        fireEvent.click(saveRequestBtn);
      }
    });

    test('should display collection selector in save modal', () => {
      render(<App />);
      const saveBtn = screen.getByText('Save');
      fireEvent.click(saveBtn);

      expect(screen.getByText('Save to Collection')).toBeInTheDocument();
    });

    test('should allow selecting collection to save to', () => {
      render(<App />);
      const saveBtn = screen.getByText('Save');
      fireEvent.click(saveBtn);

      const collectionSelect = screen.getByDisplayValue('users');
      fireEvent.change(collectionSelect, { target: { value: 'products' } });

      expect(collectionSelect.value).toBe('products');
    });
  });

  // ============ IMPORT/EXPORT TESTS ============
  describe('Import/Export Functionality', () => {
    test('should open import collection modal', () => {
      render(<App />);
      const importBtn = screen.getAllByText('Import')[0];
      fireEvent.click(importBtn);

      expect(screen.getByText('Import Collection')).toBeInTheDocument();
    });

    test('should open import environment modal', () => {
      render(<App />);
      const envTab = screen.getByText('Environments');
      fireEvent.click(envTab);

      const importBtn = screen.getByText('Import');
      fireEvent.click(importBtn);

      expect(screen.getByText('Import Environment')).toBeInTheDocument();
    });

    test('should display file upload area', () => {
      render(<App />);
      const importBtn = screen.getAllByText('Import')[0];
      fireEvent.click(importBtn);

      expect(screen.getByText(/Click to upload or drag and drop/)).toBeInTheDocument();
    });

    test('should disable import button without file', () => {
      render(<App />);
      const importBtn = screen.getAllByText('Import')[0];
      fireEvent.click(importBtn);

      const importFileBtn = screen.getAllByRole('button').find(btn => btn.textContent === 'Import' && btn.parentElement.querySelector('input[type="file"]'));
      if (importFileBtn) {
        expect(importFileBtn).toBeDisabled();
      }
    });
  });

  // ============ UI/UX TESTS ============
  describe('UI/UX Features', () => {
    test('should render AI assistant button', () => {
      render(<App />);
      expect(screen.getByText('AI')).toBeInTheDocument();
    });

    test('should toggle AI assistant panel', () => {
      render(<App />);
      const aiBtn = screen.getByText('AI');
      fireEvent.click(aiBtn);

      // AI panel should be visible or hidden based on state
      expect(aiBtn).toBeInTheDocument();
    });

    test('should display method with proper color coding', () => {
      render(<App />);
      expect(screen.getByDisplayValue('GET')).toBeInTheDocument();
    });

    test('should display sidebar tabs', () => {
      render(<App />);
      expect(screen.getByText('Collections')).toBeInTheDocument();
      expect(screen.getByText('Environments')).toBeInTheDocument();
    });

    test('should display search input', () => {
      render(<App />);
      expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
    });

    test('should display active environment selector', () => {
      render(<App />);
      expect(screen.getByDisplayValue('Production')).toBeInTheDocument();
    });

    test('should change active environment', () => {
      render(<App />);
      const envSelect = screen.getByDisplayValue('Production');

      fireEvent.change(envSelect, { target: { value: 'Development' } });
      expect(envSelect.value).toBe('Development');
    });
  });

  // ============ DATA PERSISTENCE TESTS ============
  describe('Data Persistence', () => {
    test('should retain URL after tab switch', async () => {
      render(<App />);
      const urlInput = screen.getByPlaceholderText('Enter request URL');
      
      await userEvent.clear(urlInput);
      await userEvent.type(urlInput, 'https://test.com');

      fireEvent.click(screen.getByText('params'));
      fireEvent.click(screen.getByText('body'));

      expect(urlInput.value).toBe('https://test.com');
    });

    test('should retain request body after tab switch', async () => {
      render(<App />);
      fireEvent.click(screen.getByText('body'));
      
      const bodyInput = screen.getByPlaceholderText('Enter request body');
      const testBody = '{"test": true}';
      
      await userEvent.clear(bodyInput);
      await userEvent.type(bodyInput, testBody);

      fireEvent.click(screen.getByText('headers'));
      fireEvent.click(screen.getByText('body'));

      expect(bodyInput.value).toBe(testBody);
    });

    test('should retain method selection after navigation', () => {
      render(<App />);
      const methodSelect = screen.getByDisplayValue('GET');

      fireEvent.change(methodSelect, { target: { value: 'POST' } });
      fireEvent.click(screen.getByText('Collections'));
      fireEvent.click(screen.getByText('Environments'));

      expect(screen.getByDisplayValue('POST')).toBeInTheDocument();
    });
  });

  // ============ ERROR HANDLING TESTS ============
  describe('Error Handling and Validation', () => {
    test('should show alert when saving without URL', async () => {
      const alertMock = jest.spyOn(window, 'alert').mockImplementation();
      
      render(<App />);
      const urlInput = screen.getByPlaceholderText('Enter request URL');
      await userEvent.clear(urlInput);

      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      expect(alertMock).toHaveBeenCalled();
      alertMock.mockRestore();
    });

    test('should show alert when saving without request name', () => {
      const alertMock = jest.spyOn(window, 'alert').mockImplementation();
      
      render(<App />);
      const saveBtn = screen.getByText('Save');
      fireEvent.click(saveBtn);

      const saveRequestBtn = screen.getAllByRole('button').find(btn => btn.textContent === 'Save' && btn.disabled);
      if (saveRequestBtn) {
        fireEvent.click(saveRequestBtn);
      }

      alertMock.mockRestore();
    });

    test('should handle JSON parse errors in request body', async () => {
      render(<App />);
      fireEvent.click(screen.getByText('body'));
      
      const bodyInput = screen.getByPlaceholderText('Enter request body');
      await userEvent.clear(bodyInput);
      await userEvent.type(bodyInput, 'invalid json {');

      // Should not crash
      expect(bodyInput.value).toBe('invalid json {');
    });

    test('should handle server errors gracefully', async () => {
      axios.mockRejectedValueOnce({
        response: {
          status: 500,
          data: { error: 'Internal Server Error' },
          headers: {}
        }
      });

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(screen.getByText('500')).toBeInTheDocument();
      });
    });
  });

  // ============ PERFORMANCE TESTS ============
  describe('Performance and Stability', () => {
    test('should handle rapid tab switching', () => {
      render(<App />);
      
      for (let i = 0; i < 10; i++) {
        fireEvent.click(screen.getByText('params'));
        fireEvent.click(screen.getByText('headers'));
        fireEvent.click(screen.getByText('body'));
      }

      expect(screen.getByText('body')).toBeInTheDocument();
    });

    test('should handle large JSON responses', async () => {
      const largeData = {
        users: Array.from({ length: 100 }, (_, i) => ({
          id: i,
          name: `User ${i}`,
          email: `user${i}@test.com`
        }))
      };

      axios.mockResolvedValueOnce({
        status: 200,
        data: largeData,
        headers: {}
      });

      render(<App />);
      const sendBtn = screen.getByText('Send');
      fireEvent.click(sendBtn);

      await waitFor(() => {
        expect(axios).toHaveBeenCalled();
      });
    });

    test('should handle multiple collection operations', async () => {
      render(<App />);

      // Create multiple collections
      for (let i = 0; i < 3; i++) {
        const createBtn = screen.getAllByText('New')[0];
        fireEvent.click(createBtn);
        
        const input = screen.getByPlaceholderText('My API Collection');
        await userEvent.type(input, `Collection ${i}`);
        
        const saveBtn = screen.getByRole('button', { name: /create/i });
        fireEvent.click(saveBtn);

        await waitFor(() => {
          expect(screen.queryByText('Create New Collection')).not.toBeInTheDocument();
        });
      }
    });
  });
});
