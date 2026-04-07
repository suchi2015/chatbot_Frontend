from django.shortcuts import render
from .models import Student
from .models import Staff

def StudentList(request):
    students=Student.objects.all()
    return render(request,"students.html",{"students":students})

def StaffList(request):
    staffMembers=Staff.objects.all()
    return render(request,"StaffMembers.html",{"staff":staffMembers})
    
    

# Create your views here.
