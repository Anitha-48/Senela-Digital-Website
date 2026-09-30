from django.db import models
from django.utils import timezone


class Enquiry(models.Model):
	name = models.CharField(max_length=120)
	email = models.EmailField()
	phone = models.CharField(max_length=20)
	company = models.CharField(max_length=160, blank=True)
	service = models.CharField(max_length=120)
	message = models.TextField()
	submitted_at = models.DateTimeField(default=timezone.now)
	source = models.CharField(max_length=80, default='website')

	class Meta:
		ordering = ['-submitted_at']

	def __str__(self):
		return f'{self.name} - {self.service}'
