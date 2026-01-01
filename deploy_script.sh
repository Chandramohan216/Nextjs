#!/bin/bash

# --- Configuration ---
APP_DIR="/var/www/my-app2" # Change this to your actual app directory
SERVICE_NAME="my-app-service" # Change this to your systemd service name

echo "🚀 Starting Deployment: $(date)"

# 1. Navigate to the application directory
# If the directory doesn't exist, create it (first time setup)
if [ ! -d "$APP_DIR" ]; then
    echo "📁 Creating application directory at $APP_DIR"
    sudo mkdir -p "$APP_DIR"
    sudo chown -R $USER:$USER "$APP_DIR"
fi

cd "$APP_DIR" || exit

# 2. Sync files from the GitHub Runner workspace to the App directory
# Your self-hosted runner downloads files to a temporary workspace.
# We copy them to the actual live folder.
echo "🔄 Syncing files..."
cp -R $GITHUB_WORKSPACE/. "$APP_DIR/"

# 3. Install/Update Dependencies (Example for Node.js)
# If you use Python, use: pip install -r requirements.txt
if [ -f "package.json" ]; then
    echo "📦 Installing Node.js dependencies..."
    npm install --production
fi

# 4. Run Migrations or Build steps (Optional)
# npm run build

# 5. Restart the Application
# Using systemd is the standard for 2026 to ensure the app stays running
echo "🔄 Restarting service: $SERVICE_NAME"
# Note: Ensure your user has sudo permissions for this, or use 'pm2 restart'
sudo systemctl restart "$SERVICE_NAME"

echo "✅ Deployment Successful!"
