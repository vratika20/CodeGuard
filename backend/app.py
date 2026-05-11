from flask import Flask
from flask_cors import CORS
from config import Config
from extensions import db, jwt
from routes.dashboard import dashboard_bp
from routes.teacher import teacher_bp
def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    jwt.init_app(app)
    CORS(app)

    from routes.auth import auth_bp
    from routes.upload import upload_bp
    from routes.plagiarism import plagiarism_bp

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(upload_bp, url_prefix="/api/upload")
    app.register_blueprint(plagiarism_bp, url_prefix="/api/plagiarism")
    app.register_blueprint(dashboard_bp, url_prefix="/api/dashboard")
    app.register_blueprint(teacher_bp, url_prefix="/api/teacher")


    @app.route("/")
    def home():
        return {"message": "CodeGuard Backend Running"}

    return app


app = create_app()

if __name__ == "__main__":
    with app.app_context():
         # Clear existing tables for clean testing
        db.create_all()

    app.run(debug=True, use_reloader=False)