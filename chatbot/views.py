from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .utils import get_chat_response
import json

# Vue pour afficher ta page d'accueil (index.html)
def index(request):
    return render(request, 'index.html')

# API pour le Chatbot (reçoit du JSON, renvoie du JSON)
@csrf_exempt  # On désactive CSRF pour simplifier l'exemple (à sécuriser en prod)
def chat_api(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        user_message = data.get('message', '')
        response_text = get_chat_response(user_message)
        return JsonResponse({'response': response_text})
    return JsonResponse({'error': 'Must be POST'}, status=400)