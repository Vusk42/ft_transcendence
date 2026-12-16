from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
	email = models.EmailField("email address", unique=True)

	REQUIRED_FIELDS = ["email"]

class React(models.Model):
	name = models.CharField(max_length=30)
	detail = models.CharField(max_length=500)

	def __str__(self):
		return self.name
