from fastapi import FastAPI


def register_routes(app: FastAPI) -> None:
    from app.modules.health.router import router as health_router

    app.include_router(health_router)
