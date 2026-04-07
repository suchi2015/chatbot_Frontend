import faiss
import numpy as np
from openai import OpenAI
from django.conf import settings
from .models import KnowledgeBase

client = OpenAI(api_key=settings.OPENAI_API_KEY)

dimension = 1536
index = faiss.IndexFlatL2(dimension)

documents = []

def build_index():
    global documents
    documents = list(KnowledgeBase.objects.filter(status=True))

    vectors = []

    for doc in documents:
        response = client.embeddings.create(
            model="text-embedding-3-small",
            input=doc.question + " " + doc.answer
        )
        vector = response.data[0].embedding
        vectors.append(vector)

    if vectors:
        index.add(np.array(vectors).astype("float32"))

def search_documents(query, top_k=3):
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input=query
    )

    query_vector = np.array([response.data[0].embedding]).astype("float32")

    distances, indices = index.search(query_vector, top_k)

    results = []
    for i in indices[0]:
        if 0 <= i < len(documents): 
        # if i < len(documents):
            results.append(documents[i].answer)

    return results

def generate_answer(query):
    context_docs = search_documents(query)

    context_text = "\n".join(context_docs)

    prompt = f"""
    Use the following helpdesk knowledge to answer the user:

    {context_text}

    User Question: {query}
    """

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a helpful helpdesk assistant."},
            {"role": "user", "content": prompt},
        ],
    )

    return response.choices[0].message.content



    #_________________________________________________________
#     # import faiss
# # import numpy as np
# # from openai import OpenAI
# # from django.conf import settings
# # from .models import KnowledgeBase

# # client = OpenAI(api_key=settings.OPENAI_API_KEY)

# # dimension = 1536
# # index = faiss.IndexFlatL2(dimension)

# # documents = []

# # def build_index():
# #     global documents
# #     documents = list(KnowledgeBase.objects.filter(status=True))

# #     vectors = []

# #     for doc in documents:
# #         response = client.embeddings.create(
# #             model="text-embedding-3-small",
# #             input=doc.question + " " + doc.answer
# #         )
# #         vector = response.data[0].embedding
# #         vectors.append(vector)

# #     if vectors:
# #         index.add(np.array(vectors).astype("float32"))

# # def search_documents(query, top_k=3):
# #     response = client.embeddings.create(
# #         model="text-embedding-3-small",
# #         input=query
# #     )

# #     query_vector = np.array([response.data[0].embedding]).astype("float32")

# #     distances, indices = index.search(query_vector, top_k)

# #     results = []
# #     for i in indices[0]:
# #         if i < len(documents):
# #             results.append(documents[i].answer)

# #     return results

# # def generate_answer(query):
# #     context_docs = search_documents(query)

# #     context_text = "\n".join(context_docs)

# #     prompt = f"""
# #     Use the following helpdesk knowledge to answer the user:

# #     {context_text}

# #     User Question: {query}
# #     """

# #     response = client.chat.completions.create(
# #         model="gpt-4o-mini",
# #         messages=[
# #             {"role": "system", "content": "You are a helpful helpdesk assistant."},
# #             {"role": "user", "content": prompt},
# #         ],
# #     )

# #     return response.choices[0].message.content



# # chatbot/ai_service.py
# import faiss
# import numpy as np
# import requests
# from django.conf import settings
# from .models import KnowledgeBase
# from sklearn.feature_extraction.text import TfidfVectorizer

# # Groq API settings
# GROQ_API_KEY = settings.GROQ_API_KEY  # store in settings or .env
# GROQ_API_URL = "https://api.groq.ai/v1/generate"  # endpoint for text generation

# # FAISS index for search
# documents = []
# vectors = []
# index = None

# # TF-IDF vectorizer for simple embedding
# vectorizer = TfidfVectorizer()

# def build_index():
#     """
#     Build FAISS index using TF-IDF embeddings for knowledge base.
#     """
#     global documents, vectors, index, vectorizer
#     documents = list(KnowledgeBase.objects.filter(status=True))

#     if not documents:
#         return

#     corpus = [doc.question + " " + doc.answer for doc in documents]

#     # TF-IDF vectors
#     vectors_sparse = vectorizer.fit_transform(corpus)
#     vectors = vectors_sparse.toarray().astype("float32")

#     # Initialize FAISS index
#     dimension = vectors.shape[1]
#     index = faiss.IndexFlatL2(dimension)
#     index.add(vectors)

# def search_documents(query, top_k=3):
#     """
#     Search knowledge base documents using FAISS + TF-IDF.
#     """
#     if not index or not vectors:
#         return []

#     query_vec = vectorizer.transform([query]).toarray().astype("float32")
#     distances, indices = index.search(query_vec, top_k)

#     results = []
#     for i in indices[0]:
#         if i < len(documents):
#             results.append(documents[i].answer)

#     return results

# def generate_answer(query):
#     """
#     Generate answer using Groq API with retrieved context.
#     """
#     # Retrieve top context answers
#     context_docs = search_documents(query)
#     context_text = "\n".join(context_docs)

#     prompt = f"""
#     You are a helpful helpdesk assistant. Use the following knowledge base to answer the user:

#     {context_text}

#     User Question: {query}
#     """

#     headers = {
#         "Authorization": f"Bearer {GROQ_API_KEY}",
#         "Content-Type": "application/json"
#     }

#     payload = {
#         "model": "gpt-neo-20b",  # choose free tier model
#         "prompt": prompt,
#         "max_tokens": 150
#     }

#     response = requests.post(GROQ_API_URL, headers=headers, json=payload)
#     if response.status_code == 200:
#         data = response.json()
#         # Adjust this depending on Groq response format
#         return data.get("text", "Sorry, no answer received.")
#     else:
#         return f"Error: {response.status_code} - {response.text}"