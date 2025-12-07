import React, { useState, useEffect } from 'react';
import { Send, Plus, Search, Settings, History, FolderOpen, ChevronRight, ChevronDown, Trash2, Download, Upload, Bot, Zap, Clock, Database, Globe, MoreVertical, Edit, FolderPlus } from 'lucide-react';
import axios from 'axios';

function App() {
  const [activeTab, setActiveTab] = useState('params');
  const [activeResponseTab, setActiveResponseTab] = useState('body');
  const [activeSidebarTab, setActiveSidebarTab] = useState('collections');
  const [selectedMethod, setSelectedMethod] = useState('GET');
  const [environment, setEnvironment] = useState('Production');
  const [showAI, setShowAI] = useState(false);
  const [expandedCollections, setExpandedCollections] = useState({ users: true, products: true });
  const [selectedRequest, setSelectedRequest] = useState('get-users');
  const [showNewCollectionModal, setShowNewCollectionModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showNewEnvModal, setShowNewEnvModal] = useState(false);
  const [showImportEnvModal, setShowImportEnvModal] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [historyList, setHistoryList] = useState([]);
  const [historySearch, setHistorySearch] = useState('');
  
  // Form states
  const [newCollectionName, setNewCollectionName] = useState('');
  const [newEnvName, setNewEnvName] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [importTarget, setImportTarget] = useState('root');
  const [importEnvTarget, setImportEnvTarget] = useState('new');
  const [requestUrl, setRequestUrl] = useState('https://api.example.com/users');
  const [requestBody, setRequestBody] = useState('{\n  "name": "John Doe",\n  "email": "john@example.com"\n}');
  const [requestName, setRequestName] = useState('');
  const [saveLocation, setSaveLocation] = useState('users');
  
  // Request/Response states
  const [isLoading, setIsLoading] = useState(false);
  const [responseStatus, setResponseStatus] = useState(null);
  const [responseTime, setResponseTime] = useState(null);
  const [responseBody, setResponseBody] = useState(null);
  const [responseHeaders, setResponseHeaders] = useState(null);
  const [requestHeaders, setRequestHeaders] = useState({});
  const [requestParams, setRequestParams] = useState({});
  const [preRequestScript, setPreRequestScript] = useState('');
  const [testScript, setTestScript] = useState('');
  const [authType, setAuthType] = useState('none');
  const [authToken, setAuthToken] = useState('');
  
  // Theme and Settings states
  const [theme, setTheme] = useState('light');
  const [showSettings, setShowSettings] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [requestTimeout, setRequestTimeout] = useState(30);
  const [verifySSL, setVerifySSL] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  
  // AI Assistant states
  const [aiMessages, setAiMessages] = useState([
    { role: 'assistant', content: 'Hi! I can help you create requests, generate tests, debug API calls, and more. Describe what you need and I\'ll assist.' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];
  const methodColors = {
    GET: 'text-green-600 bg-green-50',
    POST: 'text-yellow-600 bg-yellow-50',
    PUT: 'text-blue-600 bg-blue-50',
    PATCH: 'text-purple-600 bg-purple-50',
    DELETE: 'text-red-600 bg-red-50',
    HEAD: 'text-gray-600 bg-gray-50',
    OPTIONS: 'text-indigo-600 bg-indigo-50'
  };

  const [collections, setCollections] = useState({
    users: {
      name: 'Users API',
      type: 'collection',
      requests: [
        { id: 'get-users', name: 'Get All Users', method: 'GET' },
        { id: 'get-user', name: 'Get User by ID', method: 'GET' },
        { id: 'create-user', name: 'Create User', method: 'POST' },
        { id: 'update-user', name: 'Update User', method: 'PUT' },
        { id: 'delete-user', name: 'Delete User', method: 'DELETE' }
      ]
    },
    products: {
      name: 'Products API',
      type: 'collection',
      requests: [
        { id: 'get-products', name: 'Get Products', method: 'GET' },
        { id: 'create-product', name: 'Create Product', method: 'POST' }
      ]
    }
  });

  const [environments, setEnvironments] = useState({
    global: {
      name: 'Global',
      isGlobal: true,
      variables: [
        { key: 'api_version', value: 'v1', type: 'default' },
        { key: 'timeout', value: '5000', type: 'default' }
      ]
    },
    dev: {
      name: 'Development',
      variables: [
        { key: 'base_url', value: 'http://localhost:3000', type: 'default' },
        { key: 'api_key', value: 'dev_key_12345', type: 'secret' }
      ]
    },
    staging: {
      name: 'Staging',
      variables: [
        { key: 'base_url', value: 'https://staging-api.example.com', type: 'default' },
        { key: 'api_key', value: '••••••••••', type: 'secret' }
      ]
    },
    prod: {
      name: 'Production',
      variables: [
        { key: 'base_url', value: 'https://api.example.com', type: 'default' },
        { key: 'api_key', value: '••••••••••', type: 'secret' }
      ]
    }
  });

  // Collection handlers
  const handleCreateCollection = () => {
    if (newCollectionName.trim()) {
      const newId = newCollectionName.toLowerCase().replace(/\s+/g, '-');
      setCollections(prev => ({
        ...prev,
        [newId]: {
          name: newCollectionName,
          type: 'collection',
          requests: []
        }
      }));
      setExpandedCollections(prev => ({ ...prev, [newId]: true }));
      setNewCollectionName('');
      setShowNewCollectionModal(false);
    }
  };

  const handleImportCollection = () => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target.result);
          const newId = imported.name?.toLowerCase().replace(/\s+/g, '-') || 'imported-' + Date.now();
          setCollections(prev => ({
            ...prev,
            [newId]: imported
          }));
          setSelectedFile(null);
          setShowImportModal(false);
        } catch (error) {
          alert('Failed to parse collection file: ' + error.message);
        }
      };
      reader.readAsText(selectedFile);
    }
  };

  const handleDeleteCollection = (collectionId) => {
    setCollections(prev => {
      const newCollections = { ...prev };
      delete newCollections[collectionId];
      return newCollections;
    });
  };

  const handleExportCollection = (collectionId) => {
    const collection = collections[collectionId];
    const dataStr = JSON.stringify(collection, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${collection.name || collectionId}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Environment handlers
  const handleCreateEnvironment = () => {
    if (newEnvName.trim()) {
      const newId = newEnvName.toLowerCase().replace(/\s+/g, '-');
      setEnvironments(prev => ({
        ...prev,
        [newId]: {
          name: newEnvName,
          variables: []
        }
      }));
      setNewEnvName('');
      setShowNewEnvModal(false);
    }
  };

  const handleImportEnvironment = () => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target.result);
          if (importEnvTarget === 'new') {
            const newId = imported.name?.toLowerCase().replace(/\s+/g, '-') || 'imported-' + Date.now();
            setEnvironments(prev => ({
              ...prev,
              [newId]: imported
            }));
          } else {
            setEnvironments(prev => ({
              ...prev,
              [importEnvTarget]: {
                ...prev[importEnvTarget],
                variables: [...(prev[importEnvTarget]?.variables || []), ...(imported.variables || [])]
              }
            }));
          }
          setSelectedFile(null);
          setShowImportEnvModal(false);
        } catch (error) {
          alert('Failed to parse environment file: ' + error.message);
        }
      };
      reader.readAsText(selectedFile);
    }
  };

  const handleDeleteEnvironment = (envId) => {
    setEnvironments(prev => {
      const newEnvs = { ...prev };
      delete newEnvs[envId];
      return newEnvs;
    });
  };

  const handleExportEnvironment = (envId) => {
    const env = environments[envId];
    const dataStr = JSON.stringify(env, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${env.name || envId}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Request handler
  const handleSendRequest = async () => {
    if (!requestUrl.trim()) {
      alert('Please enter a URL');
      return;
    }

    setIsLoading(true);
    const startTime = Date.now();

    let _status = null;
    let _statusText = null;
    try {
      const config = {
        method: selectedMethod.toLowerCase(),
        url: requestUrl,
        headers: requestHeaders,
        params: requestParams,
        timeout: 30000
      };

      // Add request body for methods that support it
      if (['POST', 'PUT', 'PATCH'].includes(selectedMethod) && requestBody.trim()) {
        try {
          config.data = JSON.parse(requestBody);
        } catch (e) {
          config.data = requestBody;
        }
      }

      const response = await axios(config);
      const endTime = Date.now();

      _status = response.status;
      _statusText = response.statusText || '';

      setResponseStatus(response.status);
      setResponseTime(endTime - startTime);
      setResponseBody(JSON.stringify(response.data, null, 2));
      setResponseHeaders(response.headers);
      setActiveResponseTab('body');
    } catch (error) {
      const endTime = Date.now();
      setResponseTime(endTime - startTime);

      if (error.response) {
        _status = error.response.status;
        _statusText = error.response.statusText || '';
        setResponseStatus(error.response.status);
        setResponseBody(JSON.stringify(error.response.data || { error: error.message }, null, 2));
        setResponseHeaders(error.response.headers);
      } else {
        _status = 'Error';
        _statusText = error.message;
        setResponseStatus('Error');
        setResponseBody(JSON.stringify({ error: error.message }, null, 2));
      }
      setActiveResponseTab('body');
    } finally {
      // push to history
      try {
        const entry = {
          id: Date.now().toString(),
          method: selectedMethod,
          url: requestUrl,
          status: _status,
          statusText: _statusText,
          time: responseTime || (Date.now() - startTime),
          timestamp: new Date().toISOString()
        };
        setHistoryList(prev => {
          const next = [entry, ...prev].slice(0, 500); // keep recent 500
          try { localStorage.setItem('flexapi_history', JSON.stringify(next)); } catch (e) {}
          return next;
        });
      } catch (e) {}

      setIsLoading(false);
    }
  };

  // Save request handler
  const handleSaveRequest = () => {
    if (!requestName.trim()) {
      alert('Please enter a request name');
      return;
    }

    const newRequest = {
      id: requestName.toLowerCase().replace(/\s+/g, '-'),
      name: requestName,
      method: selectedMethod,
      url: requestUrl,
      body: requestBody,
      headers: requestHeaders,
      params: requestParams,
      auth: { type: authType, token: authToken },
      preRequest: preRequestScript,
      tests: testScript
    };

    setCollections(prev => ({
      ...prev,
      [saveLocation]: {
        ...prev[saveLocation],
        requests: [...(prev[saveLocation]?.requests || []), newRequest]
      }
    }));

    alert(`Request "${requestName}" saved successfully!`);
    setRequestName('');
    setShowSaveModal(false);
  };

  // History helpers
  const handleDeleteHistory = (id) => {
    if (!id) return;
    if (!confirm('Delete this history entry?')) return;
    setHistoryList(prev => {
      const next = prev.filter(h => h.id !== id);
      try { localStorage.setItem('flexapi_history', JSON.stringify(next)); } catch (e) {}
      // Also persist to IPC
      if (window.electronAPI?.setHistory) {
        window.electronAPI.setHistory(next).catch(e => console.warn('Failed to save history:', e));
      }
      return next;
    });
  };

  const handleRerunHistory = (item) => {
    if (!item) return;
    setSelectedMethod(item.method || 'GET');
    setRequestUrl(item.url || '');
    // give React a short tick to update states then send
    setTimeout(() => { handleSendRequest(); }, 60);
  };

  const toggleCollection = (key) => {
    setExpandedCollections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const generateTestScript = () => {
    const method = selectedMethod || 'GET';
    const tests = `// Auto-generated test script
pm.test("Status code is 2xx", function () {
    pm.response.to.have.status([200, 201, 202, 204, 206]);
});

pm.test("Response time is acceptable", function () {
    pm.expect(pm.response.responseTime).to.be.below(${requestTimeout * 1000});
});

pm.test("Response has content", function () {
    pm.response.to.not.be.error;
    pm.response.to.have.jsonBody();
});

pm.test("Response headers are valid", function () {
    pm.response.to.have.header("content-type");
});`;
    return tests;
  };

  const generateDocumentation = () => {
    const docs = `# API Documentation - ${new Date().toLocaleDateString()}

## Collections Overview
${Object.entries(collections).map(([key, col]) => `
### ${col.name}
**Requests:** ${col.requests?.length || 0}
${col.requests?.map(req => `- ${req.name} (${req.method})`).join('\n') || 'No requests'}
`).join('\n')}

## Environment Variables
${Object.entries(environments).map(([key, env]) => `
### ${env.name}
${env.variables?.map(v => `- ${v.key} = ${v.type === 'secret' ? '••••••••' : v.value}`).join('\n') || 'No variables'}
`).join('\n')}

## Current Request Details
- **Method:** ${selectedMethod}
- **URL:** ${requestUrl}
- **Auth Type:** ${authType}
- **Timeout:** ${requestTimeout}s
`;
    return docs;
  };

  const analyzeResponse = () => {
    if (!responseStatus) return "No response to analyze yet. Send a request first.";
    
    let analysis = `## Response Analysis\n\n`;
    analysis += `**Status Code:** ${responseStatus}\n`;
    
    if (responseStatus >= 200 && responseStatus < 300) {
      analysis += `✅ **Success** - Request completed successfully\n`;
    } else if (responseStatus >= 300 && responseStatus < 400) {
      analysis += `ℹ️ **Redirect** - Resource has moved or requires additional action\n`;
    } else if (responseStatus >= 400 && responseStatus < 500) {
      analysis += `❌ **Client Error** - Check request format, parameters, and authentication\n`;
    } else if (responseStatus >= 500) {
      analysis += `❌ **Server Error** - The API server encountered an issue\n`;
    }
    
    if (responseTime) {
      analysis += `\n**Response Time:** ${responseTime}ms\n`;
      if (responseTime > requestTimeout * 1000) {
        analysis += `⚠️ Slower than configured timeout (${requestTimeout}s)\n`;
      }
    }
    
    if (responseHeaders) {
      analysis += `\n**Headers:**\n`;
      Object.entries(responseHeaders).forEach(([key, value]) => {
        analysis += `- ${key}: ${value}\n`;
      });
    }
    
    return analysis;
  };

  const handleAIPrompt = async (prompt) => {
    if (!prompt.trim()) return;
    
    // Add user message
    const userMsg = { role: 'user', content: prompt };
    setAiMessages(prev => [...prev, userMsg]);
    setAiInput('');
    setAiLoading(true);

    // Generate AI response based on intent
    setTimeout(() => {
      let response = '';
      const lowerPrompt = prompt.toLowerCase();
      
      // Document Generation
      if (lowerPrompt.includes('document') || lowerPrompt.includes('export') || lowerPrompt.includes('api doc')) {
        response = `📄 **API Documentation Generated**\n\n${generateDocumentation()}\n\n💡 **Tip:** You can copy this and save it as Markdown for your team!`;
      }
      // Test Generation
      else if (lowerPrompt.includes('test') || lowerPrompt.includes('generate test')) {
        const tests = generateTestScript();
        response = `✅ **Test Script Generated**\n\`\`\`javascript\n${tests}\n\`\`\`\n\nPaste this into your Tests tab and run it!`;
        setTestScript(tests);
      }
      // Response Analysis
      else if (lowerPrompt.includes('analyze') || lowerPrompt.includes('explain response') || lowerPrompt.includes('what does')) {
        response = analyzeResponse();
      }
      // Generate Mock Data
      else if (lowerPrompt.includes('mock') || lowerPrompt.includes('sample data')) {
        const mockData = {
          id: Math.floor(Math.random() * 10000),
          name: "Sample Resource",
          email: "user@example.com",
          created_at: new Date().toISOString(),
          status: "active"
        };
        response = `📋 **Sample Mock Data Generated**\n\`\`\`json\n${JSON.stringify(mockData, null, 2)}\n\`\`\`\n\nYou can use this as request body or expected response format.`;
      }
      // Collection Analysis
      else if (lowerPrompt.includes('collection') || lowerPrompt.includes('workspace')) {
        const collectionSummary = Object.entries(collections).map(([key, col]) => 
          `• ${col.name}: ${col.requests?.length || 0} requests`
        ).join('\n');
        response = `📚 **Workspace Summary**\n\n${collectionSummary}\n\nTotal Collections: ${Object.keys(collections).length}`;
      }
      // Authentication Help
      else if (lowerPrompt.includes('auth') || lowerPrompt.includes('authentication') || lowerPrompt.includes('token')) {
        response = `🔐 **Authentication Guide**\n\n**Supported Methods:**\n1. **Bearer Token** - JWT/OAuth tokens\n   - Add header: Authorization: Bearer <token>\n2. **Basic Auth** - Username & password\n   - Automatically encodes to Base64\n3. **API Key** - Custom key authentication\n   - Add as custom header\n\n**Current Auth:** ${authType === 'none' ? 'None configured' : authType}`;
      }
      // Create Request Help
      else if (lowerPrompt.includes('create request') || lowerPrompt.includes('new request')) {
        response = `✨ **Creating a New Request**\n\n1. Select HTTP method (GET, POST, PUT, DELETE, etc.)\n2. Enter the API endpoint URL\n3. Add any query parameters in Params tab\n4. Set headers if needed\n5. Add request body for POST/PUT\n6. Configure authentication if required\n7. Click Send to test\n8. Review the response\n9. Click Save to add to a collection`;
      }
      // Default helpful response
      else if (lowerPrompt.includes('help') || lowerPrompt.includes('what can you')) {
        response = `🤖 **AI Assistant Capabilities**\n\n✅ **API Testing**\n- Create and send requests\n- Analyze responses\n- Debug API issues\n\n✅ **Code Generation**\n- Generate test scripts\n- Create mock data\n- Export documentation\n\n✅ **Documentation**\n- Export collections as docs\n- Generate API specs\n- Create workspace reports\n\n✅ **Workspace Management**\n- Analyze collections\n- Suggest improvements\n- Organize requests\n\nTry asking me to: "generate tests", "explain response", "create documentation", "show mock data"`;
      }
      // General request handling
      else {
        response = `💡 **I can help with:**\n- "generate tests" - Create test scripts\n- "explain response" - Analyze the last response\n- "create documentation" - Export workspace docs\n- "generate mock data" - Create sample data\n- "analyze collection" - Review your workspace\n- "auth help" - Authentication setup\n- "create new request" - Step-by-step guide\n\nWhat would you like to do?`;
      }
      
      const assistantMsg = { role: 'assistant', content: response };
      setAiMessages(prev => [...prev, assistantMsg]);
      setAiLoading(false);
    }, 600);
  };

  useEffect(() => {
    // Load theme and history from IPC on mount
    const loadData = async () => {
      try {
        // Load theme
        if (window.electronAPI?.getTheme) {
          try {
            const savedTheme = await window.electronAPI.getTheme();
            if (savedTheme) setTheme(savedTheme);
          } catch (e) {
            console.warn('IPC getTheme failed:', e);
          }
        }
      } catch (e) {
        console.warn('Failed to load theme from IPC:', e);
      }
      
      try {
        // Load history
        if (window.electronAPI?.getHistory) {
          try {
            const savedHistory = await window.electronAPI.getHistory();
            if (Array.isArray(savedHistory) && savedHistory.length > 0) {
              setHistoryList(savedHistory);
            }
          } catch (e) {
            console.warn('IPC getHistory failed:', e);
          }
        }
      } catch (e) {
        console.warn('Failed to load history from IPC:', e);
      }
      
      // Always try fallback localStorage
      try {
        const stored = localStorage.getItem('flexapi_history');
        if (stored && historyList.length === 0) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setHistoryList(parsed);
        }
      } catch (e2) {
        console.warn('localStorage fallback failed:', e2);
      }
    };
    
    loadData();
    
    if (window.electronAPI) {
      console.log('FlexAPI loaded successfully');
    } else {
      console.warn('electronAPI not available - using localStorage fallback');
    }
  }, []);

  // Persist theme whenever it changes
  useEffect(() => {
    if (theme && window.electronAPI?.setTheme) {
      window.electronAPI.setTheme(theme).catch(e => console.warn('Failed to save theme:', e));
    }
    
    // Apply theme to document
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else if (theme === 'auto') {
      // Auto theme based on system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [theme]);

  // Persist history whenever it changes
  useEffect(() => {
    if (window.electronAPI?.setHistory && historyList.length > 0) {
      window.electronAPI.setHistory(historyList).catch(e => console.warn('Failed to save history:', e));
    } else if (window.electronAPI?.setHistory && historyList.length === 0) {
      // Also save empty history on clear
      window.electronAPI.setHistory([]).catch(e => console.warn('Failed to save empty history:', e));
    }
  }, [historyList]);

  return (
    <div className={`flex h-screen text-sm ${
      theme === 'dark' 
        ? 'dark bg-gray-900 text-gray-100' 
        : 'bg-white text-gray-900'
    }`}>
      {/* Modals */}
      {showNewCollectionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-96 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Create New Collection</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Collection Name</label>
                <input 
                  type="text" 
                  placeholder="My API Collection" 
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => { setShowNewCollectionModal(false); setNewCollectionName(''); }} className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={handleCreateCollection} disabled={!newCollectionName.trim()} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-96 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Import Collection</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select File to Import</label>
                <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center hover:border-blue-400 hover:bg-blue-50 cursor-pointer transition">
                  <input 
                    type="file" 
                    accept=".json" 
                    className="hidden" 
                    id="collection-file-input"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                  />
                  <label htmlFor="collection-file-input" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-700">{selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}</p>
                    <p className="text-xs text-gray-500">JSON, Postman, or OpenAPI format</p>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Import Into</label>
                <select 
                  value={importTarget}
                  onChange={(e) => setImportTarget(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="root">Root Directory</option>
                  {Object.entries(collections).map(([key, collection]) => (
                    <option key={key} value={key}>{collection.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => { setShowImportModal(false); setSelectedFile(null); }} className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={handleImportCollection} disabled={!selectedFile} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                Import
              </button>
            </div>
          </div>
        </div>
      )}

      {showNewEnvModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-96 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Create New Environment</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Environment Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., QA, Testing, UAT" 
                  value={newEnvName}
                  onChange={(e) => setNewEnvName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => { setShowNewEnvModal(false); setNewEnvName(''); }} className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={handleCreateEnvironment} disabled={!newEnvName.trim()} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {showImportEnvModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-96 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Import Environment</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select File to Import</label>
                <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center hover:border-blue-400 hover:bg-blue-50 cursor-pointer transition">
                  <input 
                    type="file" 
                    accept=".json" 
                    className="hidden" 
                    id="env-file-input"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                  />
                  <label htmlFor="env-file-input" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-700">{selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}</p>
                    <p className="text-xs text-gray-500">JSON format only</p>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Import Variables Into</label>
                <select 
                  value={importEnvTarget}
                  onChange={(e) => setImportEnvTarget(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="new">Create New Environment</option>
                  <option value="global">Global Environment</option>
                  {Object.entries(environments).filter(([key]) => key !== 'global').map(([key, env]) => (
                    <option key={key} value={key}>{env.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => { setShowImportEnvModal(false); setSelectedFile(null); }} className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={handleImportEnvironment} disabled={!selectedFile} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                Import
              </button>
            </div>
          </div>
        </div>
      )}

      {showSaveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-96 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Save Request</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Request Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., Get All Users" 
                  value={requestName}
                  onChange={(e) => setRequestName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Save to Collection</label>
                <select 
                  value={saveLocation}
                  onChange={(e) => setSaveLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {Object.entries(collections).map(([key, collection]) => (
                    <option key={key} value={key}>{collection.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => { setShowSaveModal(false); setRequestName(''); }} className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={handleSaveRequest} disabled={!requestName.trim()} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`rounded-lg shadow-xl w-96 p-6 max-h-96 overflow-y-auto ${
            theme === 'dark' 
              ? 'bg-gray-800 text-gray-100' 
              : 'bg-white text-gray-900'
          }`}>
            <h3 className={`text-lg font-bold mb-4 ${theme === 'dark' ? 'text-gray-100' : 'text-gray-800'}`}>Settings</h3>
            <div className="space-y-4">
              {/* Theme Selection */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Theme</label>
                <div className="space-y-2">
                  {['light', 'dark', 'auto'].map(t => (
                    <label key={t} className="flex items-center">
                      <input 
                        type="radio" 
                        name="theme" 
                        value={t}
                        checked={theme === t}
                        onChange={(e) => setTheme(e.target.value)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className={`ml-2 text-sm capitalize cursor-pointer ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{t}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Font Size */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Font Size: {fontSize}px</label>
                <input 
                  type="range" 
                  min="12" 
                  max="18" 
                  value={fontSize}
                  onChange={(e) => setFontSize(parseInt(e.target.value))}
                  className={`w-full h-2 rounded-lg appearance-none cursor-pointer ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`}
                />
              </div>

              {/* Request Timeout */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Request Timeout (seconds)</label>
                <input 
                  type="number" 
                  min="5" 
                  max="300" 
                  value={requestTimeout}
                  onChange={(e) => setRequestTimeout(parseInt(e.target.value))}
                  className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-100'
                      : 'border-gray-300 bg-white text-gray-900'
                  }`}
                />
              </div>

              {/* SSL Verification */}
              <div className="flex items-center justify-between">
                <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Verify SSL Certificates</label>
                <button
                  onClick={() => setVerifySSL(!verifySSL)}
                  className={`w-12 h-6 rounded-full transition-colors ${verifySSL ? 'bg-blue-600' : theme === 'dark' ? 'bg-gray-600' : 'bg-gray-300'}`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${verifySSL ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                </button>
              </div>

              {/* Auto Save */}
              <div className="flex items-center justify-between">
                <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Auto-save Requests</label>
                <button
                  onClick={() => setAutoSave(!autoSave)}
                  className={`w-12 h-6 rounded-full transition-colors ${autoSave ? 'bg-blue-600' : theme === 'dark' ? 'bg-gray-600' : 'bg-gray-300'}`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${autoSave ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                </button>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setShowSettings(false)} 
                className={`flex-1 px-4 py-2 rounded-md hover:opacity-90 font-medium transition ${
                  theme === 'dark'
                    ? 'bg-blue-700 text-white hover:bg-blue-600'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Left Sidebar */}
      <div className={`w-64 border-r flex flex-col ${
        theme === 'dark'
          ? 'bg-gray-800 border-gray-700'
          : 'bg-white border-gray-200'
      }`}>
        {/* Sidebar Header */}
        <div className={`p-4 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">FlexAPI</h1>
            <Settings className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" onClick={() => setShowSettings(true)} />
          </div>
          <div className="relative">
            <Search className={`w-4 h-4 absolute left-3 top-2.5 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder="Search..."
              className={`w-full pl-9 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                theme === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
          </div>
        </div>

        {/* Tabs */}
        <div className={`flex border-b ${theme === 'dark' ? 'border-gray-700 bg-gray-700' : 'border-gray-200 bg-gray-50'}`}>
          <button 
            onClick={() => setActiveSidebarTab('collections')}
            className={`flex-1 px-2 py-2 text-xs font-medium ${
              activeSidebarTab === 'collections' 
                ? theme === 'dark'
                  ? 'text-blue-400 border-b-2 border-blue-400 bg-gray-800'
                  : 'text-blue-600 border-b-2 border-blue-600 bg-white'
                : theme === 'dark'
                ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-600'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            Collections
          </button>
          <button 
            onClick={() => setActiveSidebarTab('environments')}
            className={`flex-1 px-2 py-2 text-xs font-medium ${
              activeSidebarTab === 'environments'
                ? theme === 'dark'
                  ? 'text-blue-400 border-b-2 border-blue-400 bg-gray-800'
                  : 'text-blue-600 border-b-2 border-blue-600 bg-white'
                : theme === 'dark'
                ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-600'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            Environments
          </button>
          <button 
            onClick={() => setActiveSidebarTab('history')}
            className={`flex-1 px-2 py-2 text-xs font-medium ${
              activeSidebarTab === 'history'
                ? theme === 'dark'
                  ? 'text-blue-400 border-b-2 border-blue-400 bg-gray-800'
                  : 'text-blue-600 border-b-2 border-blue-600 bg-white'
                : theme === 'dark'
                ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-600'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            <History className="w-4 h-4 inline" />
          </button>
        </div>

        {/* Collections Tab */}
        {activeSidebarTab === 'collections' && (
          <div className={`flex-1 overflow-y-auto p-2 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex gap-2 mb-2">
              <button onClick={() => setShowNewCollectionModal(true)} className={`flex-1 flex items-center justify-center gap-1 px-2 py-2 text-xs rounded border ${
                theme === 'dark'
                  ? 'text-blue-400 hover:bg-blue-900/20 border-blue-600'
                  : 'text-blue-600 hover:bg-blue-50 border-blue-200'
              }`}>
                <Plus className="w-4 h-4" />
                New
              </button>
              <button onClick={() => setShowImportModal(true)} className={`flex-1 flex items-center justify-center gap-1 px-2 py-2 text-xs rounded border ${
                theme === 'dark'
                  ? 'text-gray-400 hover:bg-gray-700 border-gray-600'
                  : 'text-gray-600 hover:bg-gray-50 border-gray-300'
              }`}>
                <Upload className="w-4 h-4" />
                Import
              </button>
            </div>

            {Object.entries(collections).map(([key, collection]) => (
              <div key={key} className="mb-1">
                <div className={`group flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer ${
                  theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                }`}>
                  <div onClick={() => toggleCollection(key)} className="flex items-center gap-2 flex-1">
                    {expandedCollections[key] ? (
                      <ChevronDown className={`w-4 h-4 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`} />
                    ) : (
                      <ChevronRight className={`w-4 h-4 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`} />
                    )}
                    <FolderOpen className="w-4 h-4 text-orange-500" />
                    <span className={`text-sm font-medium flex-1 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{collection.name}</span>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 flex gap-1">
                    <Download 
                      className={`w-3.5 h-3.5 cursor-pointer ${theme === 'dark' ? 'text-gray-400 hover:text-green-400' : 'text-gray-500 hover:text-green-600'}`}
                      onClick={() => handleExportCollection(key)}
                      title="Export"
                    />
                    <Trash2 
                      className={`w-3.5 h-3.5 cursor-pointer ${theme === 'dark' ? 'text-gray-400 hover:text-red-400' : 'text-gray-500 hover:text-red-600'}`}
                      onClick={() => handleDeleteCollection(key)}
                      title="Delete"
                    />
                  </div>
                </div>
                
                {expandedCollections[key] && (
                  <div className="ml-6 mt-1">
                    {collection.requests && collection.requests.map(request => (
                      <div
                        key={request.id}
                        className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer ${
                          selectedRequest === request.id
                            ? theme === 'dark' ? 'bg-blue-900/40' : 'bg-blue-50'
                            : theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                        }`}
                        onClick={() => {
                          setSelectedRequest(request.id);
                          setSelectedMethod(request.method);
                        }}
                      >
                        <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${methodColors[request.method]}`}>
                          {request.method}
                        </span>
                        <span className={`text-sm truncate ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{request.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Environments Tab */}
        {activeSidebarTab === 'environments' && (
          <div className={`flex-1 overflow-y-auto p-2 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex gap-2 mb-3">
              <button onClick={() => setShowNewEnvModal(true)} className={`flex-1 flex items-center justify-center gap-1 px-2 py-2 text-xs rounded border ${
                theme === 'dark'
                  ? 'text-blue-400 hover:bg-blue-900/20 border-blue-600'
                  : 'text-blue-600 hover:bg-blue-50 border-blue-200'
              }`}>
                <Plus className="w-4 h-4" />
                New
              </button>
              <button onClick={() => setShowImportEnvModal(true)} className={`flex-1 flex items-center justify-center gap-1 px-2 py-2 text-xs rounded border ${
                theme === 'dark'
                  ? 'text-gray-400 hover:bg-gray-700 border-gray-600'
                  : 'text-gray-600 hover:bg-gray-50 border-gray-300'
              }`}>
                <Upload className="w-4 h-4" />
                Import
              </button>
            </div>

            {Object.entries(environments).map(([key, env]) => (
              <div key={key} className={`group mb-2 p-3 rounded-md border cursor-pointer ${
                env.isGlobal
                  ? theme === 'dark' ? 'bg-purple-900/20 border-purple-600' : 'bg-purple-50 border-purple-200'
                  : theme === 'dark' ? 'bg-gray-700 border-gray-600 hover:border-blue-500' : 'bg-white border-gray-200 hover:border-blue-300'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {env.isGlobal ? (
                      <Globe className={`w-4 h-4 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
                    ) : (
                      <Database className={`w-4 h-4 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
                    )}
                    <span className={`font-medium text-sm ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{env.name}</span>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 flex gap-1">
                    <Download 
                      className={`w-3.5 h-3.5 cursor-pointer ${theme === 'dark' ? 'text-gray-400 hover:text-green-400' : 'text-gray-500 hover:text-green-600'}`}
                      onClick={() => handleExportEnvironment(key)}
                      title="Export"
                    />
                    {!env.isGlobal && (
                      <Trash2 
                        className={`w-3.5 h-3.5 cursor-pointer ${theme === 'dark' ? 'text-gray-400 hover:text-red-400' : 'text-gray-500 hover:text-red-600'}`}
                        onClick={() => handleDeleteEnvironment(key)}
                        title="Delete"
                      />
                    )}
                  </div>
                </div>
                <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {env.variables?.length || 0} variables
                </div>
                {env.isGlobal && (
                  <div className={`text-xs mt-1 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`}>Available everywhere</div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* History Tab */}
        {activeSidebarTab === 'history' && (
          <div className={`flex-1 overflow-y-auto p-3 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex items-center gap-2 mb-3">
              <div className="relative flex-1">
                <Search className={`w-4 h-4 absolute left-3 top-3 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`} />
                <input
                  type="text"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder="Search history..."
                  className={`w-full pl-9 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                />
              </div>
              <button
                onClick={() => {
                  if (historyList.length === 0) return;
                  if (confirm('Clear all history? This cannot be undone.')) {
                    setHistoryList([]);
                    try { localStorage.removeItem('flexapi_history'); } catch (e) {}
                    // Also clear via IPC
                    if (window.electronAPI?.setHistory) {
                      window.electronAPI.setHistory([]).catch(e => console.warn('Failed to clear history:', e));
                    }
                  }
                }}
                className={`px-3 py-2 rounded-md text-sm ${
                  theme === 'dark'
                    ? 'bg-red-900/20 text-red-400 hover:bg-red-900/40'
                    : 'bg-red-50 text-red-700 hover:bg-red-100'
                }`}
              >
                Clear
              </button>
            </div>

            {historyList.length === 0 ? (
              <div className="text-center py-8">
                <History className={`w-12 h-12 mx-auto mb-2 ${theme === 'dark' ? 'text-gray-600' : 'text-gray-300'}`} />
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>You haven't sent any requests.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {historyList.filter(h => !historySearch || h.url.toLowerCase().includes(historySearch.toLowerCase()) || h.method.toLowerCase().includes(historySearch.toLowerCase())).map(item => (
                  <div key={item.id} className={`p-2 rounded-md flex items-start gap-3 cursor-pointer group ${
                    theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                  }`} onClick={() => { setSelectedMethod(item.method); setRequestUrl(item.url); setActiveSidebarTab('collections'); }}>
                    <div className={`px-2 py-1 rounded text-xs font-semibold ${methodColors[item.method] || (theme === 'dark' ? 'text-gray-400 bg-gray-700' : 'text-gray-600 bg-gray-100')}`}>
                      {item.method}
                    </div>
                    <div className="flex-1">
                      <div className={`text-sm font-medium truncate ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{item.url}</div>
                      <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{item.status} • {new Date(item.timestamp).toLocaleString()}</div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{Math.max(0, item.time || 0)} ms</div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={(e) => { e.stopPropagation(); handleRerunHistory(item); }} title="Re-run" className={`px-2 py-1 rounded text-xs ${theme === 'dark' ? 'bg-blue-900/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>Run</button>
                        <button onClick={(e) => { e.stopPropagation(); handleDeleteHistory(item.id); }} title="Delete" className={`px-2 py-1 rounded text-xs ${theme === 'dark' ? 'bg-red-900/20 text-red-400' : 'bg-red-50 text-red-600'}`}>Del</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-gray-200 bg-gray-50">
          <div className="text-xs text-gray-500 mb-2">Active Environment</div>
          <select
            value={environment}
            onChange={(e) => setEnvironment(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="none">No Environment</option>
            <option value="Development">Development</option>
            <option value="Staging">Staging</option>
            <option value="Production">Production</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className={`border-b px-4 py-3 flex items-center justify-between ${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <div className="flex items-center gap-3 flex-1">
            <select
              value={selectedMethod}
              onChange={(e) => setSelectedMethod(e.target.value)}
              className={`px-3 py-2 border rounded-md font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                methodColors[selectedMethod]
              } ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'border-gray-300'}`}
            >
              {methods.map(method => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
            <input
              type="text"
              value={requestUrl}
              onChange={(e) => setRequestUrl(e.target.value)}
              className={`flex-1 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                theme === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500'
                  : 'border-gray-300 bg-white text-gray-900 placeholder-gray-600'
              }`}
              placeholder="Enter request URL"
            />
            <button 
              onClick={handleSendRequest}
              disabled={isLoading}
              className={`flex items-center gap-2 px-5 py-2 rounded-md font-medium disabled:cursor-not-allowed ${
                theme === 'dark'
                  ? 'bg-blue-700 text-white hover:bg-blue-600 disabled:bg-gray-600'
                  : 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400'
              }`}
            >
              <Send className="w-4 h-4" />
              {isLoading ? 'Sending...' : 'Send'}
            </button>
            <button 
              onClick={() => setShowSaveModal(true)}
              className={`px-3 py-2 border rounded-md font-medium ${
                theme === 'dark'
                  ? 'border-gray-600 hover:bg-gray-700 text-gray-300'
                  : 'border-gray-300 hover:bg-gray-50 text-gray-900'
              }`}
            >
              Save
            </button>
          </div>
          <div className="flex items-center gap-3 ml-4">
            <button
              onClick={() => setShowAI(!showAI)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md font-medium ${
                showAI
                  ? 'bg-purple-600 text-white'
                  : theme === 'dark'
                  ? 'border border-gray-600 text-gray-300 hover:bg-gray-700'
                  : 'border border-gray-300 hover:bg-gray-50 text-gray-900'
              }`}
            >
              <Bot className="w-4 h-4" />
              AI
            </button>
          </div>
        </div>

        {/* Request and Response Area */}
        <div className="flex-1 flex overflow-hidden">
          <div className={`flex flex-col border-r transition-all ${
            showAI ? 'w-2/3' : 'w-full'
          } ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            {/* Request Tabs */}
            <div className={`flex border-b overflow-x-auto ${
              theme === 'dark' ? 'border-gray-700 bg-gray-700' : 'border-gray-200 bg-gray-50'
            }`}>
              {['params', 'authorization', 'headers', 'body', 'pre-request', 'tests'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 text-sm font-medium capitalize whitespace-nowrap ${
                    activeTab === tab
                      ? theme === 'dark'
                        ? 'text-blue-400 border-b-2 border-blue-400 bg-gray-800'
                        : 'text-blue-600 border-b-2 border-blue-600 bg-white'
                      : theme === 'dark'
                      ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-600'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  {tab === 'pre-request' ? 'Pre-request Script' : tab}
                </button>
              ))}
            </div>

            {/* Request Tab Content */}
            <div className={`flex-1 overflow-y-auto p-4 ${
              theme === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-gray-50 text-gray-900'
            }`}>
              {activeTab === 'params' && (
                <div>
                  <div className="mb-4">
                    <h4 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Query Parameters</h4>
                    <div className="space-y-2">
                      {Object.entries(requestParams).map(([key, value]) => (
                        <div key={key} className="flex gap-2">
                          <input 
                            type="text" 
                            value={key}
                            readOnly
                            className={`flex-1 px-2 py-1 border rounded text-sm ${
                              theme === 'dark'
                                ? 'bg-gray-700 border-gray-600 text-gray-300'
                                : 'bg-gray-100 border-gray-300 text-gray-900'
                            }`}
                          />
                          <input 
                            type="text" 
                            value={value}
                            onChange={(e) => setRequestParams({...requestParams, [key]: e.target.value})}
                            className={`flex-1 px-2 py-1 border rounded text-sm ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100' : 'border-gray-300 bg-white text-gray-900'}`}
                          />
                        </div>
                      ))}
                      <button 
                        onClick={() => setRequestParams({...requestParams, '': ''})}
                        className="mt-2 px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700">
                        Add Parameter
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'authorization' && (
                <div>
                  <div className="space-y-4">
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Auth Type</label>
                      <select 
                        value={authType}
                        onChange={(e) => setAuthType(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-md text-sm ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-white border-gray-300 text-gray-900'}`}>
                        <option value="none">No Auth</option>
                        <option value="bearer">Bearer Token</option>
                        <option value="basic">Basic Auth</option>
                        <option value="api-key">API Key</option>
                      </select>
                    </div>
                    {authType !== 'none' && (
                      <div>
                        <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Token/Key</label>
                        <textarea 
                          value={authToken}
                          onChange={(e) => setAuthToken(e.target.value)}
                          className={`w-full h-24 px-3 py-2 border rounded-md text-sm font-mono ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-600'}`}
                          placeholder="Enter your token or key"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'headers' && (
                <div>
                  <h4 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Request Headers</h4>
                  <div className="space-y-2">
                    {Object.entries(requestHeaders).map(([key, value]) => (
                      <div key={key} className="flex gap-2">
                        <input 
                          type="text" 
                          value={key}
                          onChange={(e) => {
                            const newHeaders = {...requestHeaders};
                            delete newHeaders[key];
                            newHeaders[e.target.value] = value;
                            setRequestHeaders(newHeaders);
                          }}
                          placeholder="Header name"
                          className={`flex-1 px-2 py-1 border rounded text-sm ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-600'}`}
                        />
                        <input 
                          type="text" 
                          value={value}
                          onChange={(e) => setRequestHeaders({...requestHeaders, [key]: e.target.value})}
                          placeholder="Header value"
                          className={`flex-1 px-2 py-1 border rounded text-sm ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-600'}`}
                        />
                        <button 
                          onClick={() => {
                            const newHeaders = {...requestHeaders};
                            delete newHeaders[key];
                            setRequestHeaders(newHeaders);
                          }}
                          className={`px-2 py-1 rounded ${theme === 'dark' ? 'text-red-400 hover:bg-red-900/30' : 'text-red-600 hover:bg-red-50'}`}>
                          ✕
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={() => setRequestHeaders({...requestHeaders, '': ''})}
                      className={`mt-2 px-3 py-1 text-sm rounded text-white ${theme === 'dark' ? 'bg-blue-700 hover:bg-blue-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                      Add Header
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'body' && (
                <div>
                  <div className="flex gap-4 mb-4">
                    {['none', 'form-data', 'raw', 'binary'].map(type => (
                      <label key={type} className={`flex items-center gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                        <input type="radio" name="bodyType" defaultChecked={type === 'raw'} />
                        <span className="text-sm capitalize">{type}</span>
                      </label>
                    ))}
                  </div>
                  <textarea
                    className={`w-full h-64 px-3 py-2 border rounded-md text-sm font-mono ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-600'}`}
                    placeholder="Enter request body"
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                  />
                </div>
              )}

              {activeTab === 'pre-request' && (
                <div>
                  <h4 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Pre-request Script</h4>
                  <p className={`text-xs mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>JavaScript code to run before the request</p>
                  <textarea
                    className={`w-full h-64 px-3 py-2 border rounded-md text-sm font-mono ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-600'}`}
                    placeholder="// Enter your pre-request script here"
                    value={preRequestScript}
                    onChange={(e) => setPreRequestScript(e.target.value)}
                  />
                </div>
              )}

              {activeTab === 'tests' && (
                <div>
                  <h4 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Tests</h4>
                  <p className={`text-xs mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>JavaScript code to validate the response</p>
                  <textarea
                    className={`w-full h-64 px-3 py-2 border rounded-md text-sm font-mono ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-600'}`}
                    placeholder="// Example: pm.test('Status is 200', () => { pm.response.to.have.status(200); });"
                    value={testScript}
                    onChange={(e) => setTestScript(e.target.value)}
                  />
                </div>
              )}
            </div>

            {/* Response Section */}
            <div className={`border-t-2 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-300'}`}>
              <div className={`px-4 py-2 border-b flex items-center justify-between ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex items-center gap-4 flex-1">
                  <h3 className={`font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Response</h3>
                  <div className="flex items-center gap-3 text-sm">
                    {responseStatus && (
                      <>
                        <span className={`flex items-center gap-1 font-medium ${
                          typeof responseStatus === 'number' && responseStatus >= 200 && responseStatus < 300 
                            ? 'text-green-600' 
                            : typeof responseStatus === 'number' && responseStatus >= 400 
                            ? 'text-red-600'
                            : theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${
                            typeof responseStatus === 'number' && responseStatus >= 200 && responseStatus < 300 
                              ? 'bg-green-600' 
                              : typeof responseStatus === 'number' && responseStatus >= 400 
                              ? 'bg-red-600'
                              : 'bg-gray-600'
                          }`}></div>
                          {responseStatus}
                        </span>
                        {responseTime && (
                          <span className="flex items-center gap-1 text-gray-600">
                            <Clock className="w-4 h-4" />
                            {responseTime} ms
                          </span>
                        )}
                      </>
                    )}
                    {!responseStatus && (
                      <span className={theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}>No response yet</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Response Tabs */}
              {responseStatus && (
                <div className={`flex border-b ${theme === 'dark' ? 'border-gray-700 bg-gray-700' : 'border-gray-200 bg-gray-50'}`}>
                  {['body', 'headers'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveResponseTab(tab)}
                      className={`px-4 py-2 text-sm font-medium capitalize ${
                        activeResponseTab === tab
                          ? theme === 'dark'
                            ? 'text-blue-400 border-b-2 border-blue-400 bg-gray-800'
                            : 'text-blue-600 border-b-2 border-blue-600 bg-white'
                          : theme === 'dark'
                          ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-600'
                          : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              )}

              <div className={`h-48 overflow-y-auto p-4 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
                {activeResponseTab === 'body' && (
                  responseBody ? (
                    <pre className="bg-gray-900 text-green-400 p-3 rounded text-xs overflow-x-auto font-mono">
{responseBody}
                    </pre>
                  ) : (
                    <div className={`flex items-center justify-center h-full ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                      <p>Send a request to see the response</p>
                    </div>
                  )
                )}
                {activeResponseTab === 'headers' && (
                  responseHeaders ? (
                    <pre className="bg-gray-900 text-green-400 p-3 rounded text-xs overflow-x-auto font-mono">
{JSON.stringify(responseHeaders, null, 2)}
                    </pre>
                  ) : (
                    <div className={`flex items-center justify-center h-full ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                      <p>No headers to display</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* AI Assistant Panel */}
          {showAI && (
            <div className={`w-1/3 flex flex-col ${theme === 'dark' ? 'bg-gradient-to-br from-purple-900 to-blue-900' : 'bg-gradient-to-br from-purple-50 to-blue-50'}`}>
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5" />
                  <h3 className="font-semibold">AI Assistant</h3>
                </div>
                <button onClick={() => setShowAI(false)} className="text-white hover:bg-white/20 rounded p-1 text-xl">×</button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {aiMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      msg.role === 'user' 
                        ? 'bg-purple-600 text-white rounded-br-none' 
                        : 'bg-white text-gray-800 border border-purple-100 rounded-bl-none'
                    }`}>
                      {msg.content.includes('```') ? (
                        <div className="space-y-2">
                          {msg.content.split('\n\n').map((section, i) => {
                            if (section.includes('```')) {
                              const [lang, code] = section.replace(/```/g, '').split('\n').slice(0, 1);
                              const codeContent = section.replace(/```[\w]*\n?/g, '').trim();
                              return (
                                <div key={i} className="bg-gray-900 text-green-400 p-2 rounded text-xs font-mono overflow-x-auto max-w-xs">
                                  <pre>{codeContent}</pre>
                                  <button 
                                    onClick={() => {
                                      navigator.clipboard.writeText(codeContent);
                                      alert('Copied to clipboard!');
                                    }}
                                    className="mt-1 px-2 py-0.5 bg-green-600 text-white rounded text-xs hover:bg-green-700"
                                  >
                                    Copy
                                  </button>
                                </div>
                              );
                            }
                            return <p key={i} className="whitespace-pre-wrap">{section}</p>;
                          })}
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      )}
                    </div>
                  </div>
                ))}
                {aiLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white text-gray-800 border border-purple-100 px-3 py-2 rounded-lg rounded-bl-none">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3 bg-white border-t border-gray-200 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleAIPrompt('Generate tests')}
                    className="px-2 py-1.5 text-xs bg-purple-50 hover:bg-purple-100 rounded border border-purple-200 text-purple-700 font-medium"
                  >
                    <Zap className="w-3 h-3 inline mr-1" /> Tests
                  </button>
                  <button 
                    onClick={() => handleAIPrompt('Create documentation')}
                    className="px-2 py-1.5 text-xs bg-blue-50 hover:bg-blue-100 rounded border border-blue-200 text-blue-700 font-medium"
                  >
                    <Database className="w-3 h-3 inline mr-1" /> Docs
                  </button>
                  <button 
                    onClick={() => handleAIPrompt('Generate mock data')}
                    className="px-2 py-1.5 text-xs bg-green-50 hover:bg-green-100 rounded border border-green-200 text-green-700 font-medium"
                  >
                    📋 Mock Data
                  </button>
                  <button 
                    onClick={() => handleAIPrompt('Analyze response')}
                    className="px-2 py-1.5 text-xs bg-orange-50 hover:bg-orange-100 rounded border border-orange-200 text-orange-700 font-medium"
                  >
                    🔍 Analyze
                  </button>
                </div>
                
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Ask AI anything..."
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleAIPrompt(aiInput);
                      }
                    }}
                    disabled={aiLoading}
                    className="w-full px-3 py-2 pr-10 border-2 border-purple-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:bg-gray-100"
                  />
                  <button 
                    onClick={() => handleAIPrompt(aiInput)}
                    disabled={aiLoading || !aiInput.trim()}
                    className="absolute right-2 top-1.5 p-1.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
