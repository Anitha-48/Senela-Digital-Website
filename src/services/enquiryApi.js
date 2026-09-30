const API_URL = 'http://127.0.0.1:8000/api';

export async function submitEnquiry(data) {
  const response = await fetch(`${API_URL}/enquiries/submit/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error('The server returned an invalid response.');
  }

  if (!response.ok) {
    let errorMessage = 'Unable to submit your enquiry.';

    if (result?.errors) {
      errorMessage = Object.entries(result.errors)
        .map(([field, messages]) => {
          const message = Array.isArray(messages)
            ? messages.join(', ')
            : String(messages);

          return `${field}: ${message}`;
        })
        .join(' ');
    } else if (result?.message) {
      errorMessage = result.message;
    }

    throw new Error(errorMessage);
  }

  return result;
}