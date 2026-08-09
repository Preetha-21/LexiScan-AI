import os

from app.database.database import Base, engine, SessionLocal
from app.models.user import User
from app.models.contract import Contract
from app.models.analysis import ContractAnalysis
from app.utils.password import hash_password


def init_database():
    print("Creating database tables...")

    Base.metadata.create_all(bind=engine)

    print("Database tables created.")

    db = SessionLocal()

    try:
        admin_email = os.getenv("ADMIN_EMAIL", "admin@lexiscan.ai")
        admin_password = os.getenv("ADMIN_PASSWORD")

        if not admin_password:
            print("ADMIN_PASSWORD not configured. Skipping default admin creation.")
            return

        admin = db.query(User).filter(User.email == admin_email).first()

        if not admin:
            print("Creating default admin user...")

            hashed_pw = hash_password(admin_password)

            admin_user = User(
                full_name="Admin User",
                email=admin_email,
                password=hashed_pw,
                role="admin"
            )

            db.add(admin_user)
            db.commit()

            print("Admin user created successfully.")

        else:
            print("Admin user already exists.")

    finally:
        db.close()