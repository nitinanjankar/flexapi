# FlexAPI - Quick QA Verification Checklist

**Print this checklist and use it to verify all functionalities are working perfectly!**

---

## Pre-Testing Setup

- [ ] All dependencies installed: `npm install`
- [ ] Application built successfully: `npm run build`
- [ ] Dev server running: `npm run electron:dev`
- [ ] Tests passing: `npm test` (All 151 tests)
- [ ] No errors in console

---

## Collections Management Testing

### Create Collection
- [ ] Click "New" under Collections
- [ ] Enter collection name "Test API Collection"
- [ ] Click "Create"
- [ ] Verify collection appears in sidebar
- [ ] Verify collection has 0 requests initially

### Import Collection
- [ ] Click "Import" under Collections
- [ ] See drag & drop upload area
- [ ] Create test file: `{ "name": "Imported", "requests": [] }`
- [ ] Drag file into upload area (or click to browse)
- [ ] Click "Import"
- [ ] Verify collection imported successfully

### Export Collection
- [ ] Right-click on a collection
- [ ] Click "Export"
- [ ] File saves as `collection-name.json`
- [ ] Open downloaded file in text editor
- [ ] Verify JSON structure is valid

### Delete Collection
- [ ] Right-click on a collection
- [ ] Click delete icon
- [ ] Verify confirmation (if any)
- [ ] Collection disappears from sidebar

---

## Environments Management Testing

### Switch to Environments Tab
- [ ] Click "Environments" tab
- [ ] See 4 default environments: Global, Development, Staging, Production
- [ ] See "2 variables" label for each

### Create Environment
- [ ] Click "New"
- [ ] Enter name "Testing"
- [ ] Click "Create"
- [ ] New environment appears in list

### Manage Variables
- [ ] Click on environment
- [ ] Add variable: Key="api_url", Value="https://api.test.com"
- [ ] Add variable: Key="token", Value="test123"
- [ ] Variables saved

### Switch Active Environment
- [ ] Click environment selector dropdown
- [ ] Select "Development"
- [ ] Dropdown shows "Development" as selected
- [ ] All requests now use Development variables

### Export Environment
- [ ] Right-click environment
- [ ] Click export
- [ ] File downloads as `environment-name.json`

---

## Request Configuration Testing

### Configure Request URL
- [ ] Enter URL: `https://jsonplaceholder.typicode.com/users`
- [ ] URL appears in address bar
- [ ] No error messages

### Test HTTP Methods
- [ ] Click method dropdown
- [ ] Select "GET" - button shows "GET"
- [ ] Select "POST" - button shows "POST"
- [ ] Select "PUT" - button shows "PUT"
- [ ] Select "DELETE" - button shows "DELETE"
- [ ] Select "PATCH" - button shows "PATCH"
- [ ] Select "HEAD" - button shows "HEAD"
- [ ] Select "OPTIONS" - button shows "OPTIONS"

### Test Params Tab
- [ ] Click "params" tab
- [ ] Click "Add Parameter"
- [ ] Enter Key="userId", Value="1"
- [ ] Click "Add Parameter" again
- [ ] Enter Key="limit", Value="5"
- [ ] Click "Send" button
- [ ] URL updates to include: `?userId=1&limit=5`

### Test Authorization Tab
- [ ] Click "authorization" tab
- [ ] Change auth type to "Bearer"
- [ ] Enter token: `test-token-123`
- [ ] Click "Send"
- [ ] Response received with Authorization header set

### Test Headers Tab
- [ ] Click "headers" tab
- [ ] Click "Add Header"
- [ ] Enter Key="X-Custom-Header", Value="test-value"
- [ ] Header appears in list
- [ ] Can delete header

### Test Body Tab
- [ ] Click "body" tab
- [ ] Enter JSON: `{"name":"John","age":30}`
- [ ] Body displays in textarea
- [ ] Body persists when switching tabs

### Test Pre-Request Script Tab
- [ ] Click "Pre-request Script" tab
- [ ] Enter code: `console.log("Pre-request executed");`
- [ ] Code displays in editor
- [ ] No syntax errors shown

### Test Tests Tab
- [ ] Click "tests" tab
- [ ] Enter code: `pm.test("Status 200", () => {});`
- [ ] Code displays in editor
- [ ] No syntax errors shown

---

## Request Execution Testing

### Send GET Request
- [ ] Enter URL: `https://jsonplaceholder.typicode.com/users`
- [ ] Method: "GET"
- [ ] Click "Send"
- [ ] Loading spinner appears
- [ ] Response received in 1-2 seconds
- [ ] Status code: "200" displayed
- [ ] Response time shown (ms)
- [ ] Response body displays JSON array

### Send POST Request
- [ ] URL: `https://jsonplaceholder.typicode.com/posts`
- [ ] Method: "POST"
- [ ] Body: `{"title":"Test","body":"Content","userId":1}`
- [ ] Click "Send"
- [ ] Response received
- [ ] Status: "201" (Created)
- [ ] Response body shows created object

### Test Error Handling
- [ ] URL: `https://jsonplaceholder.typicode.com/users/999999`
- [ ] Method: "GET"
- [ ] Click "Send"
- [ ] Status: "404" (Not Found)
- [ ] Response body shows error

---

## Response Display Testing

### Response Tabs
- [ ] Click "body" tab
- [ ] Response body displays with syntax highlighting
- [ ] Click "headers" tab
- [ ] Response headers displayed (Content-Type, etc.)
- [ ] Switch between tabs multiple times
- [ ] Both tabs work smoothly

### Response Status Coding
- [ ] 2xx responses show green status
- [ ] 4xx responses show orange status
- [ ] 5xx responses show red status

### Response Timing
- [ ] Response time displays (e.g., "234 ms")
- [ ] Time is accurate for request

---

## Save Request Testing

### Save Request to Collection
- [ ] Send a request successfully
- [ ] Click "Save" button
- [ ] "Save Request" modal appears
- [ ] Enter name: "Get All Users"
- [ ] Select collection from dropdown
- [ ] Click "Save"
- [ ] Request appears in collection sidebar
- [ ] Click request to load it
- [ ] All configuration (URL, method, etc.) loads correctly

---

## Data Persistence Testing

### URL Persistence
- [ ] Enter URL: `https://api.test.com/endpoint`
- [ ] Click "params" tab
- [ ] URL still shows: `https://api.test.com/endpoint`
- [ ] Click "headers" tab
- [ ] URL still shows
- [ ] Click "body" tab
- [ ] URL still shows

### Body Persistence
- [ ] Enter body: `{"test":"data"}`
- [ ] Click "params" tab
- [ ] Body is retained in memory
- [ ] Click "body" tab
- [ ] Body still shows: `{"test":"data"}`

### Auth Persistence
- [ ] Set bearer token: `token123`
- [ ] Switch tabs 5 times
- [ ] Token still saved
- [ ] Click "Send"
- [ ] Authorization header still includes token

---

## File Operations Testing

### Test Import with Drag & Drop
- [ ] Create JSON file with collection
- [ ] Open Import modal
- [ ] Drag file into upload area
- [ ] File preview shows
- [ ] File imported successfully

### Test Large File Handling
- [ ] Create collection with 50+ requests
- [ ] Export to JSON
- [ ] File size displayed
- [ ] Import file back
- [ ] All requests imported correctly

### Test Corrupted File Handling
- [ ] Create invalid JSON file: `{invalid}`
- [ ] Try to import
- [ ] Error message appears: "Invalid JSON"
- [ ] No crash occurs

---

## UI/UX Testing

### Sidebar Navigation
- [ ] "Collections" tab clickable
- [ ] "Environments" tab clickable
- [ ] Search box works
- [ ] Can type in search box

### Modal Dialogs
- [ ] All modals have close button (X)
- [ ] Can press ESC to close
- [ ] Click outside modal doesn't close it
- [ ] Modal content is readable

### Loading States
- [ ] Send long request (slow API)
- [ ] Button shows "Sending..."
- [ ] Button disabled during request
- [ ] Can't click Send twice

### Responsive Design
- [ ] Resize window to 800px width
- [ ] Layout still works
- [ ] No overflow or scroll issues
- [ ] All buttons accessible

### Active Environment Indicator
- [ ] Environment selector shows current environment
- [ ] Changing environment updates immediately
- [ ] Visual indication clear

---

## Error Handling Testing

### Missing URL Error
- [ ] Clear URL field
- [ ] Click "Send"
- [ ] Alert appears: "Please enter a URL"
- [ ] Request not sent

### Missing Request Name Error
- [ ] Send a request
- [ ] Click "Save"
- [ ] Leave name empty
- [ ] "Save" button in modal disabled
- [ ] Can't save without name

### Invalid JSON in Body
- [ ] Enter body: `{invalid json`
- [ ] Click "Send"
- [ ] Request still sent (it's just a string)
- [ ] Server receives raw body

### Network Error Handling
- [ ] Try to connect to invalid URL
- [ ] Error message appears
- [ ] No crash occurs
- [ ] Can retry request

---

## Performance Testing

### Rapid Tab Switching
- [ ] Click tabs quickly 10+ times
- [ ] No lag or freezing
- [ ] Data retained

### Large Response Display
- [ ] Request endpoint that returns 1000+ items
- [ ] Response displays without lag
- [ ] Can scroll through response

### Multiple Collections
- [ ] Create 10+ collections
- [ ] Sidebar displays all
- [ ] No performance degradation
- [ ] Switching between collections fast

---

## Security Testing

### Bearer Token Masking
- [ ] Enter bearer token
- [ ] Token displayed as `****...`
- [ ] Full token used in request
- [ ] Token not visible in console

### File Upload Validation
- [ ] Try to upload `.exe` file
- [ ] Upload rejected
- [ ] Error: "Only JSON files allowed"

### File Size Validation
- [ ] Try to upload 10MB file
- [ ] Upload rejected
- [ ] Error: "File too large (max 5MB)"

---

## Final Verification Checklist

### Functional Testing
- [ ] All 151 tests passing
- [ ] No console errors
- [ ] All features working as expected
- [ ] No regressions from previous build

### Performance Testing
- [ ] App loads in < 2 seconds
- [ ] Requests complete in < 2 seconds
- [ ] No memory leaks (device not slowing down)
- [ ] Smooth UI interactions

### Security Testing
- [ ] Tokens not exposed in logs
- [ ] File uploads validated
- [ ] No XSS vulnerabilities
- [ ] No data leakage

### Cross-Browser Testing
- [ ] Tested on primary platform
- [ ] Ready for deployment

---

## Sign-Off

**Tested By:** ___________________  
**Date:** ___________________  
**Overall Quality Score:** ___/10  

**✅ APPROVED FOR PRODUCTION** [  ]  
**⚠️ NEEDS FIXES** [  ]  

**Notes:**
```
_________________________________________________
_________________________________________________
_________________________________________________
```

---

**Test Report Generated: December 6, 2025**  
**QA Standard: 20+ Years Experience**  
**Quality Target: 10/10**

