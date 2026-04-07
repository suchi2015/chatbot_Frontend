import uuid
import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .ai_service import generate_answer
from .models import ChatMessage


@csrf_exempt
def chat_api(request):
    if request.method == "POST":
        data = json.loads(request.body)
        question = data.get("question")
        session_id = data.get("session_id") or str(uuid.uuid4())

        answer = generate_answer(question)

        ChatMessage.objects.create(
            session_id=session_id,
            question=question,
            answer=answer
        )

        return JsonResponse({
            "session_id": session_id,
            "answer": answer
        })


#______________________________
# chatbot/views.py
# from django.views.decorators.csrf import csrf_exempt
# from django.http import JsonResponse
# import json
# from .groq_service import generate_answer_groq

# @csrf_exempt
# def chat_api(request):
#     if request.method == "POST":
#         data = json.loads(request.body)
#         question = data.get("question", "")
#         if not question:
#             return JsonResponse({"error": "No question provided"}, status=400)
        
#         # Use Groq API here instead of OpenAI
#         answer = generate_answer_groq(question)

#         return JsonResponse({"answer": answer})
#     else:
#         return JsonResponse({"error": "Invalid HTTP method"}, status=405)