sap.ui.define(["sap/ui/core/mvc/Controller"], (Controller) => {
  "use strict";

  return Controller.extend("com.devyani.easyleave.controller.App", {
    onItemSelect: function (oEvent) {
      var sKey = oEvent.getParameter("item").getKey();
      var oRouter = this.getOwnerComponent().getRouter();

      switch (sKey) {
        case "dashboard":
          oRouter.navTo("RouteDashboard");
          break;

        case "myLeaves":
          oRouter.navTo("RouteMyLeaves");
          break;

        case "manager":
          oRouter.navTo("RouteManager");
          break;
      }
    },
  });
});
