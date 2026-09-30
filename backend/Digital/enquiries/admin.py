from django.contrib import admin
from .models import Enquiry


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
	list_display = ('name', 'email', 'phone', 'service', 'submitted_at')
	list_filter = ('service', 'submitted_at')
	search_fields = ('name', 'email', 'company', 'message')
	readonly_fields = ('submitted_at',)
