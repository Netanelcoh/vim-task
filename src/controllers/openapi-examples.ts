export const CREATE_USER_PREFERENCE_REQUEST_EXAMPLES = {
  email_user_preference: {
    summary: 'Email User Preference',
    description: 'Create an email notification preference',
    value: {
      type: 'email',
      userId: '550e8400-e29b-41d4-a716-446655440000',
      emailAddress: 'user@example.com',
      status: 'active',
    },
  },
  sms_user_preference: {
    summary: 'SMS User Preference',
    description: 'Create an SMS notification preference',
    value: {
      type: 'sms',
      userId: '550e8400-e29b-41d4-a716-446655440000',
      telephoneNumber: '+1234567890',
      status: 'active',
    },
  },
};

