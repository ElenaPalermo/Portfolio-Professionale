// Тексты раздела Contact. Email, локация и адрес формы — в profile.js.

export const contact = {
  title: 'Contact',
  intro: 'Send me a message using the form, or reach me directly.',
  info: { location: 'Location', workFormat: 'Work format' },
  form: {
    fields: {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
    },
    submit: 'Send Message',
    sending: 'Sending…',
    success: 'Thank you! Your message has been sent.',
    failure: 'Sorry, your message could not be sent. Please try again or email me directly.',
  },
  errors: {
    required: 'This field is required.',
    email: 'Please enter a valid email address.',
    messageTooShort: 'Please write at least {min} characters.',
  },
  minMessageLength: 10,
}
