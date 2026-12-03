from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.router import api_router

app = FastAPI(title='FechaConta API', version='0.1.0', description='API de gestão para profissionais autônomos.')
app.add_middleware(CORSMiddleware, allow_origins=['*'], allow_credentials=False, allow_methods=['*'], allow_headers=['*'])
app.include_router(api_router, prefix='/api/v1')

@app.get('/')
def root():
    return {'name': 'FechaConta API', 'version': '0.1.0', 'docs': '/docs'}
