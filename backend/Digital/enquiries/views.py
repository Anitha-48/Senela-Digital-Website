import logging

from django.conf import settings
from django.core.mail import send_mail
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Enquiry
from .serializers import EnquirySerializer

logger = logging.getLogger(__name__)


class EnquiryCreateView(APIView):

    def post(self, request):

        serializer = EnquirySerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                {
                    "success": False,
                    "errors": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Save enquiry to database
        enquiry = serializer.save()

        # Email content
        subject = f"New Website Enquiry - {enquiry.service}"

        message = f"""
New enquiry received from Senela Digital website.

Name: {enquiry.name}
Email: {enquiry.email}
Phone: {enquiry.phone}
Company: {enquiry.company or 'Not provided'}
Service: {enquiry.service}

Message:
{enquiry.message}

Submitted at:
{enquiry.submitted_at}
"""

        try:
            # Send email to admin
            send_mail(
                subject,
                message,
                settings.DEFAULT_FROM_EMAIL,
                [settings.ADMIN_EMAIL],
                fail_silently=False,
            )

        except Exception as error:
            logger.error(
                "Email notification failed for enquiry %s: %s",
                enquiry.pk,
                error,
            )

            return Response(
                {
                    "success": True,
                    "email_sent": False,
                    "message": "Your enquiry was received, but email notification failed.",
                    "data": EnquirySerializer(enquiry).data,
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            {
                "success": True,
                "email_sent": True,
                "message": (
                    "Your enquiry has been submitted "
                    "and sent successfully."
                ),
                "data": EnquirySerializer(enquiry).data,
            },
            status=status.HTTP_201_CREATED,
        )