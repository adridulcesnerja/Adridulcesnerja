
Action: file_editor create /app/backend/server.py --file-text "from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from typing import Optional

from products_data import CATEGORIES, PRODUCTS

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

app = FastAPI(title=\"Adri Dulces Nerja API\")
api_router = APIRouter(prefix=\"/api\")

SHOP_INFO = {
    \"name\": \"Adri Dulces Nerja\",
    \"tagline\": \"El mejor servicio. Los mejores productos.\",
    \"whatsapp\": \"34611352713\",
    \"whatsapp_display\": \"+34 611 35 27 13\",
    \"instagram\": \"https://www.instagram.com/adridulcesnerja\",
    \"facebook\": \"https://www.facebook.com/share/14QeK3Er4yz/\",
    \"tiktok\": \"https://www.tiktok.com/@adridulces7\",
    \"youtube\": \"https://www.youtube.com/@Adridulces\",
    \"location\": \"Nerja, Málaga\",
}


@api_router.get(\"/\")
async def root():
    return {\"message\": \"Adri Dulces Nerja API\"}


@api_router.get(\"/shop\")
async def get_shop_info():
    return SHOP_INFO


@api_router.get(\"/categories\")
async def get_categories():
    return CATEGORIES


@api_router.get(\"/products\")
async def get_products(category: Optional[str] = None, q: Optional[str] = None):
    items = PRODUCTS
    if category:
        items = [p for p in items if p[\"category\"] == category]
    if q:
        s = q.lower()
        items = [p for p in items if s in p[\"name\"].lower()]
    return items


@api_router.get(\"/products/{product_id}\")
async def get_product(product_id: str):
    for p in PRODUCTS:
        if p[\"id\"] == product_id:
            return p
    raise HTTPException(status_code=404, detail=\"Product not found\")


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=[\"*\"],
    allow_headers=[\"*\"],
)

logging.basicConfig(level=logging.INFO)
"
Observation: Overwrite successful: /app/backend/server.py