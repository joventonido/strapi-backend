/**
 * media router
 */

export default {
  routes: [
    {
      method: 'GET',
      path: '/media/forms',
      handler: 'media.findForms',
      config: {
        auth: false,
      },
    },
  ],
};
