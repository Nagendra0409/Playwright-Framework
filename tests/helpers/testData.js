/**
 * Test Data
 * Centralized test data for reusability
 */

const TEST_DATA = {
  validCredentials: {
    username: 'rahulshettyacademy',
    password: 'Learning@830$3mK2',
    role: 'Admin',
    studentOption: 'Student',
  },

  invalidCredentials: [
    {
      username: 'invaliduser',
      password: 'invalidpass',
      expectedError: 'Invalid login details',
    },
    {
      username: 'rahulshettyacademy',
      password: 'wrongpassword',
      expectedError: 'Invalid login details',
    },
    {
      username: '',
      password: '',
      expectedError: 'Username is required',
    },
  ],

  userRoles: ['Admin', 'User'],

  studentOptions: ['Student', 'Teacher', 'Consultant'],
};

module.exports = TEST_DATA;
