from smtplib import SMTPAuthenticationError
from unittest.mock import patch

from rest_framework import status
from rest_framework.test import APITestCase

from .models import Enquiry


class EnquiryApiTests(APITestCase):
	def test_valid_submission_is_saved(self):
		with patch('enquiries.views.send_mail') as send_mail:
			response = self.client.post('/api/enquiries/submit/', {
				'name': 'Test Customer',
				'email': 'customer@example.com',
				'phone': '9876543210',
				'company': 'Example Co',
				'service': 'Web Development',
				'message': 'I would like to discuss a new website.',
				'source': 'website',
			}, format='json')

		self.assertEqual(response.status_code, status.HTTP_201_CREATED)
		self.assertEqual(Enquiry.objects.count(), 1)
		self.assertEqual(response.data['data']['email'], 'customer@example.com')
		self.assertTrue(response.data['email_sent'])
		send_mail.assert_called_once()

	def test_smtp_authentication_failure_does_not_fail_submission(self):
		with patch(
			'enquiries.views.send_mail',
			side_effect=SMTPAuthenticationError(535, b'Authentication Failed'),
		):
			response = self.client.post('/api/enquiries/submit/', {
				'name': 'Test Customer',
				'email': 'customer@example.com',
				'phone': '9876543210',
				'service': 'Web Development',
				'message': 'I would like to discuss a new website.',
			}, format='json')

		self.assertEqual(response.status_code, status.HTTP_201_CREATED)
		self.assertEqual(Enquiry.objects.count(), 1)
		self.assertTrue(response.data['success'])
		self.assertFalse(response.data['email_sent'])

	def test_invalid_email_is_rejected(self):
		response = self.client.post('/api/enquiries/submit/', {
			'name': 'Test Customer',
			'email': 'not-an-email',
			'phone': '9876543210',
			'service': 'Web Development',
			'message': 'I would like to discuss a new website.',
		}, format='json')

		self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
		self.assertEqual(Enquiry.objects.count(), 0)

	def test_vite_origin_is_allowed_by_cors(self):
		response = self.client.options(
			'/api/enquiries/submit/',
			HTTP_ORIGIN='http://localhost:5173',
			HTTP_ACCESS_CONTROL_REQUEST_METHOD='POST',
			HTTP_ACCESS_CONTROL_REQUEST_HEADERS='content-type',
		)

		self.assertEqual(
			response['Access-Control-Allow-Origin'], 'http://localhost:5173'
		)
