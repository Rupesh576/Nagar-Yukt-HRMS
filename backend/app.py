from flask import Flask, send_from_directory
from flask_cors import CORS
from models import db
from dotenv import load_dotenv # <-- NEW: Import dotenv
import os

from routes.auth import auth_bp
from routes.candidate import candidate_bp
from routes.admin import admin_bp
from routes.hr import hr_bp
from routes.employee import employee_bp
from routes.leaves import leaves_bp

# <-- NEW: Load the hidden variables from .env file
load_dotenv() 

app = Flask(__name__, static_folder="../frontend/dist", static_url_path="/")

# -----------------------
# Configuration
# -----------------------

# <-- NEW: Check for cloud database URL first
database_url = os.environ.get("DATABASE_URL")

if not database_url:
    # Fallback to local SQLite if no cloud URL is found
    BASE_DIR = os.path.abspath(os.path.dirname(__file__))
    database_url = "sqlite:///" + os.path.join(BASE_DIR, "instance", "database.db")
elif database_url.startswith("postgres://"):
    # SQLAlchemy requires 'postgresql://', but some cloud providers give 'postgres://'
    # This safely fixes that common typo automatically.
    database_url = database_url.replace("postgres://", "postgresql://", 1)

app.config["SQLALCHEMY_DATABASE_URI"] = database_url
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-secret-key") # <-- NEW: Secure secret key

db.init_app(app)
CORS(app, supports_credentials=True)

# ... (keep the rest of your app.py exactly the same below this line) ...
# -----------------------
# Register Blueprints
# -----------------------
app.register_blueprint(auth_bp)
app.register_blueprint(candidate_bp)
app.register_blueprint(admin_bp)
app.register_blueprint(hr_bp)
app.register_blueprint(employee_bp)
app.register_blueprint(leaves_bp)

# -----------------------
# Serve React SPA
# -----------------------
@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_react(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, "index.html")


# -----------------------
# Run Server
# -----------------------
if __name__ == "__main__":
    app.run(debug=True)
