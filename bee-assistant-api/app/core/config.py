import os
from datetime import timedelta


JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "change-this-in-prod")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
JWT_EXPIRES_IN_MINUTES = int(os.getenv("JWT_EXPIRES_IN_MINUTES", "60"))

CORS_ORIGINS = [
    os.getenv("FRONTEND_ORIGIN", "http://localhost:3000"),
]

ACCESS_TOKEN_EXPIRE = timedelta(minutes=JWT_EXPIRES_IN_MINUTES)




