sap.ui.define(
  ["sap/ui/core/mvc/Controller"],
  (Controller) => {
    "use strict";

    return Controller.extend("com.devyani.easyleave.controller.Dashboard", {
      onInit() {
        this.loadDashboardKPIs();
      },

      // Load KPI values from OData
      loadDashboardKPIs() {
        var oModel = this.getOwnerComponent().getModel();

        oModel.read("/LeaveSet", {
          success: function (oData) {
            var iTotal = oData.results.length;
            var iPending = 0;
            var iApproved = 0;
            var iRejected = 0;

            oData.results.forEach(function (oLeave) {
              switch (oLeave.Status) {
                case "Pending":
                  iPending++;
                  break;

                case "Approved":
                  iApproved++;
                  break;

                case "Rejected":
                  iRejected++;
                  break;
              }
            });

            this.byId("idTotalLeavesTile").setSubheader(iTotal.toString());

            this.byId("idPendingLeavesTile").setSubheader(iPending.toString());

            this.byId("idApprovedLeavesTile").setSubheader(
              iApproved.toString(),
            );

            this.byId("idRejectedLeavesTile").setSubheader(
              iRejected.toString(),
            );
          }.bind(this),

          error: function (oError) {
            console.log(oError);
          },
        });
      },



      onTotalLeavesPress() { },

      onPendingLeavesPress() { },

      onApprovedLeavesPress() { },

      onRejectedLeavesPress() { },

      onLeavePress() { },
    });
  },
);
