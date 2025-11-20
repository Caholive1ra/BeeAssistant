import os
from datetime import timedelta
from typing import List


JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "change-this-in-prod")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
JWT_EXPIRES_IN_MINUTES = int(os.getenv("JWT_EXPIRES_IN_MINUTES", "60"))


def _split_origins(raw_origins: str) -> List[str]:
    return [origin.strip() for origin in raw_origins.split(",") if origin.strip()]


_raw_cors = os.getenv("FRONTEND_ORIGINS") or os.getenv("FRONTEND_ORIGIN") or "http://localhost:8080"
CORS_ORIGINS = _split_origins(_raw_cors)

ACCESS_TOKEN_EXPIRE = timedelta(minutes=JWT_EXPIRES_IN_MINUTES)




