FROM python:3.10-slim

# Variables d'environnement
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1
ENV SENTENCE_TRANSFORMERS_HOME /app/model_cache

WORKDIR /app

# Installation dépendances système
RUN apt-get update && apt-get install -y --no-install-recommends gcc && rm -rf /var/lib/apt/lists/*

# Installation dépendances Python
COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

# Pré-téléchargement du modèle IA (Crucial pour la vitesse au démarrage)
RUN python -c "from sentence_transformers import SentenceTransformer; SentenceTransformer('all-MiniLM-L6-v2')"

# Copie du projet
COPY . /app/

# Collecte des fichiers statiques (CSS/JS) pour la prod
# Note: Tu devras peut-être commenter cette ligne si tu n'as pas encore configuré STATIC_ROOT dans settings.py
# RUN python manage.py collectstatic --noinput

EXPOSE 8000

CMD ["gunicorn", "core.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3", "--timeout", "120"]