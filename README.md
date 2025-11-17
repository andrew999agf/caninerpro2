# 🐕 BVD Canine Management Pro

A comprehensive web-based management system for dog breeders and kennels.

## 🚀 Quick Start

### The Easy Way (Recommended)

**Windows:**
- Double-click `run-server.bat`
- Open browser to `http://localhost:8000`

**Mac/Linux:**
- Double-click `run-server.sh` (or run `./run-server.sh` in terminal)
- Open browser to `http://localhost:8000`

### Manual Start

Navigate to this folder in terminal and run:
```bash
python3 -m http.server 8000
```

Then open: `http://localhost:8000`

## ⚠️ Important

**Do NOT open index.html directly in your browser!**

The files must be served through a web server (like the scripts above) because:
- Modern browsers block external CSS/JS files when using `file://` protocol
- This is a security feature
- The local server fixes this issue

## 📁 File Structure

```
Canine-Pro/
├── index.html          # Dashboard
├── dogs.html           # Dog Management
├── clients.html        # Client Database
├── finance.html        # Invoice Tracking
├── health.html         # Health Records
├── tasks.html          # Task Management
├── styles.css          # Shared Styles
├── app.js              # Shared JavaScript
├── run-server.sh       # Mac/Linux Startup Script
├── run-server.bat      # Windows Startup Script
└── START_HERE.html     # Setup Instructions
```

## ✨ Features

### Dashboard
- Live statistics for dogs, clients, revenue, and tasks
- Quick actions for common tasks
- Recent activity feed
- Task preview

### Dogs & Puppies
- Add/delete dogs
- Track breed, DOB, gender, color, owner
- Search and filter
- Notes for each dog

### Clients
- Client database with contact information
- Status tracking (Active, Waitlist, Prospect)
- Email, phone, and address management
- Search functionality

### Finance
- Create and track invoices
- Payment status (Paid, Pending, Overdue)
- Revenue statistics
- Financial reporting

### Health & Care
- Health record management
- Vaccination tracking
- Vet appointment records
- Next due date tracking
- Dog selection dropdown

### Tasks
- Task creation and management
- Completion tracking
- Date and time scheduling
- Category organization
- Delete functionality

## 💾 Data Storage

- All data is stored in your browser's **localStorage**
- Data persists across sessions
- Sample data loads on first visit
- Clear browser data to reset

## 🌐 Browser Compatibility

Works with:
- Chrome/Edge (Recommended)
- Firefox
- Safari
- Any modern browser with localStorage support

## 📝 Usage Notes

1. **Server Must Be Running**: Keep the terminal/command prompt window open while using the app
2. **Localhost Only**: Access via `http://localhost:8000` not `file://`
3. **Data Persistence**: Your data stays in the browser, not on a server
4. **Multiple Tabs**: You can open multiple tabs, but they share the same data
5. **Clear Data**: Clear browser localStorage to reset all data

## 🔧 Troubleshooting

**White screen / No styles?**
- Make sure you're accessing via `http://localhost:8000`
- Check that the server is running
- Don't open HTML files directly

**Data not saving?**
- Check if localStorage is enabled in your browser
- Make sure you're not in incognito/private mode
- Check browser console for errors

**Server won't start?**
- Make sure Python is installed (`python3 --version`)
- Check if port 8000 is already in use
- Try a different port: `python3 -m http.server 8080`

## 🎨 Customization

The color scheme uses CSS variables in `styles.css`:
- `--primary`: #7BBDC4 (Teal)
- `--secondary`: #C67A5B (Rust)
- `--accent`: #E6B566 (Gold)

## 🆘 Support

For issues or questions:
1. Check the `START_HERE.html` file for detailed setup instructions
2. Ensure Python 3 is installed
3. Verify you're accessing via localhost, not file://

## 📄 License

This is a custom application for BVD Canine Management.

---

**Made with ❤️ for Bosque Valley Doodles**
