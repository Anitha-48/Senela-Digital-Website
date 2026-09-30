from rest_framework import status
from rest_framework.test import APITestCase

from .models import Enquiry


class EnquiryApiTests(APITestCase):
	def test_valid_submission_is_saved(self):
		response = self.client.post('/api/enquiries/', {
			'name': 'Test Customer',
			'email': 'customer@example.com',
			'phone': '9876543210',
			'company': 'Example Co',
			'service': 'Web Development',
			'message': 'I would like to discuss a new website.',
			'submittedAt': '2026-09-29T12:00:00Z',
			'source': 'website',
		}, format='json')

		self.assertEqual(response.status_code, status.HTTP_201_CREATED)
		self.assertEqual(Enquiry.objects.count(), 1)
		self.assertEqual(response.data['email'], 'customer@example.com')

	def test_invalid_email_is_rejected(self):
		response = self.client.post('/api/enquiries/', {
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
			'/api/enquiries/',
			HTTP_ORIGIN='http://localhost:5173',
			HTTP_ACCESS_CONTROL_REQUEST_METHOD='POST',
			HTTP_ACCESS_CONTROL_REQUEST_HEADERS='content-type',
		)

		self.assertEqual(
			response['Access-Control-Allow-Origin'], 'http://localhost:5173'
		)
