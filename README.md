# Invoice Manager

A modern, lightweight invoice management application built with React and Vite. Create, manage, and track invoices with an intuitive interface and persistent data storage.

## Features

- **Create & Edit Invoices** - Easily create new invoices or edit existing ones with a clean form interface
- **Draft Functionality** - Save invoices as drafts before sending them to clients
- **Status Tracking** - Track invoices across multiple statuses: Draft, Pending, and Paid
- **Smart Filtering** - Filter invoices by status or view all invoices at once
- **Data Persistence** - All changes are automatically saved to your browser's local storage
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Dark/Light Theme** - Toggle between dark and light modes for comfortable viewing
- **Invoice Details** - View comprehensive details for each invoice including client information and itemized lists

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
cd invoice-app
npm install
```

2. Start the development server
```bash
npm run dev
```

The app will open at `http://localhost:5174/` (or the next available port if 5174 is in use)

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## How to Use

### Creating an Invoice
1. Click the "+ New Invoice" button in the header
2. Fill in the client details and invoice information
3. Add line items for products/services
4. Choose to either save as draft or send immediately

### Managing Invoices
- **View Details** - Click any invoice card to see full details
- **Edit** - Edit draft or pending invoices by clicking the edit option
- **Mark as Paid** - Update invoice status to paid
- **Delete** - Remove invoices you no longer need

### Filtering
Use the Filter dropdown to view invoices by status:
- **All Invoices** - See everything
- **Draft** - Unsent invoices
- **Pending** - Invoices awaiting payment
- **Paid** - Completed invoices

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS Modules** - Scoped styling
- **Local Storage API** - Data persistence

## Data Storage

The application uses browser LocalStorage to persist all invoice data. This means:
- Your invoices are saved locally on your device
- Data persists across browser sessions
- No server or database required
- All data remains private on your machine

To clear all data, open browser dev tools and run:
```javascript
localStorage.removeItem('invoices');
```

## File Structure

```
src/
├── components/
│   ├── InvoiceList.jsx          # Main invoice listing
│   ├── invoices/                # Invoice-related components
│   ├── forms/                   # Form components
│   └── layout/                  # Layout components (Sidebar, etc)
├── pages/
│   ├── Dashboard.jsx            # Dashboard page
│   └── InvoiceDetails.jsx       # Invoice detail view
├── utils/                       # Utility functions
├── styles/                      # Global styles
└── App.jsx                      # Main app component
```

## Features in Detail

### Invoice Creation
- Auto-generated invoice IDs
- Client information management
- Customizable line items with quantities and pricing
- Automatic total calculation
- Payment terms selection (1, 7, 14, or 30 days)
- Due date auto-calculation

### Status Management
The app tracks three invoice statuses:
- **Draft** - Work in progress, can be edited or deleted
- **Pending** - Sent to client, awaiting payment
- **Paid** - Payment received

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- Local Storage API
- CSS Grid and Flexbox

## Tips for Best Experience

- Use the filter dropdown to quickly find invoices by status
- Save as draft first if you're not ready to send an invoice
- Invoice IDs are auto-generated but can be customized during creation
- Refresh the page anytime - your data will be there

## Troubleshooting

### App not working on another browser
**Issue:** The app works on Chrome/Firefox but not on other browsers.
**Solutions:**
- Clear browser cache and cookies
- Disable browser extensions that might interfere (ad blockers, privacy tools)
- Check browser console for errors (F12 → Console tab)
- Ensure your browser has JavaScript enabled
- Try a different browser to isolate the issue

### Private browsing mode errors
**Issue:** "Unable to access localStorage" message appears.
**Solution:** The app works but data won't persist in private/incognito mode. Switch to normal browsing mode for data persistence.

### Deployment shows blank page or errors
**Possible causes and fixes:**
1. **Wrong deployment path** - If deploying to a subdirectory (e.g., `example.com/invoice-app`), update the `base` value in `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/invoice-app/',
     // ...
   })
   ```
   Then rebuild: `npm run build`

2. **Asset paths broken** - Ensure the build files in the `dist` folder are deployed correctly.

3. **Missing environment** - Make sure Node.js and npm are available on the server for building.

4. **CORS issues** - If accessing from a different domain, check server CORS headers.

### Data not persisting
**Issue:** Invoices disappear after refresh.
**Causes and fixes:**
- localStorage is disabled or full (clear browser storage)
- Private/incognito browsing mode (use normal mode)
- Check browser console for storage errors

## Development

### Debugging Tips
- Open browser DevTools (F12) to see console logs and errors
- Check the Application tab to view localStorage data
- Use React DevTools browser extension for component debugging
- Set `sourcemap: true` in `vite.config.js` for easier debugging

### Performance
- Production builds are automatically minified
- Images are optimized during build
- Large invoices load instantly with local storage

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.
