from fastapi import FastAPI


def create_application() -> FastAPI:
    app = FastAPI(title="ShopSathi API", version="0.1.0")

    from app.api.routes import register_routes

    register_routes(app)
    return app


app = create_application()
