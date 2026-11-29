from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='home'), # Affiche index.html
    path('api/chat/', views.chat_api, name='chat_api'), # L'endpoint pour le JS
]