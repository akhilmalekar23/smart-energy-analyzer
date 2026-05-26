from flask import Flask, send_from_directory
from flask_cors import CORS
import os

# ==============================
# IMPORT ROUTES
# ==============================
from backend.routes.auth_routes import auth_bp
from backend.routes.profile_routes import profile_bp
from backend.routes.energy_routes import energy_bp

# ==============================
# FRONTEND PATH
# ==============================
frontend_path = os.path.join(
    os.getcwd(),
    "frontend"
)

# ==============================
# CREATE FLASK APP
# ==============================
app = Flask(

    __name__,

    static_folder=frontend_path,

    static_url_path=""
)

# ==============================
# ENABLE CORS
# ==============================
CORS(app)

# ==============================
# REGISTER BLUEPRINTS
# ==============================
app.register_blueprint(

    auth_bp,

    url_prefix="/api"
)

app.register_blueprint(

    profile_bp,

    url_prefix="/api"
)

app.register_blueprint(

    energy_bp,

    url_prefix="/api"
)

# ==============================
# HOME PAGE
# ==============================
@app.route("/")
def serve_index():

    return send_from_directory(

        frontend_path,

        "index.html"
    )

# ==============================
# STATIC FILES
# ==============================
@app.route("/<path:path>")
def serve_static(path):

    file_path = os.path.join(

        frontend_path,

        path
    )

    if os.path.exists(file_path):

        return send_from_directory(

            frontend_path,

            path
        )

    return send_from_directory(

        frontend_path,

        "index.html"
    )

# ==============================
# RUN APP
# ==============================
if __name__ == "__main__":

    print(
        "\n⚡ Smart Energy Analyzer Started\n"
    )

    print(
        "Local URL:"
    )

    print(
        "http://127.0.0.1:5000"
    )

    print(
        "\nNetwork URL:"
    )

    print(
        "Use same WiFi mobile access URL"
    )

    app.run(

        host="0.0.0.0",

        port=5000,

        debug=True
    )