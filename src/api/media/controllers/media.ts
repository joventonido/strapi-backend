/**
 * media controller
 */

export default {
  async findForms(ctx) {
    const files = await strapi.db.query('plugin::upload.file').findMany({
      where: {
        folder: {
          name: 'Forms',
        },
      },
    });

    ctx.body = { data: files };
  },
};
