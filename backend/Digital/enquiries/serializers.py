from rest_framework import serializers
from .models import Enquiry


class EnquirySerializer(serializers.ModelSerializer):

    class Meta:
        model = Enquiry
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "company",
            "service",
            "message",
            "submitted_at",
            "source",
        ]
        read_only_fields = ["id", "submitted_at"]