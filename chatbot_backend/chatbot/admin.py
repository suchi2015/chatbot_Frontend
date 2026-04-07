from django.contrib import admin
from .models import Category, KnowledgeBase, ChatMessage, Feedback

admin.site.register(Category)
admin.site.register(KnowledgeBase)
admin.site.register(ChatMessage)
admin.site.register(Feedback)