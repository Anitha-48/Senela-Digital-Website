from rest_framework import serializers

from .models import Enquiry


class EnquirySerializer(serializers.ModelSerializer):
    submittedAt = serializers.DateTimeField(source='submitted_at', required=False)

    class Meta:
        model = Enquiry
        fields = (
            'id',
            'name',
            'email',
            'phone',
            'company',
            'service',
            'message',
            'submittedAt',
            'source',
        )
        read_only_fields = ('id',)
