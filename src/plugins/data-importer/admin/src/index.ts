import pluginId from "./pluginId";
import App from "./pages/App";
import { Upload } from "@strapi/icons";

export default {
  register(app: any) {
    app.registerPlugin({
      id: pluginId,
      name: "CSV Import",
    });

    app.addMenuLink({
      to: `/plugins/${pluginId}`,
      icon: Upload,
      intlLabel: {
        id: `${pluginId}.plugin.name`,
        defaultMessage: "CSV Import",
      },
      Component: App,
      // permissions: [],
    });
  },

  bootstrap() {},
};
