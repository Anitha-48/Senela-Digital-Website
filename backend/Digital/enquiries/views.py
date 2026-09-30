from rest_framework import generics, permissions

from .models import Enquiry
from .serializers import EnquirySerializer


class EnquiryCreateView(generics.CreateAPIView):
	queryset = Enquiry.objects.all()
	serializer_class = EnquirySerializer
	permission_classes = [permissions.AllowAny]
	authentication_classes = []
