Endpoints principales (POST JSON):


1) Registro
POST http://localhost:3000/register
Body:
{
"username": "isaac",
"email": "isaac@gmail.com",
"password": "MiPass123"
}


2) Login
POST http://localhost:3000/login
Body:
{
"username": "isaac",
"email": "isaac@gmai.com"
"password": "MiPass123"
}


3) Olvidé mi contraseña
POST http://localhost:3000/forgot-password
Body:
{
"emailOrUsername": "isaac@example.com"
}


verás el enlace con el token.


4) Resetear contraseña
POST http://localhost:3000/reset-password?token=<token>
Body:
{
"password": "NuevaPass456"
}


Luego intenta el login con la nueva contraseña.