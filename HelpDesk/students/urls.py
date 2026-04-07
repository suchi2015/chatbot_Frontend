from django.urls import path
from . import views

urlpatterns=[
    path('',views.StudentList, name="StudentList")
    path('/staff',views.StaffList, name="StaffList")

]