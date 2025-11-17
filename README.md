<h1 align="center">🌾 Farmland Inventory Manager</h1>

Farmland is a beautiful, easy-to-use web app for managing your kitchen raw materials inventory. It connects to a FastAPI backend to help you track ingredients, monitor stock levels, and never run out of essential items.

## ✨ Features

- **Dashboard** with live inventory metrics showing total items, low stock alerts, suppliers, and total value.
- **Inventory Management** - Add, edit, delete, and search your raw materials with ease.
- **Smart Filters** - Filter by stock status (low/adequate/stocked) or supplier name.
- **Charts & Insights** - View usage trends and supplier distribution with interactive charts.
- **Mobile Friendly** - Works perfectly on phones, tablets, and computers.
- **Works Offline** - Install as a Progressive Web App (PWA) for offline access.

## 🧱 Built With

| Technology | Purpose |
| --- | --- |
| Next.js 16 | Modern React framework with fast performance |
| Redux Toolkit | Reliable state management for your data |
| Tailwind CSS | Beautiful, responsive design |
| Framer Motion | Smooth animations and transitions |
| Recharts | Clear data visualizations |
| React Hook Form + Zod | Form validation to prevent errors |

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher installed on your computer
- The FastAPI backend running (see [minifastapicrudapp](https://github.com/freshpex/minifastapicrudapp))

### Installation

1. **Install the required packages**

	```bash
	npm install
	```

2. **Configure the backend connection**

	Create a file called `.env.local` in the farmland folder and add:

	```
	NEXT_PUBLIC_API_URL=http://localhost:8000
	```

	Replace `http://localhost:8000` with your backend URL if it's different.

3. **Start the app**

	```bash
	npm run dev
	```

	Open your browser and go to **http://localhost:3000**

## 📱 Using the App

### Dashboard
The home screen shows your inventory summary:
- **Total items** - How many different materials you're tracking
- **Low stock** - Items that need restocking soon
- **Suppliers** - Number of suppliers you work with
- **Total value** - Combined cost of all inventory

### Managing Inventory

**Add a new item:**
1. Click "Add Item" button
2. Fill in the item details (name, quantity, unit, supplier, etc.)
3. Click "Save" - your item appears immediately

**Edit an item:**
1. Find the item in your inventory list
2. Click the edit icon (✏️)
3. Update the information
4. Click "Save"

**Delete an item:**
1. Find the item you want to remove
2. Click the delete icon (🗑️)
3. Confirm the deletion

**Search and Filter:**
- Use the search box to find items by name
- Filter by status: All, Low Stock, Adequate, Stocked
- Filter by supplier from the dropdown menu

### Charts & Insights
- **Usage Trend** - Shows how your inventory usage changes over time
- **Supplier Distribution** - See which suppliers provide most of your items

## 🔌 Backend Setup

Farmland needs the FastAPI backend to store and manage your data. The backend provides these functions:

| Function | What it does |
| --- | --- |
| Get materials list | Shows all your inventory items with optional filters |
| Add new material | Saves a new item to your inventory |
| Update material | Changes details of an existing item |
| Delete material | Removes an item from inventory |

Make sure your backend is running before using Farmland. See the [backend repository](https://github.com/freshpex/minifastapicrudapp) for setup instructions.

## 📱 Install as an App (PWA)

You can install Farmland on your device for quick access:

**On Desktop (Chrome/Edge):**
1. Visit the app in your browser
2. Look for the install icon (⊕) in the address bar
3. Click "Install"

**On Mobile:**
1. Open the app in your browser
2. Tap the share/menu button
3. Select "Add to Home Screen"

Once installed, Farmland works even without internet connection for viewing your existing data.

## 🛠️ Development Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create production-ready version |
| `npm run lint` | Check code for errors |
| `npm start` | Run the production build |

## 📦 Deploying Online

**Deploy to Vercel (Recommended):**
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add `NEXT_PUBLIC_API_URL` in environment variables
4. Deploy!

Make sure your backend URL is accessible from the internet if you deploy Farmland online.

## � Tips

- **Update regularly** - Click the "Refresh" button to sync with the latest backend data
- **Set stock thresholds** - Mark items as "Low Stock" when they need restocking
- **Track costs** - Enter unit costs to monitor total inventory value
- **Use suppliers** - Group items by supplier to simplify ordering

## 🆘 Troubleshooting

**"Cannot connect to backend"**
- Make sure the backend is running
- Check that `NEXT_PUBLIC_API_URL` in `.env.local` is correct
- Verify there are no firewall issues blocking the connection

**"Items not loading"**
- Click the "Refresh" button
- Check browser console for error messages
- Restart both the backend and frontend

**"Changes not saving"**
- Ensure the backend database is properly configured
- Check that you filled in all required fields
- Look for validation error messages in the form

