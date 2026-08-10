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

        case "applyLeave":
          oRouter.navTo("RouteApplyLeave");
          break;
      }
    },
    // This function is called when the user clicks on the side navigation toggle button
    onSideNavToggle: function () {
      var oToolPage = this.byId("toolPage");

      oToolPage.setSideExpanded(
        !oToolPage.getSideExpanded()
      );
    },
  });
});
