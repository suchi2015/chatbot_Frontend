from django.db import models

# Create your models here.
class Student(models.Model):
    name = models.CharField(max_length=100)
    standard=models.CharField(max_length=20)
    marks=models.IntegerField()

    def __str__(self):
        return self.name

class Staff(models.Model):
    Name= models.CharField(max_length=100)
    Subject=models.CharField(max_length=100)
    Qualification=models.CharField(max_length=50)
    experience=models.IntergerFiled()

    def __str__(self):
        return self.name