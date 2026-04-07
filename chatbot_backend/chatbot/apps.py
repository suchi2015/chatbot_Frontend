# from django.apps import AppConfig


# class ChatbotConfig(AppConfig):
#     default_auto_field = 'django.db.models.BigAutoField'
#     name = 'chatbot'

#     def ready(self):
#         from .ai_service import build_index
#         build_index()


# chatbot/apps.py
from django.apps import AppConfig

class ChatbotConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'chatbot'

    def ready(self):
        # DO NOT CALL build_index() HERE
        pass